"use client";

import { useT } from "@/components/store-language";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, CreditCard, LoaderCircle, LockKeyhole, X } from "lucide-react";
import { euros } from "@/lib/euros";
import { AuthModal } from "./auth-modal";
import { useAuth } from "./auth-provider";

type Props = {
  kind: "book" | "resource";
  slug: string;
  title: string;
  label?: string;
  price: number;
  promo?: string;
  owned: boolean;
  checking: boolean;
  refresh: () => Promise<void>;
  onFree: () => void;
};



function cleanReturn() {
  const url = new URL(location.href);
  for (const key of ["buy","success","provider","token","PayerID","stripe_session_id","cancel","promo"]) url.searchParams.delete(key);
  window.history.replaceState(null, "", url.pathname + url.search + url.hash);
}

export function ProductCheckout({ kind, slug, title, label, price, promo, owned, checking, refresh, onFree }: Props) {
  const t = useT();
  const { session, loading } = useAuth();
  const params = useSearchParams();
  const stripe = params.get("stripe_session_id");
  const order = params.get("token");
  const returning = params.get("success") === "1" && Boolean(order || stripe);
  const cancel = params.get("cancel") === "1";
  const [open, setOpen] = useState(params.get("buy") === "1" || returning || cancel);
  const [step, setStep] = useState<"review" | "confirming" | "failed" | "complete">(returning ? "confirming" : "review");
  const [error, setError] = useState(cancel ? t("Paiement annulé. Vous pouvez reprendre votre commande.", "Payment cancelled. You can resume your order.") : "");
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const token = session?.access_token;
  const show = Boolean(open && token && !loading);
  const close = () => {
    if (busy) return;
    setOpen(false);
    if (step === "review" || step === "complete") cleanReturn();
  };

  useEffect(() => {
    const node = dialog.current;
    if (!show || !node) return;
    node.showModal();
    return () => node.close();
  }, [show]);

  useEffect(() => {
    if (!show || !returning || step !== "confirming" || lock.current || !token) return;
    lock.current = true;
    setError("");
    // Only the server may confirm delivery. A return URL alone never unlocks the product.
    void (async () => {
      const response = await fetch(stripe ? "/api/stripe/complete" : "/api/paypal/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify(stripe ? { sessionId: stripe, kind, slug } : {
          [kind === "book" ? "bookId" : "resourceId"]: slug, orderId: order, promoCode: params.get("promo") || "",
        }),
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error();
      setStep("complete");
      cleanReturn();
      await refresh();
    })().catch(() => {
      setStep("failed");
      setError(t("Confirmation en attente. Vérifiez vos achats avant de payer à nouveau. Si vous avez été débité, contactez-nous.", "Confirmation pending. Check your purchases before paying again. If you have been charged, please contact us."));
    }).finally(() => { lock.current = false; });
  }, [show, token, returning, stripe, order, params, step, kind, slug, refresh]);

  const start = async (provider: "stripe" | "paypal") => {
    if (lock.current || !token || checking || owned || step !== "review") return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      const card = provider === "stripe";
      const response = await fetch(card ? "/api/checkout" : "/api/paypal/purchase/start", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ kind, [card ? "id" : "itemId"]: slug, promoCode: promo, expectedCents: Math.round(price * 100) }),
        signal: AbortSignal.timeout(25000),
      });
      const data = await response.json();
      if (data.alreadyOwned) { await refresh(); return; }
      if (!response.ok || !data.ok) {
        setError(response.status === 401 ? t("Session expirée. Actualisez la page pour vous reconnecter.", "Session expired. Refresh the page to sign in again.") :
          response.status === 409 ? t(data.message, "Please refresh and check the price and promo code before continuing.") :
          response.status === 423 ? t(data.message, "Live payments are disabled in this preview.") : t("Ce moyen de paiement est indisponible. Réessayez ou choisissez l’autre option.", "This payment method is unavailable. Try again or choose another option."));
        return;
      }
      const url = new URL(card ? data.url : data.approvalUrl);
      if (url.protocol !== "https:" || !(card ? url.hostname === "checkout.stripe.com" : /(^|\.)paypal\.com$/.test(url.hostname))) throw new Error();
      window.location.assign(url.href);
    } catch {
      setError(t("Connexion interrompue. Vérifiez votre réseau avant de réessayer.", "Connection interrupted. Check your network before trying again."));
    } finally {
      lock.current = false;
      setBusy(false);
    }
  };

  const begin = () => {
    if (step === "failed" || step === "confirming") { setOpen(true); return; }
    if (!price && token) { onFree(); return; }
    setError("");
    setStep("review");
    const url = new URL(location.href);
    url.searchParams.set("buy", "1");
    history.replaceState(null, "", url.pathname + url.search);
    setOpen(true);
  };
  return <>
    {!owned && <button type="button" className="cta-button order-trigger" disabled={loading || checking} onClick={begin}>
      {checking || loading ? t("Vérification…", "Checking…") : step === "failed" || step === "confirming" ? t("Vérifier mon paiement", "Check payment") :
        !price ? t("Partager pour déverrouiller", "Share to unlock") : kind === "book" ? t(label || "Acheter le livre numérique", "Buy ebook") : t("Acheter la ressource", "Buy resource")}
    </button>}
    <AuthModal open={open && !token && !loading} onClose={close} onAuthenticated={() => setOpen(true)}
      notice={returning ? t("Reconnectez-vous au compte utilisé pour cette commande.", "Sign in with the account you used for this order.") : t("Connectez-vous pour retrouver cet achat dans votre bibliothèque. Vous pourrez ensuite confirmer votre commande.", "Sign in to save this purchase to your library. You’ll be able to review your order before paying.")} />
    <dialog ref={dialog} className="order-dialog" aria-labelledby="order-title" onCancel={event => {event.preventDefault(); close();}}>
      <button type="button" className="order-close" aria-label={t("Fermer", "Close")} onClick={close} disabled={busy}><X size={19}/></button>
      <span className="shop-kicker">Visd AR · {kind === "book" ? t("Livre numérique", "Ebook") : t("Ressource numérique", "Digital resource")}</span>
      <h2 id="order-title">{title}</h2>
      <p className="order-email">{session?.user.email}</p>
      {step === "confirming" ? <p role="status"><LoaderCircle className="spin" size={18}/>  {t("Vérification de votre paiement…", "Checking your payment…")}</p> :
        step === "failed" ? <button className="cta-button" onClick={() => setStep("confirming")}>{t("Vérifier à nouveau", "Check again")}</button> :
        step === "complete" || owned ? <>
          <p role="status"><CheckCircle2 size={20}/> {step === "complete" ? t("Paiement confirmé", "Payment confirmed") : t("Déjà dans votre bibliothèque", "Already in your library")}</p>
          <a className="cta-button" href={owned ? "#documents-numeriques" : "/account"} onClick={close}>{owned ? t("Voir mes documents", "View my files") : t("Ouvrir ma bibliothèque", "Open my library")}</a>
        </> : <>
          <div className="order-total"><span>{t("Total", "Total")} {promo ? t("après réduction", "after discount") : ""}</span><strong>{euros(price, t("fr", "en"))}</strong></div>
          {price > 0 ? <>
            <p>{t("Après confirmation, retrouvez votre achat et votre facture dans « Ma page ».", "Once confirmed, your purchase and invoice will appear in My account.")}</p>
            <button type="button" className="cta-button" onClick={() => void start("stripe")} disabled={busy || checking}><CreditCard size={18}/>  {t("Carte bancaire · Stripe", "Pay by card · Stripe")}</button>
            <button type="button" className="pill-button" onClick={() => void start("paypal")} disabled={busy || checking}>{t("Continuer avec PayPal", "Continue with PayPal")}</button>
            <small><LockKeyhole size={13}/>  {t("Le paiement se fait sur le site du prestataire choisi.", "You’ll pay on the selected provider’s website.")}</small>
          </> : <button className="cta-button" onClick={() => {close(); onFree();}}>{t("Partager pour déverrouiller", "Share to unlock")}</button>}
        </>}
      {error && <p role="alert">{error}</p>}
      <div className="order-help"><a href="/account">{t("Mes achats", "My purchases")}</a><a href="mailto:visdar@outlook.fr">{t("Contacter Visd AR", "Contact Visd AR")}</a></div>
    </dialog>
  </>;
}
