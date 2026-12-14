"use client";

import { createContext, useContext } from "react";
import { useRouter } from "next/navigation";
import { languageCookie, type StoreLanguage } from "@/lib/store-language";

const Language = createContext<StoreLanguage>("fr");
export function LanguageProvider({ language, children }: { language: StoreLanguage; children: React.ReactNode }) {
  return <Language.Provider value={language}>{children}</Language.Provider>;
}

const english = (_fr: string, en: string) => en;
const french = (fr: string, _en: string) => fr;
export function useT() {
  return useContext(Language) === "en" ? english : french;
}

export function LanguageSwitch() {
  const lang = useContext(Language);
  const router = useRouter();
  const next = lang === "en" ? "fr" : "en";
  const label = next === "en" ? "Switch to English" : "Passer au français";
  return <button className="store-language" type="button" lang={next} aria-label={label} title={label}
    onClick={() => {
      document.cookie = languageCookie + "=" + next + "; Path=/; Max-Age=31536000; SameSite=Lax";
      router.refresh();
    }}>{next.toUpperCase()}</button>;
}
