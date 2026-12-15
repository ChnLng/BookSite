"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, File, Minus, Plus, X } from "lucide-react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { useT } from "@/components/store-language";
import { useAuth } from "@/components/auth-provider";
import type { ProductKind } from "@/lib/product-documents";
import "./reading-dialog.css";

export type ReadingSource = {
  title: string;
  productId: string;
  kind: ProductKind;
  documentId?: string;
  sample?: boolean;
};

function PdfPage({ pdf, page, label }: { pdf: PDFDocumentProxy; page: number; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const t = useT();
  useEffect(() => {
    let cancelled = false;
    let task: { cancel: () => void } | undefined;
    void (async () => {
      const sheet = await pdf.getPage(page);
      const canvas = ref.current;
      if (cancelled || !canvas) return;
      const base = sheet.getViewport({ scale: 1 });
      const longest = Math.min(2560, Math.max(1450, window.innerHeight * window.devicePixelRatio * 1.4));
      const viewport = sheet.getViewport({ scale: longest / Math.max(base.width, base.height) });
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const render = sheet.render({ canvas, viewport });
      task = render;
      await render.promise;
    })().catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; task?.cancel(); };
  }, [page, pdf]);
  if (failed) return <p role="alert">{t("Page illisible.", "Unable to display this page.")}</p>;
  return <canvas ref={ref} role="img" aria-label={label} />;
}

export function ReadingDialog({ source, onClose }: { source: ReadingSource; onClose: () => void }) {
  const t = useT();
  const { session } = useAuth();
  const token = session?.access_token;
  const { productId, kind, documentId, title, sample } = source;
  const ref = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const swipe = useRef<{x:number; y:number} | null>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy>();
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [spread, setSpread] = useState(false);
  const total = sample ? 4 : pdf?.numPages || 0;
  const first = spread ? (sample ? page - (page - 1) % 2 : page === 1 ? 1 : page - page % 2) : page;
  const last = spread && (sample || first !== 1) && first < total ? first + 1 : first;
  const prev = () => setPage(Math.max(1, first - 1));
  const next = () => setPage(Math.min(total, last + 1));

  useEffect(() => {
    const node = ref.current!;
    const media = window.matchMedia("(min-width: 760px) and (min-aspect-ratio: 11/10)");
    const resize = () => setSpread(media.matches);
    resize();
    media.addEventListener("change", resize);
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    node.showModal();
    return () => {
      node.close();
      root.style.overflow = overflow;
      media.removeEventListener("change", resize);
    };
  }, []);

  useEffect(() => {
    if (sample || !token) return;
    const controller = new AbortController();
    const signal = controller.signal;
    let task: {destroy: () => Promise<void>} | undefined;
    setError(false);
    setPdf(undefined);
    void (async () => {
      // Avoid issuing a grant if the dialog was immediately unmounted.
      await Promise.resolve();
      if (signal.aborted) return;
      const headers = { Authorization: "Bearer " + token };
      let endpoint = "/api/books/" + encodeURIComponent(productId) + "/pdf";
      if (documentId) {
        const grant = await fetch("/api/products/" + kind + "/" + encodeURIComponent(productId) + "/documents/" + encodeURIComponent(documentId) + "/grant", {
          method: "POST", headers: { ...headers, "Content-Type": "application/json" },
          body: JSON.stringify({mode:"view"}), signal,
        });
        if (!grant.ok) throw new Error();
        const result = await grant.json();
        if (!result.ok || !result.url?.startsWith("/api/products/")) throw new Error();
        endpoint = result.url;
      } else if (kind !== "book") throw new Error();
      const [response, pdfjs] = await Promise.all([
        fetch(endpoint, { signal, cache: "no-store", headers: documentId ? undefined : headers }),
        import("pdfjs-dist"),
      ]);
      if (!response.ok) throw new Error();
      const data = await response.arrayBuffer();
      if (signal.aborted) return;
      pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
      const load = pdfjs.getDocument({data});
      task = load;
      const document = await load.promise;
      if (!signal.aborted) setPdf(document);
    })().catch(() => { if (!signal.aborted) setError(true); });
    return () => { controller.abort(); void task?.destroy().catch(() => {}); };
  }, [token, sample, kind, productId, documentId, retry]);

  useEffect(() => {
    const node = stage.current;
    if (node) node.scrollTo((node.scrollWidth - node.clientWidth) / 2, 0);
  }, [first, spread, zoom]);

  return <dialog ref={ref} className="visd-reader" aria-labelledby="reader-name"
    onCancel={e => { e.preventDefault(); onClose(); }}
    onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    onKeyDown={e => {
      if (!total || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        if (e.key === "ArrowRight") next(); else prev();
      }
    }}>
    <div className="reading-frame">
      <header>
        <div><small>{sample ? t("Extrait", "Sample") : "PDF"}</small><strong id="reader-name">{title}</strong></div>
        <button type="button" onClick={onClose} aria-label={t("Fermer la lecture", "Close reader")}><X /></button>
      </header>
      <div className="reading-stage" ref={stage}
        onTouchStart={e => { const touch = e.touches[0]; swipe.current = zoom === 1 && e.touches.length === 1 ? {x:touch.clientX,y:touch.clientY} : null; }}
        onTouchEnd={e => {
          if (!swipe.current || !total) return;
          const dx = e.changedTouches[0].clientX - swipe.current.x;
          const dy = e.changedTouches[0].clientY - swipe.current.y;
          swipe.current = null;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy)*1.5)) { if (dx<0) next(); else prev(); }
        }}>
        {total ? <div className="reading-sheets" style={{width:zoom*100+"%",height:zoom*100+"%"}}>
          {(first === last ? [first] : [first,last]).map(n =>
            <div className="reading-leaf" key={n}>
              {sample ? <img src={"/home/assets/"+productId+"-page-"+(n+1)+".webp"} alt={"Page "+n} draggable={false}/> :
                pdf && <PdfPage pdf={pdf} page={n} label={"Page "+n}/>}
            </div>)}
        </div> : <div className="reading-message" role="status">
          {!token ? t("Reconnectez-vous pour lire.", "Sign in again to read.") :
            error ? <><p>{t("Impossible de charger ce PDF.", "Couldn’t open this PDF.")}</p><button onClick={()=>setRetry(r=>r+1)}>{t("Réessayer","Retry")}</button></> :
            t("Ouverture du PDF…", "Opening PDF…")}
        </div>}
      </div>
      <footer>
        <button type="button" disabled={first<=1} onClick={prev} aria-label={t("Page précédente","Previous page")}><ChevronLeft /></button>
        <output aria-live="polite">{total ? (first===last ? first : first+"–"+last)+" / "+total : "…"}</output>
        <button type="button" disabled={last>=total} onClick={next} aria-label={t("Page suivante","Next page")}><ChevronRight /></button>
        <i />
        <button type="button" disabled={zoom<=1} onClick={()=>setZoom(zoom-.5)} aria-label={t("Réduire","Zoom out")}><Minus /></button>
        <button type="button" className="zoom-reset" onClick={()=>setZoom(1)} aria-label={t("Ajuster à la fenêtre","Fit to window")}>{zoom*100}%</button>
        <button type="button" disabled={zoom>=3} onClick={()=>setZoom(zoom+.5)} aria-label={t("Agrandir","Zoom in")}><Plus /></button>
        <button type="button" onClick={()=>{setSpread(!spread); setZoom(1); setPage(first);}} aria-label={spread?t("Une page","Single page"):t("Deux pages","Two pages")}>{spread?<File/>:<BookOpen/>}</button>
      </footer>
    </div>
  </dialog>;
}
