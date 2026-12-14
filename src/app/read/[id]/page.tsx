"use client";

import { useT } from "@/components/store-language";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { TopNav } from "@/components/top-nav";
import { useAuth } from "@/components/auth-provider";
import { resolveDisplayBookById, type DisplayBook } from "@/lib/books-service";

type ReaderState = "loading" | "ready" | "paywall" | "login" | "missing";

function PdfCanvasPage({ document, pageNumber, side }: { document: PDFDocumentProxy; pageNumber: number; side: "left" | "right" }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<unknown> } | null = null;

    const renderPage = async () => {
      const page = await document.getPage(pageNumber);
      if (cancelled || !canvasRef.current) return;
      const viewport = page.getViewport({ scale: 1.35 });
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      if (!context) return;

      canvas.width = Math.floor(viewport.width * pixelRatio);
      canvas.height = Math.floor(viewport.height * pixelRatio);
      canvas.style.aspectRatio = `${viewport.width} / ${viewport.height}`;
      renderTask = page.render({
        canvas,
        canvasContext: context,
        viewport,
        transform: pixelRatio === 1 ? undefined : [pixelRatio, 0, 0, pixelRatio, 0, 0],
      });
      await renderTask.promise;
    };

    void renderPage();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [document, pageNumber]);

  return (
    <div className={`reader-page reader-page-${side} reader-pdf-page`} aria-label={`Page ${pageNumber}`}>
      <canvas ref={canvasRef} />
      <span className="reader-page-number">{pageNumber}</span>
    </div>
  );
}

