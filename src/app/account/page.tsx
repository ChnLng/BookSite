"use client";

import { ReadingDialog, type ReadingSource } from "@/components/reading-dialog";
import { useT } from "@/components/store-language";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { LockKeyhole } from "lucide-react";
import { PasswordSettingsCard } from "@/components/password-settings-card";
import { AccountPlayTestingCodes } from "@/components/account-play-testing-codes";
import { TopNav } from "@/components/top-nav";
import { AuthModal } from "@/components/auth-modal";
import { useAuth } from "@/components/auth-provider";
import {
  isPdfDocument,
  preferredOnlineViewDocument,
  type ProductKind,
  type PublicProductDocument,
} from "@/lib/product-documents";
import { bookIdFromDownload, hasDeliveryAccess } from "@/lib/purchase-access";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

type CommentRecord = {
  id: string;
  content: string | null;
  author_name: string | null;
  created_at: string | null;
};

type LikedCommentRecord = {
  likeId: string;
  commentId: string;
  content: string | null;
  authorName: string | null;
  createdAt: string | null;
};

type EvaluationRecord = {
  id: string;
  kind: "book" | "resource";
  itemId: string;
  slug: string;
  title: string;
  imageUrl: string;
  authorName: string | null;
  rating: number;
  reviewText: string;
  createdAt: string | null;
};

type DownloadRecord = {
  id: string;
  download_kind: string | null;
  book_id: string | null;
  book_title: string | null;
  resource_id: string | null;
  resource_title: string | null;
  download_url: string | null;
  created_at: string | null;
  amount_paid?: number | null;
  currency?: string | null;
  payment_status?: string | null;
  paid_at?: string | null;
  refunded_at?: string | null;
  invoice_number?: string | null;
  download_count?: number | null;
  last_downloaded_at?: string | null;
};

type DonationRecord = {
  id: string;
  amount: number | null;
  currency: string | null;
  note: string | null;
  payment_status: string | null;
  paid_at: string | null;
  created_at: string | null;
};

