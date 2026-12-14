"use client";

import { useT } from "@/components/store-language";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

export function AuthEmailConfirmation() {
  const t = useT();
  const tokenRef = useRef("");
  const [type, setType] = useState<"email" | "recovery" | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const incomingType = params.get("type");
    const token = params.get("token_hash") || "";
    if (token && (incomingType === "email" || incomingType === "recovery")) {
      tokenRef.current = token;
      setType(incomingType);
    } else if (!tokenRef.current) {
      setError(t("Ce lien est incomplet. Ouvrez le lien du dernier e-mail Visd AR reçu.", "This link is incomplete. Use the link in your latest Visd AR email."));
    }
    // Keep the one-time secret out of URLs, referrers and subsequent navigation.
    window.history.replaceState({}, "", "/auth/confirmer");
  }, []);

  const confirm = async () => {
    if (busy || !type || !tokenRef.current) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setError(t("Le service est momentanément indisponible.", "The service is temporarily unavailable.")); return; }
    setBusy(true); setError("");
    try {
      // Deliberately wait for a user click so email link scanners do not consume
      // the token merely by loading the confirmation page.
      const { error: verifyError } = await supabase.auth.verifyOtp({ token_hash: tokenRef.current, type });
      if (verifyError) { setError(t("Ce lien a expiré ou a déjà été utilisé. Demandez un nouvel e-mail depuis la connexion.", "This link has expired or has already been used. Request a new email from the sign-in page.")); return; }
      tokenRef.current = "";
      window.location.replace(type === "recovery" ? "/reinitialiser-mot-de-passe" : "/account");
    } catch { setError(t("La connexion a été interrompue. Réessayez dans un instant.", "Connection interrupted. Please try again shortly.")); }
    finally { setBusy(false); }
  };

  return <main className="page-shell auth-confirm-page"><section className="panel glass auth-confirm-card">
    <BrandLogo /><span className="badge">Visd AR · www.visdar.fr</span>
    <h1>{type === "recovery" ? t("Choisir un nouveau mot de passe", "Choose a new password") : t("Confirmer votre accès", "Confirm access")}</h1>
    <p className="muted">{t("Vous êtes sur le site officiel Visd AR. Cliquez ci-dessous pour continuer votre demande en toute sécurité.", "You’re on the official Visd AR site. Continue below to complete your request.")}</p>
    {error ? <p className="auth-message error" role="alert">{error}</p> : null}
    <button className="cta-button" type="button" disabled={busy || !type} onClick={() => void confirm()}>{busy ? t("Vérification…", "Checking…") : type === "recovery" ? t("Continuer la réinitialisation", "Continue resetting password") : t("Confirmer et me connecter", "Confirm and sign in")}</button>
    <p className="tiny muted">{t("Si vous n’êtes pas à l’origine de cette demande, fermez cette page sans confirmer.", "If you didn’t request this, close this page without confirming.")}</p>
    <Link className="pill-button" href="/">{t("Retour au site Visd AR", "Back to Visd AR")}</Link>
  </section></main>;
}
