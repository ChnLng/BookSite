"use client";
import { useState } from "react";

type Entry = {slug: string | null; title_fr: string | null; title_zh?: string | null; visible: boolean | null};
export function useProductFilter<T extends Entry>(entries: T[]) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const normalize = (s:string) => s.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
  const matches = entries.filter(row =>
    (status==="all" || (status==="visible")===!!row.visible) &&
    normalize([row.slug,row.title_fr,row.title_zh].join(" ")).includes(normalize(query.trim())));
  const controls = <div className="manage-filters">
    <input type="search" className="input" value={query} onChange={e=>setQuery(e.target.value)} aria-label="搜索商品" placeholder="中文、法语标题或网址代号"/>
    <select className="input" aria-label="上架状态" value={status} onChange={e=>setStatus(e.target.value)}>
      <option value="all">全部商品</option><option value="visible">已上架</option><option value="hidden">已隐藏</option>
    </select>
    <span role="status">{matches.length} / {entries.length} 件</span>
    {(query || status!=="all") && <button className="pill-button" onClick={()=>{setStatus("all");setQuery("");}}>清除</button>}
  </div>;
  return { matches, controls };
}
