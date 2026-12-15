"use client";

import { useT } from "@/components/store-language";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ReadingDialog } from "@/components/reading-dialog";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { TopNav } from "@/components/top-nav";
import { useAuth } from "@/components/auth-provider";
import { resolveDisplayBookById, type DisplayBook } from "@/lib/books-service";

type ReaderState = "loading" | "ready" | "paywall" | "login" | "missing";

export default function ReadBookPage() {
  const t = useT();
  const params = useParams<{ id: string }>();
  const bookId = params.id;
  const { user, session, loading } = useAuth();
  const [book, setBook] = useState<DisplayBook | null>(null);
  const [bookLoading, setBookLoading] = useState(true);
  const [readerState, setReaderState] = useState<ReaderState>("loading");
  const router = useRouter();
  const [documentId, setDocumentId] = useState("");

  const [paying, setPaying] = useState(false);

  useEffect(() => {
    setDocumentId(new URLSearchParams(window.location.search).get("document")?.trim() || "");
  }, [bookId]);

  useEffect(() => {
    let cancelled = false;

    const loadBook = async () => {
      setBookLoading(true);
      const nextBook = await resolveDisplayBookById(bookId, true);

      if (!cancelled) {
        setBook(nextBook);
        setBookLoading(false);
      }
    };

    void loadBook();

    return () => {
      cancelled = true;
    };
  }, [bookId]);

  useEffect(() => {
    if (bookLoading) {
      setReaderState("loading");
      return;
    }

    if (!book) {
      setReaderState("missing");
      return;
    }

    if (loading) {
      return;
    }

    if (!user) {
      setReaderState("login");
      return;
    }

    const verifyAccess = async () => {
      if (!session?.access_token) return;
      try {
        const response = await fetch(`/api/books/${bookId}/access`, {
          headers: { Authorization: `Bearer ${session.access_token}` },
          cache: "no-store",
        });
        const result = (await response.json().catch(() => null)) as { hasAccess?: boolean } | null;
        setReaderState(response.ok && result?.hasAccess ? "ready" : "paywall");
      } catch {
        setReaderState("paywall");
      }
    };

    void verifyAccess();
  }, [book, bookId, bookLoading, loading, session?.access_token, user]);

  const handleCheckout = async () => {
    if (!book) {
      return;
    }

    setPaying(true);
    window.location.href = `/livres/${book.id}?buy=1`;
    setPaying(false);
  };

  if (bookLoading) return <p role="status">{t("Chargement…", "Loading…")}</p>;
  if (!book) {
    return (
      <main className="page-shell">
        <TopNav subtitle="Lecture en ligne" title={t("Lecture", "Reading")} showAdmin showLogout />
        <section className="panel glass reader-panel">
          <h1 className="section-title">{t("Livre introuvable", "Book not found")}</h1>
          <p className="section-caption">{t("Ce titre n'existe pas dans le catalogue.", "This title is not in the catalogue.")}</p>
          <Link className="cta-button" href="/catalogue">
            {t("Retour au catalogue", "Back to catalogue")} </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <TopNav subtitle="Lecture en ligne" title={book.titleFr} showAdmin showLogout />

      <section className="panel glass reader-panel">
        {readerState !== "ready" ? <div className="reader-header">
          <div className="reader-book-meta">
            <div className="reader-cover-wrap">
              <Image
                src={book.coverImage}
                alt={book.titleFr}
                width={120}
                height={160}
                className="reader-cover-image"
              />
            </div>
            <div>
              <h1 className="section-title" style={{ marginBottom: 4 }}>
                {book.titleFr}
              </h1>
              <p className="section-caption" style={{ marginBottom: 0 }}>
                {book.titleZh}
              </p>
            </div>
          </div>
        </div> : null}

        {readerState === "loading" ? <p className="muted">{t("Verification de l'acces…", "Checking access…")}</p> : null}

        {readerState === "login" ? (
          <div className="reader-gate">
            <p className="section-caption">
              {t("Connectez-vous pour lire ce livre en ligne. Si vous avez déjà acheté ce titre, votre accès sera restauré automatiquement.", "Sign in to read online. If you’ve already purchased this title, access will be restored automatically.")} </p>
            <div className="actions-row">
              <Link className="cta-button" href="/">
                {t("Retour a l'accueil pour se connecter", "Return home to sign in")} </Link>
              <Link className="cta-button secondary" href="/catalogue">
                {t("Voir le catalogue", "View catalogue")} </Link>
            </div>
          </div>
        ) : null}

        {readerState === "paywall" ? (
          <div className="reader-gate">
            <p className="section-caption">
              {t("Ce livre est réservé aux lecteurs qui l'ont acheté. Achetez-le pour débloquer la lecture en ligne et le téléchargement PDF.", "Buy this book to unlock online reading and the PDF download.")} </p>
            <div className="actions-row">
              <button className="cta-button" type="button" disabled={paying} onClick={() => void handleCheckout()}>
                {paying ? t("Redirection…", "Redirecting…") : `Acheter · ${book.priceEur.toFixed(2)} EUR`}
              </button>
              <Link className="cta-button secondary" href="/catalogue">
                {t("Retour au catalogue", "Back to catalogue")} </Link>
            </div>

          </div>
        ) : null}

        {readerState === "ready" && user && <ReadingDialog
          source={{kind:"book",productId:book.id,title:book.titleFr,documentId}}
          onClose={()=>router.replace("/livres/"+encodeURIComponent(book.id))} />}
      </section>
    </main>
  );
}
