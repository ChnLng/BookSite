"use client";

import { toolGuides } from "@/lib/english-catalogue";
import { useT } from "@/components/store-language";

import { euros } from "@/lib/euros";
import { ProductCheckout } from "@/components/product-checkout";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, LayoutGrid } from "lucide-react";
import { PartnerAdSlot } from "@/components/partner-ad-slot";
import { AndroidDemoVideo } from "@/components/android-demo-video";
import { PlayTestingNotice, PlayTestingPrice } from "@/components/play-testing-price";
import { getPlayTestingApp, getPriceSyncedPlayApp, getPublicPlayStoreApp, getPublicPlayStoreUrl } from "@/lib/play-testing";
import { FormattedInlineText, FormattedText } from "@/components/formatted-text";
import { ProductDocumentsPanel } from "@/components/product-documents-panel";
import { TopNav } from "@/components/top-nav";
import { useAuth } from "@/components/auth-provider";
import { loadDisplayResources, type DisplayResource } from "@/lib/resources-service";
import { getExternalLinkLabel } from "@/lib/external-link-label";
import { getPreviewAndroidApp } from "@/lib/public-android-resources";

type ReviewRecord = {
  id: string;
  authorName: string;
  rating: number;
  reviewText: string;
  createdAt: string | null;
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
  if (displayName?.trim()) {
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

export default function ResourceDetailPage({
  initialResource = null,
  syncedPlayPrice = null,
}: { initialResource?: DisplayResource | null; syncedPlayPrice?: number | null }) {
  const t = useT();
  const params = useParams<{ id: string }>();
  const { user, session } = useAuth();
  const [resource, setResource] = useState<DisplayResource | null>(initialResource);
  const [relatedResources, setRelatedResources] = useState<DisplayResource[]>([]);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [loading, setLoading] = useState(!initialResource);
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
  const [actionBusy, setActionBusy] = useState(false);
  const [actionMessage, setActionMessage] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [promoBusy, setPromoBusy] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");
  const [promoMessageKind, setPromoMessageKind] = useState<"idle" | "success" | "error">("idle");
  const [appliedPromo, setAppliedPromo] = useState<AppliedPromoState | null>(null);
  const [shareUnlockPending, setShareUnlockPending] = useState(false);
  const [shareUnlockBusy, setShareUnlockBusy] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const resourceId = Array.isArray(params?.id) ? params.id[0] : params?.id || "";
  const testingApp = getPlayTestingApp(resource?.id) || getPlayTestingApp(resource?.slug);
  const publicPlayStoreUrl = getPublicPlayStoreUrl(resource?.id) || getPublicPlayStoreUrl(resource?.slug);
  const publicPlayApp = getPublicPlayStoreApp(resource?.id) || getPublicPlayStoreApp(resource?.slug);
  const previewApp = getPreviewAndroidApp(resource?.id) || getPreviewAndroidApp(resource?.slug);
  const resourceExternalUrl = resource?.externalUrl || "";
  const showResourceExternalUrl = Boolean(
    resourceExternalUrl
    && resourceExternalUrl !== publicPlayStoreUrl
    && !(publicPlayStoreUrl && resourceExternalUrl.includes("/tests-google-play")),
  );
  const basePrice = testingApp?.priceEur ?? resource?.priceEur ?? 0;
  const finalPrice = appliedPromo?.discountedPrice ?? resource?.priceEur ?? 0;
  const hasAppliedPromo = Boolean(appliedPromo);
  const promoUnlocksFreeAccess = finalPrice <= 0;
  const promoError = promoMessageKind === "error" ? promoMessage : "";
  const promoSuccess = promoMessageKind === "success" ? promoMessage : "";
  const roundedAverageRating = Math.round(reviewSummary.averageRating);
  const defaultAuthorName = useMemo(
    () => buildDefaultAuthorName(user?.email, user?.user_metadata?.full_name),
    [user?.email, user?.user_metadata?.full_name],
  );
  const zeroPriceUnlockMessage =
    t("Ce contenu est gratuit ! Partagez notre site à l’aide des boutons situés en haut de la page pour déverrouiller le lien de téléchargement.", "This is free. Use the share buttons at the top to unlock the download.");
  const effectiveHasAccess = accessState.hasAccess;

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

  const fetchReviewData = useCallback(async (targetResourceId: string) => {
    try {
      const response = await fetch(`/api/resources/${targetResourceId}/reviews`, {
        cache: "no-store",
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
  }, []);

  useEffect(() => {
    if (!resourceId) {
      setLoading(false);
      setResource(null);
      setRelatedResources([]);
      setReviews([]);
      setReviewSummary({ averageRating: 0, totalReviews: 0 });
      setReviewsLoading(false);
      return;
    }

    let cancelled = false;

    const loadPage = async () => {
      setLoading(!(initialResource && (initialResource.id === resourceId || initialResource.slug === resourceId)));
      setReviewsLoading(true);

      const resourcesPromise = loadDisplayResources();
      const reviewsPromise = fetchReviewData(resourceId);
      const allResources = (await resourcesPromise).map((item) =>
        syncedPlayPrice !== null && getPriceSyncedPlayApp(item.slug)
          ? { ...item, priceEur: syncedPlayPrice }
          : item,
      );
      const resolvedResource = allResources.find((item) => item.id === resourceId || item.slug === resourceId) || null;

      if (cancelled) {
        return;
      }

      setResource(resolvedResource || initialResource);
      setShareUnlockPending(false);
      setRelatedResources(
        allResources.filter((item) => item.id !== resolvedResource?.id).slice(0, 3),
      );
      setLoading(false);

      const reviewData = await reviewsPromise;

      if (cancelled) {
        return;
      }

      setReviews(reviewData.reviews);
      setReviewSummary(reviewData.summary);
      setReviewsLoading(false);
    };

    void loadPage();

    return () => {
      cancelled = true;
    };
  }, [fetchReviewData, initialResource, resourceId, syncedPlayPrice]);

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

  const refreshAccess = useCallback(async () => {
    if (!resourceId || !session?.access_token) {
      setAccessState({
        hasAccess: false,
        requiresLogin: true,
      });
      setAccessLoading(false);
      return;
    }

    setAccessLoading(true);

    try {
      const response = await authorizedFetch(`/api/resources/${resourceId}/access`, {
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
  }, [authorizedFetch, resourceId, session?.access_token]);

  useEffect(() => {
    void refreshAccess();
  }, [refreshAccess]);

  const priceLabel = useMemo(
    () => euros(hasAppliedPromo ? finalPrice : basePrice, t("fr", "en")),
    [basePrice, finalPrice, hasAppliedPromo],
  );

  useEffect(() => {
    if (!shareUnlockPending || finalPrice > 0) {
      return;
    }

    const handleShared = async () => {
      if (!resource || !session?.access_token || shareUnlockBusy) {
        return;
      }

      setShareUnlockPending(false);
      setShareUnlockBusy(true);

      try {
        const response = await authorizedFetch(`/api/resources/${resource.slug || resource.id}/claim`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            finalPrice,
            promoCode: appliedPromo?.code || "",
          }),
        });
        const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;

        if (!response.ok || !result?.ok) {
          setActionMessage(result?.message || t("Impossible de déverrouiller cette ressource.", "Couldn’t unlock this resource."));
          return;
        }

        setActionMessage(result.message || t("La ressource est maintenant débloquée.", "Resource unlocked."));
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
  }, [appliedPromo?.code, authorizedFetch, finalPrice, refreshAccess, resource, session?.access_token, shareUnlockBusy, shareUnlockPending]);

  const handleApplyPromo = async () => {
    if (!resource) {
      return;
    }

    setPromoBusy(true);
    setPromoMessage("");
    setPromoMessageKind("idle");
    setShareUnlockPending(false);
    setActionMessage("");

    try {
      const response = await fetch("/api/promo-codes/validate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: promoCode,
          priceEur: resource.priceEur,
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
          ? t(`Code ${result.promo.code} appliqué. Le partage peut maintenant déverrouiller cette ressource gratuitement.`, `Code ${result.promo.code} applied. Share to unlock for free.`)
          : t(`Code ${result.promo.code} appliqué. Nouveau prix ${euros(result.promo.discountedPrice)}.`, `Code ${result.promo.code} applied. New price ${euros(result.promo.discountedPrice, "en")}.`),
      );
    } finally {
      setPromoBusy(false);
    }
  };

  const refreshReviews = useCallback(async () => {
    if (!resourceId) {
      return;
    }

    const reviewData = await fetchReviewData(resourceId);
    setReviews(reviewData.reviews);
    setReviewSummary(reviewData.summary);
  }, [fetchReviewData, resourceId]);

  const handleReviewSubmit = async () => {
    if (!resource) {
      return;
    }

    setReviewSubmitting(true);
    setReviewMessage("");

    try {
      const response = await fetch(`/api/resources/${resource.slug || resource.id}/reviews`, {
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

  const handleDownload = async (fileId: string) => {
    if (!resource || !session?.access_token) {
      setActionMessage(t("Connectez-vous pour télécharger.", "Sign in to download."));
      return;
    }

    setActionBusy(true);
    setActionMessage("");

    try {
      const response = await authorizedFetch(`/api/resources/${resource.slug || resource.id}/download?file=${encodeURIComponent(fileId)}`);
      const contentType = response.headers.get("content-type") || "";

      if (response.ok && !contentType.includes("application/json")) {
        const blobUrl = URL.createObjectURL(await response.blob());
        const anchor = document.createElement("a");
        anchor.href = blobUrl;
        anchor.download = resource.downloads.find((entry) => entry.id === fileId)?.labelFr || t("téléchargement", "download");
        anchor.click();
        URL.revokeObjectURL(blobUrl);
        return;
      }

      const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string; url?: string } | null;

      if (!response.ok || !result?.ok || !result.url) {
        setActionMessage(result?.message || t("Impossible de préparer le téléchargement.", "Couldn’t prepare the download."));
        return;
      }

      window.open(result.url, "_blank", "noopener,noreferrer");
    } finally {
      setActionBusy(false);
    }
  };

  if (loading) {
    return (
      <main className="page-shell product-page">
        <TopNav title="Visd AR" subtitle={t("Hub bilingue 🇨🇳 Chinois - Français 🇫🇷", "Bilingual hub 🇨🇳 Chinese – French 🇫🇷")} />
        <section className="panel glass" style={{ marginTop: 22 }}>
          <p className="muted">{t("Chargement de la fiche ressource...", "Loading details…")}</p>
        </section>
      </main>
    );
  }

  if (!resource) {
    return (
      <main className="page-shell product-page">
        <TopNav title="Visd AR" subtitle={t("Hub bilingue 🇨🇳 Chinois - Français 🇫🇷", "Bilingual hub 🇨🇳 Chinese – French 🇫🇷")} />
        <section className="panel glass" style={{ marginTop: 22 }}>
          <h1 className="section-title">{t("Ressource introuvable", "Resource not found")}</h1>
          <p className="section-caption">{t("Cette fiche n'est plus disponible.", "This product is no longer available.")}</p>
        </section>
      </main>
    );
  }

  const galleryImages = Array.from(new Set([resource.coverImageUrl, ...resource.galleryImages])).slice(0, 8);
  const selectedGalleryImage = galleryImages[galleryIndex] || resource.coverImageUrl;

  const guide = t("fr", "en") === "en" ? toolGuides[resource.slug || resource.id] : undefined;
  return (
    <main className="page-shell product-page">
      <TopNav title="Visd AR" subtitle={t("Hub bilingue 🇨🇳 Chinois - Français 🇫🇷", "Bilingual hub 🇨🇳 Chinese – French 🇫🇷")} />

      <nav className="shop-crumb" aria-label={t("Fil d’Ariane", "Breadcrumbs")}><Link href="/catalogue">{t("Catalogue", "Catalogue")}</Link><span>/</span>{publicPlayStoreUrl || previewApp ? <Link href="/catalogue?q=android">{t("Applications Android", "Android apps")}</Link> : <Link href="/catalogue?view=autres">{t("Autres outils ludiques", "Other learning tools")}</Link>}</nav>

      <section className="book-detail-layout resource-detail-layout" style={{ marginTop: 22 }}>
        <aside className="book-detail-sidebar resource-related-sidebar">
          <div className="panel glass">
            <div className="section-heading">
              <span className="section-heading-icon" aria-hidden="true">
                <LayoutGrid size={17} />
              </span>
              <span className="section-heading-text">{t("Produits associés", "You might also like")}</span>
            </div>
            <div className="book-detail-related-list">
              {loading ? (
                <p className="muted">{t("Chargement des suggestions...", "Loading suggestions…")}</p>
              ) : relatedResources.length > 0 ? (
                relatedResources.map((item) => (
                  <Link className="book-detail-related-card" key={item.id} href={`/outils/${item.slug || item.id}`}>
                    <div className="book-detail-related-cover resource-related-cover">
                      <Image
                        src={item.coverImageUrl}
                        alt={item.titleFr}
                        fill
                        sizes="140px"
                        className="book-cover-image"
                      />
                    </div>
                    <div className="book-detail-related-copy">
                      <strong>{item.titleFr}</strong>
                      <span className="tiny">{getPreviewAndroidApp(item.id)?.priceEur === null ? t("Essai 14 jours · modules payants", "14-day trial · paid modules") : getPlayTestingApp(item.id) || getPlayTestingApp(item.slug) ? <PlayTestingPrice priceEur={(getPlayTestingApp(item.id) || getPlayTestingApp(item.slug))!.priceEur} /> : euros(item.priceEur, t("fr", "en"))}</span>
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

        <section className="panel glass resource-detail-main">
          <div className="book-detail-hero resource-detail-hero">
            <div className="book-detail-cover-column resource-detail-cover-column">
          <article className="panel glass resource-cover-panel">
            <div className="resource-detail-cover">
              {galleryImages.length > 1 ? <button className="resource-gallery-arrow previous" type="button" aria-label={t("Image précédente", "Previous image")} disabled={galleryIndex === 0} onClick={() => setGalleryIndex((index) => Math.max(0, index - 1))}><ChevronLeft size={20} /></button> : null}
              <img
                src={selectedGalleryImage}
                alt={resource.titleFr}
                className="resource-detail-cover-image"
              />
              {galleryImages.length > 1 ? <button className="resource-gallery-arrow next" type="button" aria-label={t("Image suivante", "Next image")} disabled={galleryIndex === galleryImages.length - 1} onClick={() => setGalleryIndex((index) => Math.min(galleryImages.length - 1, index + 1))}><ChevronRight size={20} /></button> : null}
              {galleryImages.length > 1 ? <span className="resource-gallery-count">{galleryIndex + 1} / {galleryImages.length}</span> : null}
            </div>
          </article>

          <div className="book-review-card">
            <div className="book-review-summary">
              <div>
                <strong>{t("Avis des utilisateurs", "User reviews")}</strong>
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
              <label className="tiny" htmlFor="resource-review-author">
                {t("Votre pseudo ou prénom", "Nickname or first name")} </label>
              <input
                id="resource-review-author"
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

              <label className="tiny" htmlFor="resource-review-text">
                {t("Votre ressenti après utilisation", "Your experience")} </label>
              <textarea
                id="resource-review-text"
                className="textarea compact-textarea"
                value={reviewForm.reviewText}
                onChange={(event) =>
                  setReviewForm((current) => ({
                    ...current,
                    reviewText: event.target.value,
                  }))
                }
                placeholder={t("Partagez votre experience en quelques lignes...", "Tell us about your experience…")}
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
                <p className="muted">{t("Aucun retour pour l'instant. Votre expérience peut faire naître la première étoile.", "Be the first to review this product.")}</p>
              )}
            </div>
          </div>
            </div>

            <div className="resource-detail-content">
          <span className="badge">{publicPlayStoreUrl || previewApp ? t("Application Android", "Android app") : t("Outil ludique", "Learning tool")}</span>
          <h1 className="book-detail-title" style={{ marginTop: 18 }}><FormattedInlineText text={resource.titleRichFr || resource.titleFr} /></h1>

          {testingApp ? <PlayTestingNotice app={testingApp} priceEur={basePrice} /> : null}
          {publicPlayStoreUrl && publicPlayApp ? (
            <div className="resource-action-stack">
              <div className="resource-inline-price">
                <span className="resource-price-tag">{resource.priceEur > 0 ? euros(resource.priceEur, t("fr", "en")) : t("Prix sur Google Play", "Price on Google Play")}</span>
                <span className="tiny">{t("Paiement et installation sur Google Play", "French price · Check Google Play for your local price")}</span>
              </div>
              <div className="resource-buy-row">
                <a className="cta-button resource-buy-button" href={publicPlayStoreUrl} target="_blank" rel="noopener noreferrer">
                  {t("Acheter sur Google Play", "Buy on Google Play")} </a>
              </div>
              <p className="tiny">{t("L’achat et l’accès à cette application sont gérés par Google Play. Aucun second paiement sur visdar.fr.", "Google Play handles purchase and access. You won’t be charged again on visdar.fr.")}</p>
            </div>
          ) : previewApp ? <div className="resource-action-stack">
            <div className="resource-inline-price">
              <span className="resource-price-tag">{previewApp.priceEur === null ? t("Essai 14 jours", "14-day trial") : euros(previewApp.priceEur, t("fr","en"))}</span>
              <span className="tiny">{previewApp.priceEur === null ? t("Modules en achat intégré sur Google Play", "Modules sold via in-app purchases on Google Play") : t("Prix normal sur Google Play", "Regular Google Play price in France")}</span>
            </div>
            <div className="resource-buy-row">
              <a className="cta-button resource-buy-button" href={previewApp.externalUrl} target="_blank" rel="noopener noreferrer">{t("Voir sur Google Play", "View on Google Play")}</a>
            </div>
            <p className="tiny">{t("Cette application est encore en test fermé. Sa fiche Google Play et son installation sont réservées aux comptes invités. Aucun paiement pour cette application n’est collecté sur visdar.fr.", "This app is in closed testing. Only invited accounts can view and install it on Google Play. We don’t collect payment for it here.")}</p>
          </div> : !effectiveHasAccess && !testingApp ? <div className="resource-action-stack">
            <div className="resource-inline-price">
              <div className="promo-price-tag-wrap">
                {hasAppliedPromo ? <span className="promo-original-price">{basePrice.toFixed(2)} EUR</span> : null}
                <span className="resource-price-tag">{priceLabel}</span>
              </div>
              <span className="tiny">
                {promoUnlocksFreeAccess ? t("Accès gratuit après partage", "Free access after sharing") : t("Paiement sécurisé puis téléchargement", "Secure payment then download")}
              </span>
            </div>

            <div className="resource-inline-promo">
              <div className="resource-commerce-toolbar">
                {!effectiveHasAccess ? (
                  <div className="resource-promo-row">
                    <div className="compact-promo-field">
                      <input
                        type="text"
                        className="input resource-promo-input"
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

                <div className="resource-buy-row">
                  {showResourceExternalUrl ? (
                    <a
                      href={resourceExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-button external-link-button shrink-0 flex items-center gap-2"
                    >
                      <ExternalLink size={14} />
                      <span>{getExternalLinkLabel(resourceExternalUrl)}</span>
                      <span className="external-link-tooltip" role="tooltip">
                        {resourceExternalUrl}
                      </span>
                    </a>
                  ) : null}
                </div>
              </div>

              {!effectiveHasAccess && promoError ? <p className="text-sm text-red-500">{promoError}</p> : null}
            </div>
          </div> : effectiveHasAccess ? (
            <div className="product-owned-section">
              <p className="product-owned-notice">{t("Vous possédez déjà ce produit.", "You already own this product.")}</p>
              <ProductDocumentsPanel
                productKind="resource"
                productId={resource.id}
                hasAccess={effectiveHasAccess}
                accessToken={session?.access_token}
              />
            </div>
          ) : null}

          {!publicPlayStoreUrl && !previewApp && !testingApp && <div className="product-offer">
            <ProductCheckout kind="resource" slug={resource.slug || resource.id} title={resource.titleFr}
              price={finalPrice} promo={appliedPromo?.code} owned={effectiveHasAccess} checking={accessLoading || actionBusy}
              refresh={refreshAccess} onFree={() => {setShareUnlockPending(true); document.querySelector<HTMLDetailsElement>(".shop-share")?.setAttribute("open",""); document.querySelector<HTMLElement>(".shop-share summary")?.focus();setActionMessage(zeroPriceUnlockMessage);}} />
          </div>}
          {testingApp || publicPlayApp ? <AndroidDemoVideo packageName={(testingApp || publicPlayApp)!.packageName} title={resource.titleFr} /> : null}
          <div className="section-caption" style={{ marginTop: 18 }}>{guide ? <>{guide}<details className="original-copy"><summary>Original French description</summary><div lang="fr"><FormattedText text={resource.summaryRichFr || resource.summaryFr} /></div></details></> : <div lang="fr"><FormattedText text={resource.summaryRichFr || resource.summaryFr} /></div>}</div>

          {promoSuccess ? <p className="tiny promo-message success">{promoSuccess}</p> : null}

          {actionMessage ? <p className="tiny">{actionMessage}</p> : null}
          {accessLoading ? <p className="tiny">{t("Vérification de vos droits...", "Checking access…")}</p> : null}
          {paymentError ? <p className="tiny promo-message error">{paymentError}</p> : null}

          {promoUnlocksFreeAccess && !effectiveHasAccess ? (
            <div className="share-unlock-box">
              <strong>{t("Partagez pour déverrouiller", "Share to unlock")}</strong>
              <p className="tiny">{zeroPriceUnlockMessage}</p>
              {shareUnlockPending ? (
                <p className="tiny">
                  {t("Cliquez maintenant sur l'un des boutons de partage en haut de la page. Les téléchargements se déverrouilleront aussitôt.", "Use a share button at the top of the page to unlock the downloads.")} </p>
              ) : null}
            </div>
          ) : null}

            </div>
          </div>
        </section>
      </section>

    </main>
  );
}
