"use client";

import { bookGuides, englishPublicationDate } from "@/lib/english-catalogue";
import { useT } from "@/components/store-language";

import { euros } from "@/lib/euros";
import { ProductCheckout } from "@/components/product-checkout";
import { AlbumSample } from "@/components/album-sample";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { LayoutGrid } from "lucide-react";
import { PartnerAdSlot } from "@/components/partner-ad-slot";
import { FormattedInlineText, FormattedText } from "@/components/formatted-text";
import { ProductDocumentsPanel } from "@/components/product-documents-panel";
import { TopNav } from "@/components/top-nav";
import { useAuth } from "@/components/auth-provider";
import { loadDisplayBooks, type DisplayBook } from "@/lib/books-service";
import { loadDisplayResources } from "@/lib/resources-service";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

type SectionLayoutItem = {
  source_key: string;
  display_position: string;
  show_on_user_page: boolean;
  sort_order: number;
  settings?: {
    onsite_purchase_label?: string;
    external_purchase_label?: string;
  } | null;
};

type ReviewRecord = {
  id: string;
  authorName: string;
  rating: number;
  reviewText: string;
  createdAt: string | null;
  isOwn?: boolean;
};

type ReviewSummary = {
  averageRating: number;
  totalReviews: number;
};

type ReviewFormState = {
  authorName: string;
  rating: number;
  reviewText: string;
};


type AccessState = {
  hasAccess: boolean;
  requiresLogin: boolean;
  isAdmin?: boolean;
};

type AppliedPromoState = {
  code: string;
  discountType: string;
  discountValue: number;
  discountPercent: number;
  discountedPrice: number;
  isFreeShare: boolean;
};

type RelatedProduct = {
  id: string;
  href: string;
  title: string;
  subtitle: string;
  priceEur: number;
  image: string;
};

const defaultReviewForm: ReviewFormState = {
  authorName: "",
  rating: 5,
  reviewText: "",
};

