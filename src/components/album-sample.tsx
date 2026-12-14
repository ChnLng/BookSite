"use client";

import { useT } from "@/components/store-language";
import { useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";

export function AlbumSample({ slug }: { slug: string }) {
  const t = useT();
  const [page, setPage] = useState(0);
  if (!["jiti", "lumi", "fulbert", "taogao"].includes(slug)) return null;
  return <section className="sample" aria-label={t("Extrait du livre", "Read a sample")}>
    <div className="sample-pages">
      {[page+2,page+3].map(n => <img key={n} src={`/home/assets/${slug}-page-${n}.webp`} alt={t(`Extrait, page ${n}`, `Sample, page ${n}`)} loading="lazy" />)}
    </div>
    <div className="sample-controls">
      <BookOpen size={17}/> <span aria-live="polite">{t("Extrait ·", "Sample ·")} {page/2+1} / 2</span>
      <button type="button" disabled={!page} aria-label={t("Pages précédentes", "Previous pages")} onClick={()=>setPage(0)}><ChevronLeft size={17}/></button>
      <button type="button" disabled={!!page} aria-label={t("Pages suivantes", "Next pages")} onClick={()=>setPage(2)}><ChevronRight size={17}/></button>
    </div>
  </section>;
}
