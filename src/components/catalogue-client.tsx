"use client";

import { toolGuides, bookGuides } from "@/lib/english-catalogue";
import { useT } from "@/components/store-language";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search, Ticket, X, ArrowUpRight } from "lucide-react";
import { euros } from "@/lib/euros";
import { PartnerAdSlot } from "@/components/partner-ad-slot";
import { TopNav } from "@/components/top-nav";
import { infoLinks as frInfoLinks, englishInfoLinks } from "@/lib/legal-info";
import type { DisplayBook } from "@/lib/books-service";
import { loadDisplayResources } from "@/lib/resources-service";
import { getPriceSyncedPlayApp, getPublicPlayStoreApp, getPublicPlayStoreUrl } from "@/lib/play-testing";
import { getPreviewAndroidApp } from "@/lib/public-android-resources";

export type CatalogueProduct = {
  id: string;
  kind: "book" | "resource";
  titleFr: string;
  titleZh: string;
  image: string;
  priceEur: number;
  href: string;
  externalUrl: string;
};

type CatalogueClientProps = {
  initialBooks: DisplayBook[];
  initialResources?: CatalogueProduct[];
  initialSearchTerm?: string;
  initialOtherOnly?: boolean;
};

function matchesCatalogueSearch(product: CatalogueProduct, keyword: string) {
  const normalize = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const category = product.kind === "book" ? "album illustré picture book ebook" : "";
  const guide = product.kind === "book" ? bookGuides[product.id]?.story : toolGuides[product.id];
  const searchText = [product.titleFr, product.titleZh, category, guide].join(" ").toLowerCase();
  return normalize(searchText).includes(normalize(keyword));
}

const emptyCatalogueResources: CatalogueProduct[] = [];

