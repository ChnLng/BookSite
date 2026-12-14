import { requestLanguage } from "@/lib/request-language";
import Stripe from "stripe";
import { NextResponse } from "next/server";
import { books as fallbackBooks, donationOptions } from "@/data/books";
import { getUserFromRequest } from "@/lib/auth-request";
import { bookPdfPath } from "@/lib/book-assets";
import { isUuid } from "@/lib/database-identifiers";
import { expectedPrice, matchesQuote } from "@/lib/order-price";
import { hasPurchasedBook, hasPurchasedResource } from "@/lib/purchase-access";
import { getSupabaseServiceClient } from "@/lib/supabase-server";
import { getPlayTestingApp, getPublicPlayStoreUrl } from "@/lib/play-testing";
import { getPreviewAndroidApp } from "@/lib/public-android-resources";

type CheckoutProduct = {
  kind: "book" | "resource";
  id: string;
  slug: string;
  title: string;
  priceEur: number;
  downloadUrl: string | null;
  resourceFileId?: string | null;
};

function siteOrigin(request: Request) {
  if (process.env.VERCEL_ENV === "preview") return new URL(request.url).origin;
  const configured = String(process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/$/, "");
  if (configured) return configured.startsWith("http") ? configured : `https://${configured}`;

  const proto = request.headers.get("x-forwarded-proto") || "https";
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  return host ? `${proto}://${host}` : new URL(request.url).origin;
}

async function resolveBook(itemId: string): Promise<CheckoutProduct | null> {
  const supabase = getSupabaseServiceClient();
  if (supabase) {
    const query = supabase
      .from("books")
      .select("id, slug, title_fr, pdf_file, price_eur, visible, deleted_at")
      .limit(1);
    const { data, error } = await (isUuid(itemId) ? query.eq("id", itemId) : query.eq("slug", itemId)).maybeSingle();

    if (error) return null;
    if (data && data.visible !== false && !data.deleted_at) {
      const slug = data.slug || itemId;
      const fallback = fallbackBooks.find((book) => book.id === slug || book.id === itemId);
      return {
        kind: "book",
        id: slug,
        slug,
        title: data.title_fr || fallback?.titleFr || slug,
        priceEur: Number(data.price_eur ?? fallback?.priceEur ?? 0),
        downloadUrl: data.pdf_file || bookPdfPath(slug),
      };
    }

    if (data) return null;
  }

  const fallback = fallbackBooks.find((book) => book.id === itemId);
  return fallback
    ? {
        kind: "book",
        id: fallback.id,
        slug: fallback.id,
        title: fallback.titleFr,
        priceEur: fallback.priceEur,
        downloadUrl: bookPdfPath(fallback.id),
      }
    : null;
}

async function resolveResource(itemId: string): Promise<CheckoutProduct | null> {
  const supabase = getSupabaseServiceClient();
  if (!supabase) return null;

  const resourceQuery = supabase
    .from("resource_items")
    .select("id, slug, title_fr, price_eur, visible, deleted_at")
    .limit(1);
  const { data: resource } = await (isUuid(itemId) ? resourceQuery.eq("id", itemId) : resourceQuery.eq("slug", itemId)).maybeSingle();

  if (!resource || resource.visible === false || resource.deleted_at) return null;

  const { data: firstFile } = await supabase
    .from("resource_item_files")
    .select("id, file_path, file_url, external_url")
    .eq("resource_id", resource.id)
    .order("sort_order", { ascending: true })
    .limit(1)
    .maybeSingle();

  return {
    kind: "resource",
    id: resource.id,
    slug: resource.slug || resource.id,
    title: resource.title_fr || resource.slug || resource.id,
    priceEur: Number(resource.price_eur || 0),
    downloadUrl: firstFile?.file_path || firstFile?.file_url || firstFile?.external_url || null,
    resourceFileId: firstFile?.id || null,
  };
}

