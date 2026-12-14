import { NextResponse } from "next/server";
import { books as fallbackBooks } from "@/data/books";
import { bookPdfPath } from "@/lib/book-assets";
import { getUserFromRequest } from "@/lib/auth-request";
import { isUuid } from "@/lib/database-identifiers";
import { paypalAccessToken, paypalBaseUrl } from "@/lib/paypal-server";
import { expectedPrice, matchesQuote } from "@/lib/order-price";
import { getSupabaseServiceClient } from "@/lib/supabase-server";

type ResolvedBook = {
  kind: "book";
  id: string;
  titleFr: string;
  downloadUrl: string;
  priceEur: number;
};

type ResolvedResource = {
  kind: "resource";
  id: string;
  slug: string;
  titleFr: string;
  resourceFileId: string | null;
  downloadUrl: string | null;
  priceEur: number;
};

type ResolvedPurchase = ResolvedBook | ResolvedResource;

async function resolveBook(bookId: string): Promise<ResolvedBook | null> {
  const supabase = getSupabaseServiceClient();

  if (supabase) {
    const query = supabase
      .from("books")
      .select("id, slug, title_fr, pdf_file, price_eur")
      .limit(1);
    const { data } = await (isUuid(bookId) ? query.eq("id", bookId) : query.eq("slug", bookId)).maybeSingle();

    if (data) {
      const slug = data.slug || bookId;
      const fallback = fallbackBooks.find((book) => book.id === slug || book.id === bookId);
      return {
        kind: "book",
        id: slug,
        titleFr: data.title_fr,
        downloadUrl: data.pdf_file || bookPdfPath(slug),
        priceEur: Number(data.price_eur ?? fallback?.priceEur ?? 0),
      };
    }
  }

  const fallback = fallbackBooks.find((book) => book.id === bookId);

  if (!fallback) {
    return null;
  }

  return {
    kind: "book",
    id: fallback.id,
    titleFr: fallback.titleFr,
    downloadUrl: bookPdfPath(fallback.id),
    priceEur: fallback.priceEur,
  };
}

async function resolveResource(resourceId: string): Promise<ResolvedResource | null> {
  const supabase = getSupabaseServiceClient();

  if (!supabase) {
    return null;
  }

  const resourceQuery = supabase
    .from("resource_items")
    .select("id, slug, title_fr, visible, price_eur")
    .limit(1);
  const { data: resource } = await (isUuid(resourceId) ? resourceQuery.eq("id", resourceId) : resourceQuery.eq("slug", resourceId)).maybeSingle();

  if (!resource || resource.visible === false) {
    return null;
  }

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
    titleFr: resource.title_fr || resource.slug || resource.id,
    resourceFileId: firstFile?.id || null,
    downloadUrl: firstFile?.file_path || firstFile?.file_url || firstFile?.external_url || null,
    priceEur: Number(resource.price_eur || 0),
  };
}

