"use client";

import { useT, LanguageSwitch } from "@/components/store-language";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { AuthModal } from "@/components/auth-modal";
import { useAuth } from "@/components/auth-provider";
import { SiteShareStrip } from "@/components/site-share-strip";
import { Share2 } from "lucide-react";

type TopNavProps = {
  subtitle?: string;
  title?: string;
  onLoginClick?: () => void;
  className?: string;
  showAdmin?: boolean;
  showLogout?: boolean;
  isHomePage?: boolean;
  hideCatalogueLink?: boolean;
  sharePanel?: React.ReactNode;
};

export function TopNav({
  onLoginClick,
  className,
  showAdmin = true,
  showLogout = true,
  isHomePage = false,
  hideCatalogueLink = false,
  sharePanel,
}: TopNavProps) {
  const t = useT();
  const { user, isAdmin, signOut } = useAuth();
  const [preferDesktopView, setPreferDesktopView] = useState(false);
  const [viewPreferenceReady, setViewPreferenceReady] = useState(false);
  const [globalAuthOpen, setGlobalAuthOpen] = useState(false);
  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    setPreferDesktopView(document.documentElement.dataset.preferredView === "desktop");
    setViewPreferenceReady(true);
  }, []);

  useEffect(() => {
    if (!viewPreferenceReady || typeof document === "undefined" || typeof window === "undefined") {
      return;
    }

    const root = document.documentElement;
    const updateDesktopPreviewScale = () => {
      if (preferDesktopView && window.innerWidth < 768) {
        root.style.setProperty("--desktop-preview-scale", String(Math.min(1, window.innerWidth / 1180)));
      } else {
        root.style.removeProperty("--desktop-preview-scale");
      }
    };

    if (preferDesktopView) {
      root.dataset.preferredView = "desktop";
      window.localStorage.setItem("visdar-preferred-view", "desktop");
      updateDesktopPreviewScale();
      window.addEventListener("resize", updateDesktopPreviewScale);
      window.dispatchEvent(new Event("visdar:view-mode-changed"));
      return () => window.removeEventListener("resize", updateDesktopPreviewScale);
    }

    delete root.dataset.preferredView;
    root.style.removeProperty("--desktop-preview-scale");
    window.localStorage.removeItem("visdar-preferred-view");
    window.dispatchEvent(new Event("visdar:view-mode-changed"));
  }, [preferDesktopView, viewPreferenceReady]);

  return (
    <>
      <div className="topbar-utility">
        <button
          className="topbar-utility-button"
          type="button"
          onClick={() => setPreferDesktopView((current) => !current)}
        >
          {preferDesktopView ? t("Version mobile", "Mobile view") : t("Version ordinateur", "Desktop view")}
        </button>
      </div>
      <header className={`shop-top ${className || ""}`}>
        <Link href="/" className="shop-logo" aria-label={t("Visd AR · Accueil", "Visd AR · Home")}>
          <BrandLogo className="shop-logo-image" size={44} />
          <span>Visd AR<small>{t("Hub bilingue 🇨🇳 Chinois - Français 🇫🇷", "Bilingual hub 🇨🇳 Chinese – French 🇫🇷")}</small></span>
        </Link>
        <nav className="shop-nav" aria-label={t("Navigation principale", "Main navigation")}>
          <Link href="/catalogue?q=android">{t("Applications Android", "Android apps")}</Link>
          <Link href="/catalogue?view=autres">{t("Autres outils ludiques", "Other learning tools")}</Link>
          <Link href="/catalogue?q=album">{t("Albums illustrés", "Picture books")}</Link>
          {hideCatalogueLink && !isHomePage ? <Link href="/">{t("Accueil", "Home")}</Link> : <Link href="/catalogue">{t("Catalogue ↗", "Catalogue ↗")}</Link>}
        </nav>
        <div className="shop-user">
          <LanguageSwitch />
          <details className="shop-share">
            <summary aria-label={t("Partager", "Share")} title={t("Partager", "Share")}><Share2 size={15}/></summary>
            {sharePanel ?? <SiteShareStrip />}
          </details>
          {user ? (
            <>
              <Link href="/account">{t("Ma page", "My account")}</Link>
              {showAdmin && isAdmin ? <Link href="/admin">Admin</Link> : null}
              {showLogout ? (
                <button className="shop-sign" type="button" onClick={() => void signOut()}>
                  {t("Déconnexion", "Sign out")} </button>
              ) : null}
            </>
          ) : (
            <button className="shop-sign" type="button" onClick={onLoginClick || (() => setGlobalAuthOpen(true))}>
              {t("Connexion", "Sign in")} </button>
          )}
        </div>
      </header>
      <AuthModal open={globalAuthOpen} onClose={() => setGlobalAuthOpen(false)} />
    </>
  );
}