export async function POST(request: Request) {
  if (process.env.VERCEL_ENV === "preview" && !process.env.STRIPE_SECRET_KEY?.startsWith("sk_test_")) {
    return NextResponse.json({ok:false, message:"Mode aperçu : les transactions réelles sont désactivées."}, {status:423});
  }
  const payload = (await request.json().catch(() => null)) as
    | {
        kind?: "book" | "resource" | "donation";
        id?: string;
        expectedCents?: number;
        promoCode?: string;
      }
    | null;
  const kind = payload?.kind || "book";
  const origin = siteOrigin(request);
  const locale = await requestLanguage();
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    return NextResponse.json(
      { ok: false, message: "Stripe n'est pas encore configuré." },
      { status: 503 },
    );
  }

  const stripe = new Stripe(secretKey);

  if (kind === "donation") {
    const donation = donationOptions.find((item) => item.id === payload?.id);
    const amount = donation?.amount ?? 5;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale,
      success_url: `${origin}/account?success=1`,
      cancel_url: `${origin}/?cancel=1`,
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: { name: `Donation ${donation?.label ?? "Visd AR"}` },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
    });
    return NextResponse.json({ ok: true, url: session.url });
  }

  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json(
      { ok: false, message: "Connectez-vous avant de procéder au paiement." },
      { status: 401 },
    );
  }

  const itemId = String(payload?.id || "").trim();
  if (!itemId) {
    return NextResponse.json({ ok: false, message: "Produit manquant." }, { status: 400 });
  }

  const product = kind === "resource" ? await resolveResource(itemId) : await resolveBook(itemId);
  if (!product) {
    return NextResponse.json({ ok: false, message: "Produit introuvable." }, { status: 404 });
  }
  const testingApp = product.kind === "resource" ? getPlayTestingApp(product.id) || getPlayTestingApp(product.slug) : null;
  if (testingApp) return NextResponse.json({ ok: false, message: "Cette application n’est plus proposée sur le site." }, { status: 410 });
  const previewApp = product.kind === "resource" ? getPreviewAndroidApp(product.id) || getPreviewAndroidApp(product.slug) : null;
  if (previewApp) return NextResponse.json({ ok: false, message: "Accès réservé aux comptes Google Play invités au test.", applicationUrl: previewApp.externalUrl }, { status: 409 });
  const playStoreUrl = product.kind === "resource" ? getPublicPlayStoreUrl(product.id) || getPublicPlayStoreUrl(product.slug) : null;
  if (playStoreUrl) return NextResponse.json({ ok: false, message: "Achetez cette application directement sur Google Play.", applicationUrl: playStoreUrl }, { status: 409 });

  const supabase = getSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json({ ok: false, message: "Service indisponible." }, { status: 503 });
  }

  const alreadyOwned = product.kind === "book"
    ? await hasPurchasedBook(supabase, {
        forCheckout: true,
        userId: user.id,
        email: user.email,
        bookId: product.slug,
      })
    : await hasPurchasedResource(supabase, {
        forCheckout: true,
        userId: user.id,
        email: user.email,
        resourceId: product.id,
        resourceSlug: product.slug,
      });

  if (alreadyOwned) {
    return NextResponse.json(
      {
        ok: false,
        alreadyOwned: true,
        message: "Vous possédez déjà ce produit. Retrouvez-le dans Ma page.",
        accountUrl: "/account",
      },
      { status: 409 },
    );
  }

  const promoCode = String(payload?.promoCode || "").trim().toUpperCase();
  const amount = await expectedPrice(product.priceEur, promoCode);
  if (amount === null || !matchesQuote(amount, payload?.expectedCents)) {
    return NextResponse.json({ ok: false, message: "Le prix ou le code promo a changé. Actualisez la fiche avant de continuer." }, { status: 409 });
  }

  const productPath =
    product.kind === "book"
      ? `/livres/${encodeURIComponent(product.slug)}`
      : `/outils/${encodeURIComponent(product.slug)}`;
  const metadata: Record<string, string> = {
    downloadKind: product.kind,
    expectedCents: String(Math.round(amount * 100)),
    userId: user.id,
    userEmail: user.email || "",
    promoCode,
    downloadUrl: product.downloadUrl || "",
  };

  if (product.kind === "book") {
    metadata.bookId = product.slug;
    metadata.bookTitle = product.title;
  } else {
    metadata.resourceId = product.id;
    metadata.resourceSlug = product.slug;
    metadata.resourceTitle = product.title;
    metadata.resourceFileId = product.resourceFileId || "";
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale,
      submit_type: "pay",
      client_reference_id: user.id,
      customer_email: user.email || undefined,
      success_url: `${origin}${productPath}?success=1&provider=stripe&stripe_session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}${productPath}?cancel=1&provider=stripe`,
      payment_method_types: ["card"],
      metadata,
      payment_intent_data: { metadata },
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: product.title,
              description: locale === "en"
                ? (product.kind === "book" ? "Chinese–French ebook · Access after payment" : "Digital resource · Download after payment")
                : product.kind === "book"
                  ? "Livre numérique — accès immédiat après paiement"
                  : "Contenu numérique — téléchargement après paiement",
            },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
    });

    if (!session.url) {
      throw new Error("Lien de paiement Stripe indisponible.");
    }

    return NextResponse.json({ ok: true, url: session.url });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Impossible d’ouvrir le paiement Stripe.",
      },
      { status: 400 },
    );
  }
}