export function CatalogueClient({ initialBooks, initialResources = emptyCatalogueResources, initialSearchTerm = "", initialOtherOnly = false }: CatalogueClientProps) {
  const t = useT();
  const infoLinks = t("fr", "en") === "fr" ? frInfoLinks : englishInfoLinks;
  const [activeInfoId, setActiveInfoId] = useState<string | null>(null);
  const [sort, setSort] = useState("title");
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [otherOnly, setOtherOnly] = useState(initialOtherOnly);
  const [searchUrlReady, setSearchUrlReady] = useState(false);
  const [resources, setResources] = useState<CatalogueProduct[]>(initialResources);
  const activeInfo = infoLinks.find((item) => item.id === activeInfoId);

  useEffect(() => {
    const syncSearchFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      setSearchTerm(params.get("q") || "");
      setOtherOnly(params.get("view") === "autres");
    };
    syncSearchFromUrl();
    setSearchUrlReady(true);
    window.addEventListener("popstate", syncSearchFromUrl);
    return () => window.removeEventListener("popstate", syncSearchFromUrl);
  }, []);

  useEffect(() => {
    if (!searchUrlReady) return;
    const url = new URL(window.location.href);
    const query = searchTerm.trim();
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (otherOnly) url.searchParams.set("view", "autres");
    else url.searchParams.delete("view");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }, [searchTerm, otherOnly, searchUrlReady]);

  useEffect(() => {
    let cancelled = false;
    void loadDisplayResources().then((items) => {
      if (cancelled) return;
      const initialById = new Map(initialResources.map((item) => [item.id, item]));
      const loaded = items.filter((item) => item.visible).map((item) => {
        const id = item.slug || item.id;
        const storePrice = getPriceSyncedPlayApp(id) ? initialById.get(id)?.priceEur : undefined;
        return {
          id,
          kind: "resource" as const,
          titleFr: item.titleFr,
          titleZh: "",
          image: item.coverImageUrl || item.qrImageUrl,
          priceEur: storePrice ?? item.priceEur,
          href: `/outils/${id}`,
          externalUrl: item.externalUrl,
        };
      });
      setResources([...loaded, ...initialResources.filter((item) => !loaded.some((entry) => entry.id === item.id))]);
    });
    return () => { cancelled = true; };
  }, [initialResources]);

  useEffect(() => {
    setSearchTerm(initialSearchTerm);
    setOtherOnly(initialOtherOnly);
  }, [initialSearchTerm, initialOtherOnly]);

  const products = useMemo<CatalogueProduct[]>(() => [
    ...initialBooks.map((book) => ({ id: book.id, kind: "book" as const, titleFr: book.titleFr, titleZh: book.titleZh, image: book.coverImage, priceEur: book.priceEur, href: `/livres/${book.id}`, externalUrl: book.amazonEbookUrl })),
    ...resources,
  ].sort((left, right) => left.titleFr.localeCompare(right.titleFr, "fr", { sensitivity: "base" })), [initialBooks, resources]);

  const filteredBooks = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    return products.filter((book) => {
      if (otherOnly) return !matchesCatalogueSearch(book, "android") && !matchesCatalogueSearch(book, "album");
      return !keyword || matchesCatalogueSearch(book, keyword);
    });
  }, [products, searchTerm, otherOnly]);

  const results = [...filteredBooks];
  if (sort === "low") results.sort((a,b) => a.priceEur - b.priceEur);
  if (sort === "high") results.sort((a,b) => b.priceEur - a.priceEur);
  const filter = otherOnly ? "autres" : searchTerm.trim().toLowerCase();
  const heading = filter === "album" ? t("Albums illustrés", "Picture books") : filter === "android" ? t("Applications Android", "Android apps") : otherOnly ? t("Autres outils ludiques", "Other learning tools") : t("Catalogue", "Catalogue");
  const reset = () => {setSearchTerm("");setOtherOnly(false);};

  return (
    <main className="page-shell shop-catalogue">
      <TopNav
        className="topbar-luxury"
        subtitle="Bibliothèque visuelle bilingue"
        title="Visd AR"
        showAdmin
        showLogout
        hideCatalogueLink
      />

      <div className="shop-heading">
        <h1>{heading}</h1>
        <div className="shop-sort">
          <span role="status">{results.length} {results.length === 1 ? t("résultat", "result") : t("résultats", "results")}</span>
          <select value={sort} aria-label={t("Trier par", "Sort by")} onChange={event => setSort(event.target.value)}>
            <option value="title">{t("Titre A – Z", "Title A – Z")}</option><option value="low">{t("Prix croissant", "Lowest price first")}</option><option value="high">{t("Prix décroissant", "Highest price first")}</option>
          </select>
        </div>
      </div>
      <section className="catalog-grid" id="catalogue-scene">
        <aside className="catalogue-sidebar">
          <div className="panel glass catalogue-search-panel">
            <div className="section-block">
              <label className="section-heading" htmlFor="catalog-search">
                <span className="section-heading-icon" aria-hidden="true">
                  <Search size={17} />
                </span>
                <span className="section-heading-text">{t("Rechercher par titre", "Search by title")}</span>
              </label>
              <input
                id="catalog-search"
                className="input"
                type="search" placeholder={t("Français ou chinois", "Title or English keyword")}
                value={searchTerm}
                onChange={(event) => { setOtherOnly(false); setSearchTerm(event.target.value); }}
              />
            </div>
          </div>
          <nav className="catalogue-filter-links" aria-label={t("Parcourir le catalogue", "Browse the catalogue")}>
            <Link className="panel glass catalogue-filter-link" aria-current={!filter ? "page" : undefined} href="/catalogue" onClick={reset}>{t("Tout le catalogue", "Full catalogue")} <span>→</span></Link>
            <Link className="panel glass catalogue-filter-link" aria-current={filter === "android" ? "page" : undefined} href="/catalogue?q=android" onClick={() => { setOtherOnly(false); setSearchTerm("android"); }}>
              <span>{t("Applications Android", "Android apps")}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="panel glass catalogue-filter-link" aria-current={filter === "album" ? "page" : undefined} href="/catalogue?q=album" onClick={() => { setOtherOnly(false); setSearchTerm("album"); }}>
              <span>{t("Albums illustrés", "Picture books")}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="panel glass catalogue-filter-link" aria-current={otherOnly ? "page" : undefined} href="/catalogue?view=autres" onClick={() => { setSearchTerm(""); setOtherOnly(true); }}>
              <span>{t("Autres outils ludiques", "Other learning tools")}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </nav>
          <PartnerAdSlot />
        </aside>

        <section className="panel glass">
          <div className="shop-grid">
            {results.map((book,index) => {
              const app = book.kind === "resource" && (getPublicPlayStoreApp(book.id) || getPreviewAndroidApp(book.id));
              const placeholder = /visdar-app-icon|\/logo\.png/.test(book.image);
              return <article className="edition" key={book.href}>
                <Link href={book.href} className="edition-art" data-kind={book.kind} aria-label={book.titleFr}>
                  {placeholder ? <div className="edition-type"><small>Visd AR</small><span>{book.titleFr.replace(/\(Android\)/i, "")}</span></div> :
                    <Image src={book.image} alt={book.titleFr} width={320} height={420} sizes="(max-width: 700px) 44vw, 22vw" priority={index<4} />}
                </Link>
                <div className="edition-body">
                  <div className="shop-kicker">{book.kind === "book" ? t("Livre numérique", "Ebook") : app ? t("Android", "Android · France") : t("Outil ludique", "Learning tool")}</div>
                  <h2><Link href={book.href}>{book.titleFr.replace(/\s*\(Android\)$/, "")}</Link></h2>
                  {book.titleZh && <p lang="zh-Hans">{book.titleZh}</p>}
                </div>
                <div className="edition-foot">
                  <strong>{book.priceEur > 0 ? euros(book.priceEur, t("fr", "en")) : app ? t("Voir l’offre", "View offer") : t("Gratuit", "Free")}</strong>
                  {book.kind === "book" && book.externalUrl && <a href={book.externalUrl} target="_blank" rel="noopener noreferrer">Kindle ↗</a>}
                  {app ? <a href={getPublicPlayStoreUrl(book.id) || getPreviewAndroidApp(book.id)?.externalUrl || book.href} target="_blank" rel="noopener noreferrer">Google Play <ArrowUpRight size={14}/></a> :
                    <Link href={book.href+"?buy=1"}>{book.priceEur > 0 ? t("Acheter", "Buy") : t("Obtenir", "Get")} <span>→</span></Link>}
                </div>
              </article>;
            })}
          </div>
          {!results.length && <div className="shop-empty"><h2>{t("Aucun résultat", "No results")}</h2><p>{t("Essayez un autre titre en français ou en chinois.", "Try a French or Chinese title, or an English keyword.")}</p>
            <button type="button" className="pill-button" onClick={reset}>{t("Tout le catalogue", "Full catalogue")}</button></div>}
        </section>
      </section>

      <footer className="panel glass footer-rules" id="footer-rules">
        <div className="footer-inline">
          <div className="badge">
            <Ticket size={16} />
            {t("Informations", "Information")} </div>
          <div className="footer-links">
            {infoLinks.map((item) => (
              <button
                className="footer-link-button"
                key={item.id}
                type="button"
                onClick={() => setActiveInfoId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {activeInfo ? (
        <div className="overlay-backdrop" role="presentation" onClick={() => setActiveInfoId(null)}>
          <div
            className={`overlay-card overlay-card-small glass${activeInfo.id === "guide-lecture" ? " guide-overlay-card" : ""}`}
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="overlay-close" type="button" onClick={() => setActiveInfoId(null)}>
              <X size={18} />
            </button>
            <div className="badge">{activeInfo.id === "guide-lecture" ? t("Guide de lecture", "Reading guide") : "Information"}</div>
            <h3 style={{ margin: "14px 0 10px" }}>{activeInfo.title}</h3>
            <p className="muted">{activeInfo.body}</p>
            {activeInfo.href ? (
              <Link className="cta-button guide-overlay-cta" href={activeInfo.href} onClick={() => setActiveInfoId(null)}>
                {activeInfo.ctaLabel || t("En savoir plus", "Learn more")}
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </main>
  );
}
