"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { useT } from "@/components/store-language";
import { ReadingDialog } from "./reading-dialog";

export function AlbumSample({ slug, title }: { slug: string; title: string }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  if (!["jiti", "lumi", "fulbert", "taogao"].includes(slug)) return null;
  return <>
    <button className="open-sample" type="button" aria-haspopup="dialog" onClick={()=>setOpen(true)}>
      <BookOpen size={18}/>{t("Feuilleter un extrait", "Read a sample")}
    </button>
    {open && <ReadingDialog source={{kind:"book",productId:slug,title,sample:true}} onClose={()=>setOpen(false)} />}
  </>;
}