export default function AccountPage() {
  const t = useT();
  const { user, profile, session, loading } = useAuth();
  const [comments, setComments] = useState<CommentRecord[]>([]);
  const [downloads, setDownloads] = useState<DownloadRecord[]>([]);
  const [reader, setReader] = useState<ReadingSource>();
  const [onlineViewDocuments, setOnlineViewDocuments] = useState<Map<string, PublicProductDocument>>(new Map());
  const [donations, setDonations] = useState<DonationRecord[]>([]);
  const [likedComments, setLikedComments] = useState<LikedCommentRecord[]>([]);
  const [evaluations, setEvaluations] = useState<EvaluationRecord[]>([]);
  const [authOpen, setAuthOpen] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [activeTab, setActiveTab] = useState<"comments" | "purchases" | "downloads" | "donations" | "likes" | "evaluations" | "playCodes">("purchases");
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState("");
  const [editingAuthorName, setEditingAuthorName] = useState("");
  const [commentActionMessage, setCommentActionMessage] = useState("");
  const [documentActionMessage, setDocumentActionMessage] = useState("");
  const [documentActionKey, setDocumentActionKey] = useState("");
  const [showPasswordSection, setShowPasswordSection] = useState(false);

  useEffect(() => {
    if (!user) {
      setComments([]);
      setDownloads([]);
      setOnlineViewDocuments(new Map());
      setDonations([]);
      setLikedComments([]);
      setEvaluations([]);
    }
  }, [user]);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();

    if (!supabase || !user) {
      setFetching(false);
      return;
    }

    let cancelled = false;
    const load = async () => {
      setLoadError(false);
      setFetching(true);
      const [
        { data: commentData },
        purchaseResponse,
        { data: donationData },
        { data: likedRows },
        { data: bookReviewRows },
        { data: resourceReviewRows },
      ] = await Promise.all([
        supabase.from("comments").select("id, content, author_name, created_at").eq("user_id", user.id).order("created_at", { ascending: false }),
        session?.access_token
          ? fetch("/api/account/purchases", {
              headers: { Authorization: `Bearer ${session.access_token}` },
              cache: "no-store",
            })
          : Promise.resolve(null),
        supabase.from("donations").select("id, amount, currency, note, payment_status, paid_at, created_at").eq("user_id", user.id).order("paid_at", { ascending: false, nullsFirst: false }).order("created_at", { ascending: false }),
        supabase.from("comment_likes").select("id, comment_id").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("book_reviews").select("id, book_id, author_name, rating, review_text, created_at").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("resource_reviews").select("id, resource_id, author_name, rating, review_text, created_at").eq("user_id", user.id).order("created_at", { ascending: false }),
      ]);

      const purchaseResult = purchaseResponse
        ? await purchaseResponse.json().catch(() => null) as { ok?: boolean; purchases?: DownloadRecord[] } | null
        : null;
      if (!purchaseResult?.ok) throw new Error(t("Achats indisponibles", "Purchases unavailable"));
      const mergedDownloads = purchaseResult?.ok ? purchaseResult.purchases || [] : [];

      const documentTargets = Array.from(new Map(mergedDownloads.flatMap((download) => {
        const isResource = download.download_kind === "resource" && download.resource_id;
        const productId = isResource ? download.resource_id : bookIdFromDownload(download);
        const productKind = isResource ? "resource" : "book";
        return productId ? [[`${productKind}:${productId}`, { productKind, productId }]] : [];
      })).values());
      const onlineViewEntries = await Promise.all(documentTargets.map(async ({ productKind, productId }) => {
        try {
          const response = await fetch(`/api/products/${productKind}/${encodeURIComponent(productId)}/documents`, { cache: "no-store" });
          const result = await response.json().catch(() => null) as { ok?: boolean; documents?: PublicProductDocument[] } | null;
          const document = result?.ok ? preferredOnlineViewDocument(result.documents || []) : null;
          return document ? { key: `${productKind}:${productId}`, document } : null;
        } catch {
          return null;
        }
      }));

      const likedCommentIds = Array.from(
        new Set(((likedRows || []) as Array<{ id: string; comment_id: string | null }>).map((row) => row.comment_id).filter(Boolean) as string[]),
      );
      const likedRowsByCommentId = new Map(
        ((likedRows || []) as Array<{ id: string; comment_id: string | null }>)
          .filter((row) => row.comment_id)
          .map((row) => [row.comment_id as string, row.id]),
      );

      const [{ data: likedCommentRows }, { data: bookRows }, { data: resourceRows }] = await Promise.all([
        likedCommentIds.length > 0
          ? supabase
              .from("comments")
              .select("id, content, author_name, created_at")
              .in("id", likedCommentIds)
              .order("created_at", { ascending: false })
          : Promise.resolve({ data: [] }),
        (bookReviewRows || []).length > 0
          ? supabase
              .from("books")
              .select("id, slug, title_fr, cover_image")
          : Promise.resolve({ data: [] }),
        (resourceReviewRows || []).length > 0
          ? supabase
              .from("resource_items")
              .select("id, slug, title_fr, cover_image_url, qr_image_url")
          : Promise.resolve({ data: [] }),
      ]);

      const likedCommentRecords = ((likedCommentRows || []) as Array<{
        id: string;
        content: string | null;
        author_name: string | null;
        created_at: string | null;
      }>).map((row) => ({
        likeId: likedRowsByCommentId.get(row.id) || row.id,
        commentId: row.id,
        content: row.content,
        authorName: row.author_name,
        createdAt: row.created_at,
      }));

      const bookMetaById = new Map<string, { id: string; slug: string | null; title_fr: string | null; cover_image: string | null }>();
      ((bookRows || []) as Array<{ id: string; slug: string | null; title_fr: string | null; cover_image: string | null }>).forEach((row) => {
        bookMetaById.set(row.id, row);
        if (row.slug) bookMetaById.set(row.slug, row);
      });

      const resourceMetaById = new Map<string, {
        id: string;
        slug: string | null;
        title_fr: string | null;
        cover_image_url: string | null;
        qr_image_url: string | null;
      }>();
      ((resourceRows || []) as Array<{
          id: string;
          slug: string | null;
          title_fr: string | null;
          cover_image_url: string | null;
          qr_image_url: string | null;
        }>).forEach((row) => {
          resourceMetaById.set(row.id, row);
          if (row.slug) resourceMetaById.set(row.slug, row);
        });

      const mergedEvaluations: EvaluationRecord[] = [
        ...((bookReviewRows || []) as Array<{
          id: string;
          book_id: string | null;
          author_name: string | null;
          rating: number | null;
          review_text: string | null;
          created_at: string | null;
        }>).map((row) => {
          const meta = row.book_id ? bookMetaById.get(row.book_id) : null;
          return {
            id: row.id,
            kind: "book" as const,
            itemId: row.book_id || "",
            slug: meta?.slug || row.book_id || "",
            title: meta?.title_fr || t("Livre", "Book"),
            imageUrl: meta?.cover_image || "/images/logo.png",
            authorName: row.author_name,
            rating: Number(row.rating || 0),
            reviewText: row.review_text || "",
            createdAt: row.created_at,
          };
        }),
        ...((resourceReviewRows || []) as Array<{
          id: string;
          resource_id: string | null;
          author_name: string | null;
          rating: number | null;
          review_text: string | null;
          created_at: string | null;
        }>).map((row) => {
          const meta = row.resource_id ? resourceMetaById.get(row.resource_id) : null;
          return {
            id: row.id,
            kind: "resource" as const,
            itemId: row.resource_id || "",
            slug: meta?.slug || row.resource_id || "",
            title: meta?.title_fr || t("Outil", "Tool"),
            imageUrl: meta?.cover_image_url || meta?.qr_image_url || "/images/logo.png",
            authorName: row.author_name,
            rating: Number(row.rating || 0),
            reviewText: row.review_text || "",
            createdAt: row.created_at,
          };
        }),
      ].sort((left, right) => {
        const leftTime = left.createdAt ? new Date(left.createdAt).getTime() : 0;
        const rightTime = right.createdAt ? new Date(right.createdAt).getTime() : 0;
        return rightTime - leftTime;
      });

      if (cancelled) return;
      setComments(
        ([...(commentData || [])] as CommentRecord[]).sort((left, right) => {
          const leftTime = left.created_at ? new Date(left.created_at).getTime() : 0;
          const rightTime = right.created_at ? new Date(right.created_at).getTime() : 0;
          return rightTime - leftTime;
        }),
      );
      setDownloads(mergedDownloads);
      const nextOnlineViewDocuments = new Map<string, PublicProductDocument>();
      onlineViewEntries.forEach((entry) => {
        if (entry) nextOnlineViewDocuments.set(entry.key, entry.document);
      });
      setOnlineViewDocuments(nextOnlineViewDocuments);
      setDonations((donationData || []) as DonationRecord[]);
      setLikedComments(likedCommentRecords);
      setEvaluations(mergedEvaluations);
      setFetching(false);
    };

    void load().catch(() => {
      if (!cancelled) {setFetching(false); setLoadError(true);}
    });
    return () => { cancelled = true; };
  }, [session?.access_token, user]);

  const greeting = useMemo(() => profile?.displayName || user?.email || t("Lecteur", "Reader"), [profile, user]);
  const downloadedRecords = useMemo(
    () => downloads.filter(
      (download) =>
        hasDeliveryAccess(download)
        && (Number(download.download_count || 0) > 0 || Boolean(download.last_downloaded_at)),
    ),
    [downloads],
  );

  const startEditingComment = (comment: CommentRecord) => {
    setEditingCommentId(comment.id);
    setEditingContent(comment.content || "");
    setEditingAuthorName(comment.author_name || "");
    setCommentActionMessage("");
  };

  const cancelEditingComment = () => {
    setEditingCommentId(null);
    setEditingContent("");
    setEditingAuthorName("");
  };

  const saveComment = async (commentId: string) => {
    const supabase = getSupabaseBrowserClient();

    if (!supabase || !user || !editingContent.trim()) {
      return;
    }

    const { error } = await supabase
      .from("comments")
      .update({
        content: editingContent.trim(),
        author_name: editingAuthorName.trim() || null,
      })
      .eq("id", commentId)
      .eq("user_id", user.id);

    if (error) {
      setCommentActionMessage(error.message);
      return;
    }

    setComments((current) =>
      current.map((comment) =>
        comment.id === commentId
          ? {
              ...comment,
              content: editingContent.trim(),
              author_name: editingAuthorName.trim() || null,
            }
          : comment,
      ),
    );
    cancelEditingComment();
    setCommentActionMessage(t("Commentaire mis à jour.", "Comment updated."));
  };

  const deleteComment = async (commentId: string) => {
    const supabase = getSupabaseBrowserClient();

    if (!supabase || !user) {
      return;
    }

    const { error } = await supabase.from("comments").delete().eq("id", commentId).eq("user_id", user.id);

    if (error) {
      setCommentActionMessage(error.message);
      return;
    }

    setComments((current) => current.filter((comment) => comment.id !== commentId));
    if (editingCommentId === commentId) {
      cancelEditingComment();
    }
    setCommentActionMessage(t("Commentaire supprimé.", "Comment deleted."));
  };

  const handlePdfDownload = async (bookId: string) => {
    if (!session?.access_token) {
      return;
    }

    const response = await fetch(`/api/books/${bookId}/pdf`, {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });

    if (!response.ok) {
      return;
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = `${bookId}_book.pdf`;
    anchor.click();
    URL.revokeObjectURL(objectUrl);
  };

  const handleResourceDownload = async (resourceId: string) => {
    if (!session?.access_token) {
      return;
    }

    const response = await fetch(`/api/resources/${resourceId}/download`, {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });

    const contentType = response.headers.get("content-type") || "";
    if (response.ok && !contentType.includes("application/json")) {
      const blobUrl = URL.createObjectURL(await response.blob());
      const anchor = document.createElement("a");
      anchor.href = blobUrl;
      anchor.download = t("téléchargement", "download");
      anchor.click();
      URL.revokeObjectURL(blobUrl);
      return;
    }

    const result = (await response.json().catch(() => null)) as { ok?: boolean; url?: string } | null;

    if (!response.ok || !result?.ok || !result.url) {
      return;
    }

    window.open(result.url, "_blank", "noopener,noreferrer");
  };

  const openOnlineDocument = async (
    productKind: ProductKind,
    productId: string,
    onlineDocument: PublicProductDocument,
  ) => {
    const actionKey = `${productKind}:${productId}:${onlineDocument.id}`;
    setDocumentActionMessage("");
    setDocumentActionKey(actionKey);

    if (isPdfDocument(onlineDocument)) {
      setReader({kind:productKind, productId, documentId:onlineDocument.id, title:onlineDocument.labelFr || onlineDocument.fileName});
      setDocumentActionKey("");
      return;
    }

    if (!session?.access_token) {
      setDocumentActionMessage(t("Reconnectez-vous pour ouvrir ce document.", "Sign in again to open this file."));
      setDocumentActionKey("");
      return;
    }

    const previewWindow = window.open("about:blank", "_blank");
    if (previewWindow) previewWindow.opener = null;
    try {
      const response = await fetch(
        `/api/products/${productKind}/${encodeURIComponent(productId)}/documents/${encodeURIComponent(onlineDocument.id)}/grant`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${session.access_token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ mode: "view" }),
        },
      );
      const result = await response.json().catch(() => null) as { ok?: boolean; url?: string; message?: string } | null;
      if (!response.ok || !result?.ok || !result.url) {
        throw new Error(result?.message || t("Ouverture impossible.", "Couldn’t open this file."));
      }
      if (previewWindow) previewWindow.location.replace(result.url);
      else window.location.href = result.url;
    } catch (error) {
      previewWindow?.close();
      setDocumentActionMessage(error instanceof Error ? error.message : t("Ouverture impossible.", "Couldn’t open this file."));
    } finally {
      setDocumentActionKey("");
    }
  };

  const downloadInvoice = async (purchaseId: string, invoiceNumber?: string | null) => {
    if (!session?.access_token) return;
    const response = await fetch(`/api/account/purchases/${purchaseId}/invoice`, { headers: { Authorization: `Bearer ${session.access_token}` } });
    if (!response.ok) return;
    const url = URL.createObjectURL(await response.blob());
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `facture-${invoiceNumber || purchaseId}.pdf`; anchor.click(); URL.revokeObjectURL(url);
  };

  const downloadDonationInvoice = async (donationId: string) => {
    if (!session?.access_token) return;
    const response = await fetch(`/api/account/donations/${donationId}/invoice`, {
      headers: { Authorization: `Bearer ${session.access_token}` },
    });
    if (!response.ok) return;
    const url = URL.createObjectURL(await response.blob());
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `facture-donation-${donationId}.pdf`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const donationStatusLabel = (status?: string | null) => {
    if (status === "paid") return t("Payé", "Paid");
    if (status === "refunded") return t("Remboursé", "Refunded");
    if (status === "refund_pending") return t("Remboursement en cours", "Refund pending");
    if (status === "refund_failed") return t("Échec du remboursement", "Refund failed");
    return t("En attente", "Pending");
  };

  const toggleLikedComment = async (commentId: string) => {
    if (!session?.access_token) {
      return;
    }

    const response = await fetch(`/api/messages/${commentId}/like`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });

    if (!response.ok) {
      return;
    }

    setLikedComments((current) => current.filter((item) => item.commentId !== commentId));
  };

  const renderStars = (rating: number) => {
    const safeRating = Math.max(0, Math.min(5, Math.round(rating)));
    return "★".repeat(safeRating) + "☆".repeat(Math.max(0, 5 - safeRating));
  };

  const tabs = [
    { key: "purchases", label: t("Mes achats", "My purchases"), count: downloads.length },
    { key: "downloads", label: t("Téléchargements", "Downloads"), count: downloadedRecords.length },
    { key: "evaluations", label: t("Évaluations", "Reviews"), count: evaluations.length },
    { key: "comments", label: t("Commentaires", "Comments"), count: comments.length },
    { key: "likes", label: t("J’aime", "Likes"), count: likedComments.length },
    { key: "playCodes", label: t("Codes Google Play", "Google Play codes"), count: null },
    { key: "donations", label: "Donations", count: donations.length },
  ] as const;

  return (
    <main className="page-shell reader-account">
      {reader && session?.access_token && <ReadingDialog source={reader} onClose={()=>setReader(undefined)} />}
      <TopNav
        title="Visd AR"
        subtitle={t("Hub bilingue 🇨🇳 Chinois - Français 🇫🇷", "Bilingual hub 🇨🇳 Chinese – French 🇫🇷")}
        showAdmin
        showLogout
      />

      <section className="panel glass" style={{ marginTop: 22 }}>
        <div className="account-header-row">
          <h1 className="section-title" style={{ fontFamily: "var(--font-heading), serif", margin: 0 }}>
            {t("Ma bibliothèque", "My library")} </h1>
          {user ? (
            <button
              className="pill-button account-password-toggle"
              type="button"
              onClick={() => setShowPasswordSection((current) => !current)}
              aria-expanded={showPasswordSection}
              aria-controls="account-password-section"
            >
              <LockKeyhole size={15} />
              <span>{t("Modifier le mot de passe", "Change password")}</span>
            </button>
          ) : null}
        </div>
        <p className="section-caption">
          {user ? greeting : t("Connectez-vous pour retrouver vos livres, vos téléchargements et vos factures.", "Sign in to access your books, downloads and invoices.")}
        </p>

        <AuthModal open={authOpen} onClose={() => setAuthOpen(false)}/>
        {!loading && !user ? <button className="cta-button" onClick={()=>setAuthOpen(true)}>{t("Se connecter ou créer un compte", "Sign in or create an account")}</button> :
          loadError ? <p role="alert">{t("Vos achats n’ont pas pu être chargés.", "Couldn’t load your purchases.")} <button className="pill-button" onClick={()=>location.reload()}>{t("Réessayer", "Try again")}</button></p> :
          loading || fetching ? (
          <p className="muted">{t("Chargement…", "Loading…")}</p>
        ) : (
          <>
            {user && showPasswordSection ? (
              <div id="account-password-section" className="account-password-section">
                <PasswordSettingsCard
                  userEmail={user.email}
                  onSuccess={() => {
                    setShowPasswordSection(false);
                  }}
                />
              </div>
            ) : null}

            <div className="account-tab-strip" style={{ marginBottom: 18 }}>
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  className={activeTab === tab.key ? "account-tab active" : "account-tab"}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                >
                  <span>{tab.label}</span>
                  {typeof tab.count === "number" ? <strong>{tab.count}</strong> : null}
                </button>
              ))}
            </div>

            <div className="account-list account-panel-list">
              {activeTab === "comments" ? (
                <div className="account-card">
                  <div className="account-card-stat">
                    <span>{t("Commentaires publiés :", "Published comments")} <strong>{comments.length}</strong></span>
                  </div>
                  {comments.length === 0 ? (
                    <p className="muted">{t("Aucun commentaire pour le moment. Laissez-en un depuis l'accueil.", "No comments yet.")}</p>
                  ) : (
                    comments.map((comment) => (
                      <div
                        key={comment.id}
                        className={`account-comment-row${editingCommentId === comment.id ? " is-editing" : ""}`}
                      >
                        <div className="account-comment-author tiny">
                          {comment.author_name || "—"}
                        </div>
                        <div className="account-comment-content">
                          {editingCommentId === comment.id ? (
                            <>
                              <input
                                className="input"
                                value={editingAuthorName}
                                onChange={(event) => setEditingAuthorName(event.target.value)}
                                placeholder={t("Pseudo", "Nickname")}
                                style={{ marginBottom: 10 }}
                              />
                              <textarea
                                className="textarea"
                                value={editingContent}
                                onChange={(event) => setEditingContent(event.target.value)}
                                style={{ minHeight: 80 }}
                              />
                            </>
                          ) : (
                            <span>{comment.content || t("Commentaire", "Comment")}</span>
                          )}
                        </div>
                        <div className="account-comment-date tiny">
                          {comment.created_at ? new Date(comment.created_at).toLocaleDateString(t("fr-FR", "en-GB")) : "—"}
                        </div>
                        <div className="actions-row account-comment-actions">
                          {editingCommentId === comment.id ? (
                            <>
                              <button className="pill-button" type="button" onClick={() => void saveComment(comment.id)}>
                                {t("Enregistrer", "Save")} </button>
                              <button className="pill-button" type="button" onClick={cancelEditingComment}>
                                {t("Annuler", "Cancel")} </button>
                            </>
                          ) : (
                            <>
                              <button className="pill-button" type="button" onClick={() => startEditingComment(comment)}>
                                {t("Modifier", "Edit")} </button>
                              <button className="pill-button" type="button" onClick={() => void deleteComment(comment.id)}>
                                {t("Supprimer", "Delete")} </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                  {commentActionMessage ? <p className="tiny">{commentActionMessage}</p> : null}
                </div>
              ) : null}

              {activeTab === "likes" ? (
                <div className="account-card">
                  <div className="account-card-stat">
                    <span>{t("Commentaires aimés :", "Liked comments")} <strong>{likedComments.length}</strong></span>
                  </div>
                  {likedComments.length === 0 ? (
                    <p className="muted">{t("Aucun j'aime pour le moment. Revenez sur l'accueil pour soutenir les commentaires que vous aimez.", "No likes yet.")}</p>
                  ) : (
                    likedComments.map((item) => (
                      <div key={item.likeId} className="split-line" style={{ marginTop: 8, alignItems: "flex-start" }}>
                        <div style={{ flex: 1 }}>
                          <div className="tiny" style={{ marginBottom: 4 }}>
                            {item.authorName || t("Lecteur", "Reader")}
                          </div>
                          <span>{item.content || t("Commentaire", "Comment")}</span>
                          <div className="tiny" style={{ marginTop: 6 }}>
                            {item.createdAt ? new Date(item.createdAt).toLocaleDateString(t("fr-FR", "en-GB")) : "—"}
                          </div>
                        </div>
                        <div className="actions-row" style={{ marginTop: 0, flexShrink: 0 }}>
                          <button className="pill-button" type="button" onClick={() => void toggleLikedComment(item.commentId)}>
                            {t("Retirer le j'aime", "Unlike")} </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : null}

              {activeTab === "evaluations" ? (
                <div className="account-card">
                  <div className="account-card-stat">
                    <span>{t("Évaluations publiées :", "Published reviews")} <strong>{evaluations.length}</strong></span>
                  </div>
                  {evaluations.length === 0 ? (
                    <p className="muted">{t("Aucune évaluation publiée pour le moment.", "No reviews yet.")}</p>
                  ) : (
                    evaluations.map((evaluation) => {
                      const itemHref = evaluation.kind === "book" ? `/livres/${evaluation.slug}` : `/outils/${evaluation.slug}`;
                      return (
                        <div key={`${evaluation.kind}-${evaluation.id}`} className="account-evaluation-row">
                          <div className="account-evaluation-cover">
                            <Image
                              src={evaluation.imageUrl}
                              alt={evaluation.title}
                              fill
                              sizes="44px"
                              style={{ objectFit: "cover" }}
                            />
                          </div>
                          <Link className="account-evaluation-product" href={itemHref}>
                            {evaluation.title}
                          </Link>
                          <span className="account-evaluation-kind tiny">{evaluation.kind === "book" ? t("Livre", "Book") : t("Outil", "Tool")}</span>
                          <span className="account-evaluation-rating tiny">
                            {renderStars(evaluation.rating)}
                            {evaluation.authorName ? ` · ${evaluation.authorName}` : ""}
                          </span>
                          <span className="account-evaluation-text tiny">
                            {evaluation.reviewText || t("Évaluation sans texte.", "Rating only.")}
                          </span>
                          <span className="account-evaluation-date tiny">
                            {evaluation.createdAt ? new Date(evaluation.createdAt).toLocaleDateString(t("fr-FR", "en-GB")) : "—"}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : null}

              {activeTab === "downloads" ? (
                <div className="account-card">
                  <div className="account-card-stat">
                    <span>{t("Produits téléchargés :", "Downloads")} <strong>{downloadedRecords.length}</strong></span>
                  </div>
                  {downloadedRecords.length === 0 ? (
                    <p className="muted">{t("Aucun téléchargement enregistré.", "No downloads yet.")}</p>
                  ) : (
                    downloadedRecords.map((download) => {
                      const readBookId = bookIdFromDownload(download);
                      const isResourceDownload = download.download_kind === "resource" && download.resource_id;
                      const productId = isResourceDownload ? download.resource_id : readBookId;
                      const productKind = isResourceDownload ? "resource" : "book";
                      const productHref = productId ? `/${isResourceDownload ? "outils" : "livres"}/${productId}#documents-numeriques` : "";
                      const onlineDocument = productId ? onlineViewDocuments.get(`${productKind}:${productId}`) : undefined;
                      const onlineActionKey = onlineDocument && productId ? `${productKind}:${productId}:${onlineDocument.id}` : "";

                      return (
                      <div key={download.id} className="account-download-row">
                        {productHref ? <Link className="account-download-title account-product-link" href={productHref}>
                          {isResourceDownload ? download.resource_title || t("Ressource", "Resource") : download.book_title || t("Livre", "Book")}
                        </Link> : <span className="account-download-title">
                          {isResourceDownload ? download.resource_title || t("Ressource", "Resource") : download.book_title || t("Livre", "Book")}
                        </span>}
                        <div className="actions-row account-download-actions">
                            {onlineDocument && productId ? (
                              <button
                                className="cta-button compact-submit"
                                type="button"
                                disabled={documentActionKey === onlineActionKey}
                                onClick={() => void openOnlineDocument(productKind, productId, onlineDocument)}
                              >
                                {documentActionKey === onlineActionKey ? t("Ouverture...", "Opening…") : t("Lire en ligne", "Read online")}
                              </button>
                            ) : productHref ? (
                              <Link className="cta-button compact-submit" href={productHref}>{t("Télécharger à nouveau", "Download again")}</Link>
                            ) : null}
                        </div>
                        <span className="account-download-meta tiny">
                          {t("Date d'achat :", "Purchase date")} {download.paid_at || download.created_at ? new Date(download.paid_at || download.created_at || "").toLocaleDateString(t("fr-FR", "en-GB")) : "—"}
                          {` · Téléchargements au total : ${download.download_count || 0}`}
                        </span>
                      </div>
                      );
                    })
                  )}
                  {documentActionMessage ? <p className="tiny">{documentActionMessage}</p> : null}
                </div>
              ) : null}

              {activeTab === "playCodes" ? <AccountPlayTestingCodes /> : null}

              {activeTab === "purchases" ? (
                <div className="account-card">
                  <div className="account-card-stat">
                    <span>{t("Achats enregistrés :", "Purchases")} <strong>{downloads.length}</strong></span>
                  </div>
                  {downloads.length === 0 ? <p className="muted">{t("Aucun achat enregistré.", "No purchases yet.")} <Link href="/catalogue">{t("Découvrir le catalogue →", "Browse the catalogue →")}</Link></p> : downloads.map((purchase) => {
                    const isResource = purchase.download_kind === "resource" && purchase.resource_id;
                    const bookId = bookIdFromDownload(purchase);
                    const downloadable = hasDeliveryAccess(purchase);
                    const productId = isResource ? purchase.resource_id : bookId;
                    const productKind = isResource ? "resource" : "book";
                    const productHref = productId ? `/${isResource ? "outils" : "livres"}/${productId}#documents-numeriques` : "";
                    const onlineDocument = productId ? onlineViewDocuments.get(`${productKind}:${productId}`) : undefined;
                    const onlineActionKey = onlineDocument && productId ? `${productKind}:${productId}:${onlineDocument.id}` : "";
                    return <div key={`purchase-${purchase.id}`} className="account-purchase-row">
                      {productHref ? <Link className="account-purchase-title account-product-link" href={productHref}>{isResource ? purchase.resource_title || t("Ressource", "Resource") : purchase.book_title || t("Livre", "Book")}</Link> : <strong className="account-purchase-title">{isResource ? purchase.resource_title || t("Ressource", "Resource") : purchase.book_title || t("Livre", "Book")}</strong>}
                      <span className="account-purchase-date">{t("Acheté le", "Purchased on")} {new Date(purchase.paid_at || purchase.created_at || Date.now()).toLocaleString(t("fr-FR", "en-GB"))}</span>
                      <span className="account-purchase-status">{purchase.refunded_at || purchase.payment_status === "refunded" ? t("Remboursé", "Refunded") : purchase.payment_status === "refund_pending" ? t("Remboursement en cours", "Refund pending") : !downloadable ? t("Non confirmé", "Unconfirmed") : Number(purchase.amount_paid || 0) > 0 ? t("Payé", "Paid") : t("Gratuit", "Free")}</span>
                      <strong className="account-purchase-amount">{Number(purchase.amount_paid || 0).toFixed(2)} {purchase.currency || "EUR"}</strong>
                      <div className="account-purchase-actions">
                        {downloadable && onlineDocument && productId ? (
                          <button
                            className="pill-button"
                            type="button"
                            disabled={documentActionKey === onlineActionKey}
                            onClick={() => void openOnlineDocument(productKind, productId, onlineDocument)}
                          >
                            {documentActionKey === onlineActionKey ? t("Ouverture...", "Opening…") : t("Lire en ligne", "Read online")}
                          </button>
                        ) : downloadable && productHref ? <Link className="pill-button" href={productHref}>{t("Télécharger à nouveau", "Download again")}</Link> : null}
                        <button className="pill-button" type="button" onClick={() => void downloadInvoice(purchase.id, purchase.invoice_number)}>{t("Facture PDF", "PDF invoice")}</button>
                      </div>
                    </div>;
                  })}
                  {documentActionMessage ? <p className="tiny">{documentActionMessage}</p> : null}
                </div>
              ) : null}

              {activeTab === "donations" ? (
                <div className="account-card">
                  <div className="account-card-stat">
                    <span>{t("Dons enregistrés :", "Donations")} <strong>{donations.length}</strong></span>
                  </div>
                  <div className="account-donation-table">
                    <div className="account-donation-row account-donation-header" aria-hidden="true">
                      <span>{t("Date", "Date")}</span>
                      <span>{t("Motif du don", "Reason")}</span>
                      <span>{t("Montant", "Amount")}</span>
                      <span>{t("Statut du paiement", "Payment status")}</span>
                      <span>{t("Facture", "Invoice")}</span>
                    </div>
                    {donations.length === 0 ? (
                      <div className="account-donation-empty">{t("Aucune donation enregistrée.", "No donations yet.")}</div>
                    ) : donations.map((donation) => (
                      <div key={donation.id} className="account-donation-row">
                        <span data-label={t("Date", "Date")}>
                          {new Date(donation.paid_at || donation.created_at || Date.now()).toLocaleString(t("fr-FR", "en-GB"))}
                        </span>
                        <span className="account-donation-note" data-label={t("Motif du don", "Reason")}>{donation.note || t("Soutien libre", "Voluntary support")}</span>
                        <strong data-label={t("Montant", "Amount")}>
                          {Number(donation.amount || 0).toFixed(2)} {donation.currency || "EUR"}
                        </strong>
                        <span data-label={t("Statut du paiement", "Payment status")}>{donationStatusLabel(donation.payment_status)}</span>
                        <span data-label={t("Facture", "Invoice")}>
                          <button className="pill-button account-donation-invoice" type="button" onClick={() => void downloadDonationInvoice(donation.id)}>
                            {t("Facture PDF", "PDF invoice")} </button>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