export async function POST(request: Request) {
  if (process.env.VERCEL_ENV === "preview" && process.env.PAYPAL_ENVIRONMENT === "live") {
    return NextResponse.json({ok:false, message:"Mode aperçu : les transactions réelles sont désactivées."}, {status:423});
  }
  const user = await getUserFromRequest(request);
  if (!user) return NextResponse.json({ok:false, message:"Connexion requise."}, {status:401});
  const supabase = getSupabaseServiceClient();

  if (!supabase) {
    return NextResponse.json({ ok: false, message: "Service indisponible." }, { status: 503 });
  }

  const payload = (await request.json().catch(() => null)) as
    | {
        bookId?: string;
        resourceId?: string;
        orderId?: string;
        payerEmail?: string;
        amountPaid?: number;
        captureId?: string;
        promoCode?: string;
      }
    | null;

  const bookId = String(payload?.bookId || "").trim();
  const resourceId = String(payload?.resourceId || "").trim();
  const orderId = String(payload?.orderId || "").trim();
  const promoCode = String(payload?.promoCode || "").trim().toUpperCase();

  if ((!bookId && !resourceId) || !orderId) {
    return NextResponse.json({ ok: false, message: "Paiement PayPal incomplet." }, { status: 400 });
  }

  let purchase: ResolvedPurchase | null = null;

  if (resourceId) {
    purchase = await resolveResource(resourceId);
  } else if (bookId) {
    purchase = await resolveBook(bookId);
  }

  if (!purchase) {
    return NextResponse.json(
      { ok: false, message: resourceId ? "Ressource introuvable." : "Livre introuvable." },
      { status: 404 },
    );
  }

  const requiredAmount = await expectedPrice(purchase.priceEur, promoCode);
  const slug = purchase.kind === "resource" ? purchase.slug : purchase.id;
  const reference = purchase.kind + "-" + user.id;
  let verifiedOrder: any;
  try {
    const accessToken = await paypalAccessToken();
    const response = await fetch(`${paypalBaseUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });
    verifiedOrder = await response.json();
    if (!response.ok) {
      throw new Error("Verification PayPal impossible.");
    }

    const unit = verifiedOrder?.purchase_units?.[0];
    if (verifiedOrder.id !== orderId || verifiedOrder.purchase_units?.length !== 1 ||
        unit?.reference_id !== reference || unit.custom_id !== slug ||
        unit.amount?.currency_code !== "EUR" || !matchesQuote(requiredAmount, Math.round(Number(unit.amount?.value) * 100))) {
      return NextResponse.json({ok:false, message:"Vérifiez votre compte, le produit et le montant de la commande."}, {status:409});
    }

    if (verifiedOrder?.status === "APPROVED") {
      const captureResponse = await fetch(
        `${paypalBaseUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json", "PayPal-Request-Id": "capture-" + orderId, Prefer: "return=representation" },
          cache: "no-store",
        },
      );
      const captured = await captureResponse.json();
      if (!captureResponse.ok || captured?.status !== "COMPLETED") {
        throw new Error("Paiement PayPal non confirme.");
      }
      // A capture response can omit custom_id, which was verified on the order.
      verifiedOrder = { ...verifiedOrder, ...captured, purchase_units: [{ ...unit, ...captured.purchase_units?.[0] }] };
    }

    if (verifiedOrder?.status !== "COMPLETED") {
      throw new Error("Paiement PayPal non confirme.");
    }
  } catch (error) {
    return NextResponse.json(
      { ok: false, message: error instanceof Error ? error.message : "Verification PayPal impossible." },
      { status: 400 },
    );
  }

  const unit = verifiedOrder.purchase_units?.[0];
  const capture = unit?.payments?.captures?.[0];
  const amountPaid = Number(capture?.amount?.value ?? unit?.amount?.value ?? NaN);
  const currency = String(capture?.amount?.currency_code ?? unit?.amount?.currency_code ?? "");
  const paidProductId = String(unit?.custom_id || "");
  if (
    capture?.status !== "COMPLETED" ||
    currency !== "EUR" ||
    !capture.id || requiredAmount === null || !Number.isFinite(amountPaid) ||
    Math.abs(amountPaid - requiredAmount) > 0.001 ||
    paidProductId !== slug || unit.reference_id !== reference
  ) {
    return NextResponse.json({ ok: false, message: "Les details du paiement PayPal ne correspondent pas au produit." }, { status: 400 });
  }

  const payerEmail = String(verifiedOrder.payer?.email_address || "").trim();
  const captureId = String(capture?.id || "").trim() || null;
  const { data: existing, error: lookupError } = await supabase
    .from("downloads").select("id, user_id, payment_status, refunded_at").eq("paypal_order_id", orderId).maybeSingle();
  if (lookupError) return NextResponse.json({ok:false}, {status:503});
  if (existing) {
    if (existing.user_id !== user.id || existing.refunded_at || existing.payment_status !== "paid") {
      return NextResponse.json({ok:false}, {status:409});
    }
    return NextResponse.json({ok:true, alreadyRecorded:true, accountUrl:"/account"});
  }

  const purchaserEmail = user?.email || payerEmail || null;

  const { error } =
    purchase.kind === "book"
      ? await supabase.from("downloads").insert({
          user_id: user?.id || null,
          user_email: purchaserEmail,
          book_id: purchase.id,
          book_title: purchase.titleFr,
          download_url: purchase.downloadUrl,
          paypal_order_id: orderId,
          amount_paid: amountPaid,
          currency,
          payment_status: amountPaid > 0 ? "paid" : "free",
          paid_at: capture?.create_time || new Date().toISOString(),
          paypal_capture_id: captureId,
        })
      : await supabase.from("downloads").insert({
          user_id: user?.id || null,
          user_email: purchaserEmail,
          download_kind: "resource",
          resource_id: purchase.id,
          resource_title: purchase.titleFr,
          resource_file_id: purchase.resourceFileId,
          download_url: purchase.downloadUrl,
          paypal_order_id: orderId,
          amount_paid: amountPaid,
          currency,
          payment_status: amountPaid > 0 ? "paid" : "free",
          paid_at: capture?.create_time || new Date().toISOString(),
          paypal_capture_id: captureId,
        });

  if (error) {
    return NextResponse.json({ ok: false, message: "Enregistrement en attente." }, { status: 500 });
  }

  return NextResponse.json({
    ok: true,
    accountUrl: "/account",
    readUrl: purchase.kind === "book" ? `/read/${purchase.id}` : undefined,
    resourceUrl: purchase.kind === "resource" ? `/outils/${purchase.slug}` : undefined,
  });
}