function formatReviewDate(value: string | null, locale: string) {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function buildDefaultAuthorName(email?: string | null, displayName?: string | null) {
  if (displayName?.trim() && !displayName.includes("@")) {
    return displayName.trim();
  }

  if (email?.trim()) {
    return email.split("@")[0];
  }

  return "";
}

function renderStarButton(active: boolean) {
  return active ? "🌟" : "✩";
}

function renderFixedStars(activeCount: number, className: string) {
  return Array.from({ length: 5 }, (_, index) => {
    const active = index < activeCount;

    return (
      <span
        key={`${className}-${index + 1}`}
        className={active ? `${className} active` : className}
        aria-hidden="true"
      >
        {active ? "🌟" : "✩"}
      </span>
    );
  });
}

export default function BookDetailPage({ initialBook = null }: { initialBook?: DisplayBook | null }) {
  const t = useT();
  const params = useParams<{ id: string }>();
  const { user, session, profile } = useAuth();
  const [book, setBook] = useState<DisplayBook | null>(initialBook);
  const [relatedBooks, setRelatedBooks] = useState<RelatedProduct[]>([]);
  const [loading, setLoading] = useState(!initialBook);
  const [relatedLoading, setRelatedLoading] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [reviewSummary, setReviewSummary] = useState<ReviewSummary>({
    averageRating: 0,
    totalReviews: 0,
  });
  const [reviewForm, setReviewForm] = useState<ReviewFormState>(defaultReviewForm);
  const [reviewMessage, setReviewMessage] = useState("");
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [accessState, setAccessState] = useState<AccessState>({
    hasAccess: false,
    requiresLogin: true,
  });
  const [accessLoading, setAccessLoading] = useState(true);
  const [promoCode, setPromoCode] = useState("");
  const [promoBusy, setPromoBusy] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");
  const [promoMessageKind, setPromoMessageKind] = useState<"idle" | "success" | "error">("idle");
  const [appliedPromo, setAppliedPromo] = useState<AppliedPromoState | null>(null);
  const [shareUnlockPending, setShareUnlockPending] = useState(false);
  const [shareUnlockBusy, setShareUnlockBusy] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [layoutItems, setLayoutItems] = useState<SectionLayoutItem[]>([]);

  const bookId = Array.isArray(params?.id) ? params.id[0] : params?.id || "";
  const defaultAuthorName = useMemo(
    () => buildDefaultAuthorName(user?.email, profile?.displayName),
    [profile?.displayName, user?.email],
  );
  const roundedAverageRating = Math.round(reviewSummary.averageRating);
  const basePrice = book?.priceEur ?? 0;
  const finalPrice = appliedPromo?.discountedPrice ?? book?.priceEur ?? 0;
  const hasAppliedPromo = Boolean(appliedPromo);
  const promoUnlocksFreeAccess = finalPrice <= 0;
  const promoError = promoMessageKind === "error" ? promoMessage : "";
  const promoSuccess = promoMessageKind === "success" ? promoMessage : "";
  const guide = book && t("fr", "en") === "en" ? bookGuides[book.id] : undefined;
  const zeroPriceUnlockMessage =
    t("Ce contenu est gratuit ! Partagez notre site à l’aide des boutons situés en haut de la page pour déverrouiller le lien de téléchargement.", "This is free. Use the share buttons at the top to unlock the download.");
  const effectiveHasAccess = accessState.hasAccess;
  const layoutByKey = useMemo(() => new Map(layoutItems.map((item) => [item.source_key, item])), [layoutItems]);
  const commerceSettings = layoutByKey.get("commerce")?.settings;
  const onsitePurchaseLabel = commerceSettings?.onsite_purchase_label?.trim() || t("Acheter le livre numérique", "Buy ebook");
  const externalPurchaseLabel = commerceSettings?.external_purchase_label?.trim() || book?.externalPurchaseLabel || t("Amazon broché", "Amazon paperback");
  const moduleStyle = (key: string, fallbackOrder: number) => {
    const item = layoutByKey.get(key);
    return { order: item?.sort_order ?? fallbackOrder, display: item && !item.show_on_user_page ? "none" : undefined };
  };

  useEffect(() => {
    const loadLayout = async () => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;
      const { data: section } = await supabase.from("content_sections").select("id").eq("section_key", "albums").maybeSingle();
      if (!section?.id) return;
      const { data } = await supabase
        .from("content_section_items")
        .select("source_key, display_position, show_on_user_page, sort_order, settings")
        .eq("section_id", section.id)
        .order("sort_order");
      setLayoutItems((data || []) as SectionLayoutItem[]);
    };
    void loadLayout();
  }, []);

  const authorizedFetch = useCallback(async (input: RequestInfo | URL, init?: RequestInit) => {
    if (!session?.access_token) {
      throw new Error(t("Connexion requise.", "Please sign in."));
    }

    const headers = new Headers(init?.headers);
    headers.set("Authorization", `Bearer ${session.access_token}`);

    return fetch(input, {
      ...init,
      headers,
    });
  }, [session?.access_token]);

  const fetchReviewData = useCallback(async (targetBookId: string) => {
    try {
      const response = await fetch(`/api/books/${targetBookId}/reviews`, {
        cache: "no-store",
        headers: session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : undefined,
      });
      const result = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            summary?: ReviewSummary;
            reviews?: ReviewRecord[];
          }
        | null;

      if (!response.ok || !result?.ok) {
        return {
          reviews: [] as ReviewRecord[],
          summary: {
            averageRating: 0,
            totalReviews: 0,
          },
        };
      }

      return {
        reviews: result.reviews || [],
        summary: result.summary || {
          averageRating: 0,
          totalReviews: 0,
        },
      };
    } catch {
      return {
        reviews: [] as ReviewRecord[],
        summary: {
          averageRating: 0,
          totalReviews: 0,
        },
      };
    }
  }, [session?.access_token]);

  useEffect(() => {
    setReviewForm((current) => {
      if (current.authorName.trim()) {
        return current;
      }

      if (!defaultAuthorName) {
        return current;
      }

      return {
        ...current,
        authorName: defaultAuthorName,
      };
    });
  }, [defaultAuthorName]);

  useEffect(() => {
    if (!bookId) {
      setLoading(false);
      setRelatedLoading(false);
      setBook(null);
      setRelatedBooks([]);
      setReviews([]);
      setReviewSummary({ averageRating: 0, totalReviews: 0 });
      setReviewsLoading(false);
      return;
    }

    let cancelled = false;

    const loadBookPage = async () => {
      setLoading(!(initialBook && (initialBook.id === bookId || initialBook.dbId === bookId)));
      setRelatedLoading(true);
      setReviewsLoading(true);

      const cataloguePromise = loadDisplayBooks();
      const resourcesPromise = loadDisplayResources();
      const reviewsPromise = fetchReviewData(bookId);
      // The resource catalogue is considerably heavier than the book query. Do
      // not block the main product page while related resource suggestions load.
      const catalogueBooks = await cataloguePromise;
      const resolvedBook = catalogueBooks.find((candidate) => candidate.id === bookId || candidate.dbId === bookId) || null;

      if (cancelled) {
        return;
      }

      setBook(resolvedBook);
      setShareUnlockPending(false);

      if (!resolvedBook) {
        setRelatedBooks([]);
        setLoading(false);
        setRelatedLoading(false);
        return;
      }

      const nextRelatedBooks: RelatedProduct[] = catalogueBooks.filter((candidate) => {
        if (candidate.id === resolvedBook.id) {
          return false;
        }

        return resolvedBook.relatedBookIds.some(
          (relatedId) => relatedId === candidate.id || relatedId === candidate.dbId,
        );
      }).map((candidate) => ({
        id: `book:${candidate.id}`,
        href: `/livres/${candidate.id}`,
        title: candidate.titleFr,
        subtitle: candidate.titleZh,
        priceEur: candidate.priceEur,
        image: candidate.coverImage,
      }));

      setRelatedBooks(nextRelatedBooks);
      setLoading(false);

      const catalogueResources = await resourcesPromise;
      if (cancelled) return;

      const relatedResources: RelatedProduct[] = catalogueResources
        .filter((resource) => resolvedBook.relatedBookIds.includes(`resource:${resource.slug || resource.id}`))
        .map((resource) => ({
          id: `resource:${resource.id}`,
          href: `/outils/${resource.slug || resource.id}`,
          title: resource.titleFr,
          subtitle: resource.summaryFr,
          priceEur: resource.priceEur,
          image: resource.coverImageUrl,
        }));

      setRelatedBooks([...nextRelatedBooks, ...relatedResources]);
      setRelatedLoading(false);

      const reviewData = await reviewsPromise;

      if (cancelled) {
        return;
      }

      setReviews(reviewData.reviews);
      setReviewSummary(reviewData.summary);
      const ownReview = reviewData.reviews.find((review) => review.isOwn);
      if (ownReview) {
        setReviewForm({ authorName: ownReview.authorName, rating: ownReview.rating, reviewText: ownReview.reviewText });
      }
      setReviewsLoading(false);
    };

    void loadBookPage();

    return () => {
      cancelled = true;
    };
  }, [bookId, fetchReviewData, initialBook]);

  const refreshAccess = useCallback(async () => {
    if (!bookId || !session?.access_token) {
      setAccessState({
        hasAccess: false,
        requiresLogin: true,
      });
      setAccessLoading(false);
      return;
    }

    setAccessLoading(true);

    try {
      const response = await authorizedFetch(`/api/books/${bookId}/access`, {
        cache: "no-store",
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; hasAccess?: boolean; requiresLogin?: boolean; isAdmin?: boolean }
        | null;

      setAccessState({
        hasAccess: Boolean(result?.hasAccess),
        requiresLogin: Boolean(result?.requiresLogin),
        isAdmin: Boolean(result?.isAdmin),
      });

    } catch {
      setAccessState({
        hasAccess: false,
        requiresLogin: true,
      });
    } finally {
      setAccessLoading(false);
    }
  }, [authorizedFetch, bookId, session?.access_token]);

  useEffect(() => {
    void refreshAccess();
  }, [refreshAccess]);

  useEffect(() => {
    if (!shareUnlockPending || finalPrice > 0) {
      return;
    }

    const handleShared = async () => {
      if (!book || !session?.access_token || shareUnlockBusy) {
        return;
      }

      setShareUnlockPending(false);
      setShareUnlockBusy(true);
      setPaymentError("");

      try {
        const response = await authorizedFetch(`/api/books/${book.id}/claim`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            finalPrice,
            promoCode: appliedPromo?.code || "",
          }),
        });
        const result = (await response.json().catch(() => null)) as
          | {
              ok?: boolean;
              message?: string;
              readUrl?: string;
            }
          | null;

        if (!response.ok || !result?.ok) {
          setPaymentError(result?.message || t("Impossible de déverrouiller ce livre.", "Couldn’t unlock the book."));
          return;
        }

        await refreshAccess();
      } catch {
        setPaymentError(t("Connexion interrompue. Réessayez le partage.", "Connection interrupted. Please try sharing again."));
      } finally {
        setShareUnlockBusy(false);
      }
    };

    window.addEventListener("visdar:site-shared", handleShared);

    return () => {
      window.removeEventListener("visdar:site-shared", handleShared);
    };
  }, [appliedPromo?.code, authorizedFetch, book, finalPrice, refreshAccess, session?.access_token, shareUnlockBusy, shareUnlockPending]);

  const refreshReviews = useCallback(async () => {
    if (!bookId) {
      return;
    }

    const reviewData = await fetchReviewData(bookId);
    setReviews(reviewData.reviews);
    setReviewSummary(reviewData.summary);
  }, [bookId, fetchReviewData]);

  const handleReviewSubmit = async () => {
    if (!book) {
      return;
    }

    setReviewSubmitting(true);
    setReviewMessage("");

    try {
      const response = await fetch(`/api/books/${book.id}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(session?.access_token
            ? {
                Authorization: `Bearer ${session.access_token}`,
              }
            : {}),
        },
        body: JSON.stringify(reviewForm),
      });

      const result = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            message?: string;
          }
        | null;

      if (!response.ok || !result?.ok) {
        setReviewMessage(result?.message || t("Impossible d'enregistrer votre avis.", "Couldn’t save your review."));
        return;
      }

      setReviewForm((current) => ({
        authorName: current.authorName,
        rating: 5,
        reviewText: "",
      }));
      setReviewMessage(t("Merci ! Votre avis est bien en ligne.", "Thank you! Your review is now online."));
      await refreshReviews();
    } finally {
      setReviewSubmitting(false);
    }
  };

  const handleApplyPromo = async () => {
    if (!book) {
      return;
    }

    setPromoBusy(true);
    setPromoMessage("");
    setPromoMessageKind("idle");
    setShareUnlockPending(false);
    setPaymentError("");

    try {
      const response = await fetch("/api/promo-codes/validate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: promoCode,
          priceEur: book.priceEur,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            message?: string;
            promo?: AppliedPromoState;
          }
        | null;

      if (!response.ok || !result?.ok || !result.promo) {
        setAppliedPromo(null);
        setPromoMessageKind("error");
        setPromoMessage(t(result?.message || "Code promo invalide, veuillez vérifier et réessayer.", "Invalid promo code. Please check and try again."));
        return;
      }

      setAppliedPromo(result.promo);
      setPromoCode(result.promo.code);
      setPromoMessageKind("success");
      setPromoMessage(
        result.promo.isFreeShare
          ? t(`Code ${result.promo.code} appliqué. Le partage peut maintenant déverrouiller ce livre gratuitement.`, `Code ${result.promo.code} applied. Share to unlock for free.`)
          : t(`Code ${result.promo.code} appliqué. Nouveau prix ${euros(result.promo.discountedPrice)}.`, `Code ${result.promo.code} applied. New price ${euros(result.promo.discountedPrice, "en")}.`),
      );
    } finally {
      setPromoBusy(false);
    }
  };

  const handleBookDownload = async () => {
    if (!book || !session?.access_token) {
      setPaymentError(t("Connectez-vous pour télécharger le contenu.", "Sign in to download."));
      return;
    }

    const response = await authorizedFetch(`/api/books/${book.id}/pdf`);

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { message?: string } | null;
      setPaymentError(payload?.message || t("Impossible de télécharger le contenu.", "Couldn’t download the file."));
      return;
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = book.pdfFile.split("/").pop() || `${book.id}_contenu`;
    anchor.click();
    URL.revokeObjectURL(objectUrl);
  };

  return (
    <main className="page-shell product-page">
      <TopNav
        className="topbar-luxury"
        subtitle="Présentation du livre"
        title="Visd AR"
        showAdmin
        showLogout
      />

      <nav className="shop-crumb" aria-label={t("Fil d’Ariane", "Breadcrumbs")}><Link href="/catalogue">{t("Catalogue", "Catalogue")}</Link><span>/</span><Link href="/catalogue?q=album">{t("Albums illustrés", "Picture books")}</Link></nav>

      <section className="book-detail-layout">
        <aside className="book-detail-sidebar">
          <div className="panel glass">
            <div className="section-heading">
              <span className="section-heading-icon" aria-hidden="true">
                <LayoutGrid size={17} />
              </span>
              <span className="section-heading-text">{t("Produits associés", "You might also like")}</span>
            </div>
            <div className="book-detail-related-list">
              {relatedLoading ? (
                <p className="muted">{t("Chargement des suggestions...", "Loading suggestions…")}</p>
              ) : relatedBooks.length > 0 ? (
                relatedBooks.map((relatedBook) => (
                  <Link className="book-detail-related-card" href={relatedBook.href} key={relatedBook.id}>
                    <div className="book-detail-related-cover">
                      <Image
                        src={relatedBook.image}
                        alt={relatedBook.title}
                        fill
                        sizes="140px"
                        className="book-cover-image"
                      />
                    </div>
                    <div className="book-detail-related-copy">
                      <strong>{relatedBook.title}</strong>
                      <span className="tiny" lang={/[\u3400-\u9fff]/u.test(relatedBook.subtitle) ? "zh-Hans" : "fr"}>{relatedBook.subtitle}</span>
                      <span className="tiny">{euros(relatedBook.priceEur, t("fr", "en"))}</span>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="muted">{t("Aucun produit associé pour le moment.", "No related products yet.")}</p>
              )}
            </div>
          </div>

          <PartnerAdSlot />
        </aside>

        <section className="panel glass book-detail-main">
          {loading ? (
            <p className="muted">{t("Chargement du livre...", "Loading book…")}</p>
          ) : !book ? (
            <div className="book-detail-empty">
              <h1 className="section-title">{t("Livre introuvable", "Book not found")}</h1>
              <p className="muted">{t("Ce produit n'est pas disponible ou n'est plus visible.", "This product is no longer available.")}</p>
            </div>
          ) : (
            <div className="book-detail-hero">
              <div className="book-detail-cover-column">
                <div className="book-detail-cover-shell" style={moduleStyle("cover_image", 10)}>
                  <div className="book-detail-cover-frame">
                    <Image
                      src={book.coverImage}
                      alt={book.titleFr}
                      width={520}
                      height={680}
                      className="book-detail-cover-image"
                    />
                  </div>
                  <AlbumSample slug={book.id} title={book.titleFr + " · " + book.titleZh} />
                </div>


                <div className="book-review-card" style={moduleStyle("reviews", 20)}>
                  <div className="book-review-summary">
                    <div>
                      <strong>{t("Avis des lecteurs", "Reader reviews")}</strong>
                      {reviewSummary.totalReviews > 0 ? (
                        <p className="tiny" style={{ marginTop: 6, marginBottom: 0 }}>
                          {reviewSummary.averageRating.toFixed(1)} / 5 · {reviewSummary.totalReviews}  {t("avis", "reviews")} </p>
                      ) : null}
                    </div>
                    <div className="book-review-average-stars" aria-label={t(`Note moyenne ${reviewSummary.averageRating.toFixed(1)} sur 5`, `Average rating ${reviewSummary.averageRating.toFixed(1)} out of 5`)}>
                      {renderFixedStars(roundedAverageRating, "book-review-average-star")}
                    </div>
                  </div>

                  <details className="review-write"><summary>{t("Donner mon avis", "Write a review")}</summary><div className="input-group compact-form">
                    <label className="tiny" htmlFor="book-review-author">
                      {t("Votre pseudo ou prénom", "Nickname or first name")} </label>
                    <input
                      id="book-review-author"
                      className="input compact-input"
                      value={reviewForm.authorName}
                      onChange={(event) =>
                        setReviewForm((current) => ({
                          ...current,
                          authorName: event.target.value,
                        }))
                      }
                      placeholder={t("Votre prénom ou pseudo", "First name or nickname")}
                    />

                    <div>
                      <div className="tiny" style={{ marginBottom: 8 }}>
                        {t("Votre note", "Your rating")} </div>
                      <div className="book-review-star-picker">
                        {Array.from({ length: 5 }, (_, index) => {
                          const value = index + 1;
                          const active = value <= reviewForm.rating;

                          return (
                            <button
                              key={value}
                              className={active ? "book-review-star active" : "book-review-star"}
                              type="button"
                              onClick={() =>
                                setReviewForm((current) => ({
                                  ...current,
                                  rating: value,
                                }))
                              }
                              aria-label={t(`Noter ${value} sur 5`, `Rate ${value} out of 5`)}
                            >
                              {renderStarButton(active)}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <label className="tiny" htmlFor="book-review-text">
                      {t("Votre ressenti après lecture", "Your thoughts on this book")} </label>
                    <textarea
                      id="book-review-text"
                      className="textarea compact-textarea"
                      value={reviewForm.reviewText}
                      onChange={(event) =>
                        setReviewForm((current) => ({
                          ...current,
                          reviewText: event.target.value,
                        }))
                      }
                      placeholder={t("Partagez votre lecture en quelques lignes...", "Tell us about your reading experience…")}
                    />

                    <button className="cta-button" type="button" disabled={reviewSubmitting} onClick={() => void handleReviewSubmit()}>
                      {reviewSubmitting ? t("Publication...", "Publishing…") : t("Publier votre avis", "Publish review")}
                    </button>
                    {reviewMessage ? <p className="tiny">{reviewMessage}</p> : null}
                  </div>

                  </details>
                  <div className="book-review-list">
                    {reviewsLoading ? (
                      <p className="muted">{t("Chargement des avis...", "Loading reviews…")}</p>
                    ) : reviews.length > 0 ? (
                      reviews.map((review) => (
                        <article className="book-review-item" key={review.id}>
                          <div className="book-review-item-header">
                            <strong>{review.authorName}</strong>
                            <span className="book-review-inline-stars">
                              {renderFixedStars(review.rating, "book-review-inline-star")}
                            </span>
                          </div>
                          <p className="muted" style={{ marginBottom: 10 }}>
                            {review.reviewText}
                          </p>
                          <span className="tiny">{formatReviewDate(review.createdAt, t("fr-FR","en-GB"))}</span>
                        </article>
                      ))
                    ) : (
                      <p className="muted">{t("Aucun retour pour l'instant. Votre lecture peut faire naître la première étoile.", "Be the first to review this book.")}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="book-detail-copy">
                <div className="badge" style={moduleStyle("collection", 10)}>{t("Album illustré · Chinois facile", "Picture book · Chinese & French")}</div>
                <div className="book-title-row" style={{ marginTop: 18, ...moduleStyle("title", 20) }}>
                  <h1 className="section-title book-main-title"><FormattedInlineText text={book.titleRichFr || book.titleFr} /></h1>
                </div>
                <p className="book-chinese-subtitle" lang="zh-Hans" style={moduleStyle("title", 20)}><FormattedInlineText text={book.titleRichZh || book.titleZh} /></p>

                <div className="product-offer" style={moduleStyle("commerce", 30)}>
                  {!effectiveHasAccess && <div className="offer-amount"><strong>{euros(finalPrice, t("fr", "en"))}</strong>{hasAppliedPromo && <del>{euros(basePrice, t("fr", "en"))}</del>}<span>{bookGuides[book.id] ? t("PDF · Chinois et français", "PDF · Chinese & French") : t("Édition numérique", "Digital edition")}</span></div>}
                  <div className="book-buy-actions">
                    <ProductCheckout kind="book" slug={book.id} title={book.titleFr} price={finalPrice} label={onsitePurchaseLabel}
                      promo={appliedPromo?.code} owned={effectiveHasAccess} checking={accessLoading} refresh={refreshAccess}
                      onFree={() => {setShareUnlockPending(true); document.querySelector<HTMLDetailsElement>(".shop-share")?.setAttribute("open",""); document.querySelector<HTMLElement>(".shop-share summary")?.focus(); setPaymentError("");}} />
                    {(book.amazonPaperbackUrl || book.amazonEbookUrl) && <div className="other-editions" role="group" aria-label={t("Autres éditions", "Other editions")}>
                      {book.amazonEbookUrl && <a href={book.amazonEbookUrl} target="_blank" rel="noopener noreferrer">Kindle&nbsp;↗</a>}
                      {book.amazonPaperbackUrl && <a href={book.amazonPaperbackUrl} target="_blank" rel="noopener noreferrer">{externalPurchaseLabel === "Amazon broché" ? t(externalPurchaseLabel, "Amazon paperback") : externalPurchaseLabel}&nbsp;↗</a>}
                    </div>}
                  </div>
                  {!effectiveHasAccess && finalPrice > 0 && <p>{t("Carte bancaire ou PayPal · Accès depuis Ma page après paiement", "Card or PayPal · Access via My account after payment")}</p>}
                </div>
                {!effectiveHasAccess ? <div className="promo-panel book-detail-cta-panel" style={moduleStyle("commerce", 30)}>
                  <div className="book-detail-cta-stack">
                    <div className="book-commerce-toolbar">
                      {!effectiveHasAccess ? (
                        <div className="book-promo-row">
                          <div className="compact-promo-field">
                            <input
                              type="text"
                              className="input book-promo-input"
                              value={promoCode}
                              onChange={(event) => {setAppliedPromo(null); setPromoMessage(""); setShareUnlockPending(false); setPromoCode(event.target.value.trim().toUpperCase().slice(0, 8));}}
                              aria-label={t("Code promo", "Promo code")} placeholder={t("Code promo", "Promo code")}
                              maxLength={8}
                              autoComplete="off"
                              spellCheck={false}
                              name="promo-code-input"
                            />
                            <span className="detail-promo-tooltip" role="tooltip">{t("Code promotionnel facultatif.", "Optional promo code.")}</span>
                          </div>
                          <button
                            type="button"
                            className="pill-button shrink-0 px-5"
                            disabled={promoBusy}
                            onClick={() => void handleApplyPromo()}
                          >
                            {promoBusy ? "..." : t("Appliquer", "Apply")}
                          </button>
                        </div>
                      ) : null}

                    </div>
                    {!effectiveHasAccess && promoError ? <p className="text-sm text-red-500">{promoError}</p> : null}
                  </div>

                  {promoSuccess ? <p className="tiny promo-message success">{promoSuccess}</p> : null}
                    {promoUnlocksFreeAccess && !effectiveHasAccess ? (
                    <div className="share-unlock-box">
                      <strong>{t("Partagez pour déverrouiller", "Share to unlock")}</strong>
                      <p className="tiny">{zeroPriceUnlockMessage}</p>
                      {shareUnlockPending ? (
                        <p className="tiny">
                          {t("Cliquez maintenant sur l'un des boutons de partage en haut de la page. Le livre se déverrouillera aussitôt.", "Use a share button at the top of the page to unlock the book.")} </p>
                      ) : null}
                    </div>
                  ) : null}
                  {accessLoading ? <p className="tiny">{t("Vérification de vos droits...", "Checking access…")}</p> : null}
                  {paymentError ? <p className="tiny promo-message error">{paymentError}</p> : null}
                </div> : (
                  <div className="product-owned-section" style={moduleStyle("commerce", 30)}>
                    <p className="product-owned-notice">{t("Vous possédez déjà ce produit.", "You already own this product.")}</p>
                    <ProductDocumentsPanel
                      productKind="book"
                      bookTitle={book.titleFr}
                      productId={book.id}
                      hasAccess={effectiveHasAccess}
                      accessToken={session?.access_token}
                    />
                  </div>
                )}

                <div className="book-detail-facts" style={moduleStyle("commerce", 30)}>
                  {book.publishDate ? (
                    <div className="split-line">
                      <span>{t("Date de parution", "Publication date")}</span>
                      <strong>{t(book.publishDate, englishPublicationDate(book.publishDate))}</strong>
                    </div>
                  ) : null}
                  {book.asin ? (
                    <div className="split-line">
                      <span>ASIN</span>
                      <strong>{book.asin}</strong>
                    </div>
                  ) : null}
                </div>

                <div className="muted" style={moduleStyle("synopsis", 40)}>{guide ? <>{guide.story}<details className="original-copy"><summary>Original French description</summary><div lang="fr"><FormattedText text={book.synopsisRichFr || book.synopsisFr} /><p>{book.teachingPointFr}</p></div></details></> : <div lang="fr"><FormattedText text={book.synopsisRichFr || book.synopsisFr} /></div>}</div>
                {book.synopsisZh ? <div className="muted" style={moduleStyle("synopsis", 40)}><FormattedText text={book.synopsisRichZh || book.synopsisZh} /></div> : null}

                {book.teachingPointFr ? (
                  <div className="book-detail-note" style={moduleStyle("teaching_point", 50)}>
                    <strong>{t("Point fort", "Highlight")}</strong>
                    <p className="muted">{guide?.focus || book.teachingPointFr}</p>
                  </div>
                ) : null}
              </div>
            </div>
          )}
        </section>
      </section>

    </main>
  );
}