export default function ReadBookPage() {
  const t = useT();
  const params = useParams<{ id: string }>();
  const bookId = params.id;
  const { user, session, loading } = useAuth();
  const [book, setBook] = useState<DisplayBook | null>(null);
  const [bookLoading, setBookLoading] = useState(true);
  const [readerState, setReaderState] = useState<ReaderState>("loading");
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState("");
  const [pdfDocument, setPdfDocument] = useState<PDFDocumentProxy | null>(null);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [documentId, setDocumentId] = useState("");
  const touchStartX = useRef<number | null>(null);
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

  useEffect(() => {
    if (readerState !== "ready" || !session?.access_token || !book) {
      return;
    }

    let objectUrl: string | null = null;
    let cancelled = false;

    const loadPdf = async () => {
      setPdfError("");

      try {
        let pdfEndpoint = `/api/books/${bookId}/pdf`;
        if (documentId) {
          const grantResponse = await fetch(
            `/api/products/book/${encodeURIComponent(bookId)}/documents/${encodeURIComponent(documentId)}/grant`,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${session.access_token}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ mode: "view" }),
            },
          );
          const grant = await grantResponse.json().catch(() => null) as { ok?: boolean; url?: string; message?: string } | null;
          if (!grantResponse.ok || !grant?.ok || !grant.url) {
            throw new Error(grant?.message || t("Impossible d'ouvrir ce document.", "Couldn’t open the file."));
          }
          pdfEndpoint = grant.url;
        }

        const response = await fetch(pdfEndpoint, {
          headers: documentId ? undefined : { Authorization: `Bearer ${session.access_token}` },
          cache: "no-store",
        });

        if (!response.ok) {
          const payload = (await response.json().catch(() => null)) as { message?: string } | null;
          throw new Error(payload?.message || t("Impossible de charger le livre.", "Couldn’t load the book."));
        }

        const blob = await response.blob();

        if (cancelled) {
          return;
        }

        objectUrl = URL.createObjectURL(blob);
        setPdfUrl(objectUrl);
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        const nextDocument = await pdfjs.getDocument({ data: await blob.arrayBuffer() }).promise;
        if (!cancelled) {
          setPdfDocument(nextDocument);
          setSpreadIndex(0);
        }
      } catch (error) {
        if (!cancelled) {
          const message = error instanceof Error ? error.message : t("Impossible de charger le livre.", "Couldn’t load the book.");
          setPdfError(message);
        }
      }
    };

    void loadPdf();

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
      setPdfDocument(null);
    };
  }, [book, bookId, documentId, readerState, session?.access_token]);

  const spreadCount = pdfDocument ? 1 + Math.ceil(Math.max(0, pdfDocument.numPages - 1) / 2) : 0;
  const leftPdfPage = spreadIndex > 0 ? spreadIndex * 2 : null;
  const rightPdfPage = spreadIndex === 0 ? 1 : spreadIndex * 2 + 1;
  const previousSpread = () => setSpreadIndex((current) => Math.max(0, current - 1));
  const nextSpread = () => setSpreadIndex((current) => Math.min(spreadCount - 1, current + 1));

  useEffect(() => {
    if (!pdfDocument) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable='true']")) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopPropagation();
        previousSpread();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        event.stopPropagation();
        nextSpread();
      }
    };
    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [pdfDocument, spreadCount]);

  const handleCheckout = async () => {
    if (!book) {
      return;
    }

    setPaying(true);
    window.location.href = `/livres/${book.id}?buy=1`;
    setPaying(false);
  };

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
            {pdfError ? <p className="tiny">{pdfError}</p> : null}
          </div>
        ) : null}

        {readerState === "ready" ? (
          <div className="reader-stage">
            {pdfError ? <p className="tiny">{pdfError}</p> : null}
            {!pdfUrl && !pdfError ? <p className="muted">{t("Chargement du livre…", "Loading book…")}</p> : null}
            {pdfUrl && !pdfDocument && !pdfError ? <p className="muted">{t("Préparation des pages…", "Preparing pages…")}</p> : null}
            {pdfDocument ? (
              <div className="reader-book-viewer">
                <div className="reader-hover-title" aria-hidden="true">
                  <strong>{book.titleFr}</strong>
                  {book.titleZh ? <span lang="zh-Hans">{book.titleZh}</span> : null}
                </div>
                <div className="reader-title-reveal-zone" aria-hidden="true" />
                <div
                  className="reader-spread"
                  aria-live="polite"
                  onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
                  onTouchEnd={(event) => {
                    if (touchStartX.current === null) return;
                    const distance = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
                    touchStartX.current = null;
                    if (Math.abs(distance) < 45) return;
                    if (distance > 0) {
                      previousSpread();
                    } else {
                      nextSpread();
                    }
                  }}
                >
                  <div className="reader-spread-progress">
                    {spreadIndex === 0
                      ? `1 / ${pdfDocument.numPages}`
                      : `${leftPdfPage}–${Math.min(rightPdfPage, pdfDocument.numPages)} / ${pdfDocument.numPages}`}
                  </div>
                  {spreadIndex === 0 ? (
                    <div className="reader-page reader-page-left reader-cover-page">
                      <Image src={book.coverImage} alt={`Couverture de ${book.titleFr}`} fill sizes="45vw" />
                      <span className="reader-page-number">{t("Couverture", "Cover")}</span>
                    </div>
                  ) : leftPdfPage && leftPdfPage <= pdfDocument.numPages ? (
                    <PdfCanvasPage key={`left-${leftPdfPage}`} document={pdfDocument} pageNumber={leftPdfPage} side="left" />
                  ) : (
                    <div className="reader-page-slot reader-page-slot-empty" aria-hidden="true" />
                  )}

                  {rightPdfPage <= pdfDocument.numPages ? (
                    <PdfCanvasPage key={`right-${rightPdfPage}`} document={pdfDocument} pageNumber={rightPdfPage} side="right" />
                  ) : (
                    <div className="reader-page-slot reader-page-slot-empty" aria-hidden="true" />
                  )}
                </div>
                <button
                  className="reader-page-turn reader-page-turn-previous"
                  type="button"
                  aria-label={t("Page précédente", "Previous page")}
                  title={t("Précédent", "Previous")}
                  disabled={spreadIndex === 0}
                  onPointerDown={(event) => {
                    event.preventDefault();
                    previousSpread();
                  }}
                  onClick={(event) => {
                    if (event.detail === 0) previousSpread();
                  }}
                >
                  <ChevronLeft size={25} />
                </button>
                <button
                  className="reader-page-turn reader-page-turn-next"
                  type="button"
                  aria-label={t("Page suivante", "Next page")}
                  title={t("Suivant", "Next")}
                  disabled={spreadIndex >= spreadCount - 1}
                  onPointerDown={(event) => {
                    event.preventDefault();
                    nextSpread();
                  }}
                  onClick={(event) => {
                    if (event.detail === 0) nextSpread();
                  }}
                >
                  <ChevronRight size={25} />
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </section>
    </main>
  );
}
