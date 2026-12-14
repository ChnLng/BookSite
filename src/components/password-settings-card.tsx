"use client";

import { useT } from "@/components/store-language";

import type { ComponentProps } from "react";
import { useMemo, useState } from "react";
import { LockKeyhole } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

const minimumPasswordLength = 8;

type PasswordSettingsCardProps = {
  userEmail?: string | null;
  onSuccess?: () => void;
};

type FormSubmitEvent = Parameters<NonNullable<ComponentProps<"form">["onSubmit"]>>[0];

export function PasswordSettingsCard({ userEmail, onSuccess }: PasswordSettingsCardProps) {
  const t = useT();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [statusKind, setStatusKind] = useState<"idle" | "success" | "error">("idle");
  const [saving, setSaving] = useState(false);

  const helperText = useMemo(() => {
    if (userEmail?.trim()) {
      return t(`Compte associé à ${userEmail}. Vous pouvez définir un mot de passe même après une connexion par lien.`, `Signed in as ${userEmail}. You can set a password even if you used a sign-in link.`);
    }

    return t("Définissez ici un mot de passe pour pouvoir vous reconnecter plus facilement ensuite.", "Set a password here to sign in more easily next time.");
  }, [userEmail, t]);

  const handleSubmit = async (event: FormSubmitEvent) => {
    event.preventDefault();
    setStatusMessage("");
    setStatusKind("idle");

    if (newPassword.trim().length < minimumPasswordLength) {
      setStatusKind("error");
      setStatusMessage(t("Utilisez au moins 8 caractères.", "Use at least 8 characters."));
      return;
    }

    if (newPassword !== confirmPassword) {
      setStatusKind("error");
      setStatusMessage(t("Les deux mots de passe ne correspondent pas.", "The passwords do not match."));
      return;
    }

    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      setStatusKind("error");
      setStatusMessage(t("Connexion Supabase indisponible pour le moment.", "Sign-in is temporarily unavailable."));
      return;
    }

    setSaving(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setStatusKind("error");
        setStatusMessage(error.message);
        return;
      }

      setStatusKind("success");
      setStatusMessage(t("Mot de passe mis à jour avec succès !", "Password updated."));
      setNewPassword("");
      setConfirmPassword("");
      onSuccess?.();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="account-card password-settings-card">
      <div className="password-settings-copy">
        <strong className="password-settings-title">
          <LockKeyhole size={16} />
          <span>{t("Modifier le mot de passe", "Change password")}</span>
        </strong>
        <p className="tiny">{helperText}</p>
      </div>

      <form className="input-group" onSubmit={handleSubmit}>
        <label className="tiny" htmlFor="new-password">
          {t("Nouveau mot de passe", "New password")} </label>
        <input
          id="new-password"
          className="input"
          type="password"
          autoComplete="new-password"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          placeholder={t("Au moins 8 caractères", "At least 8 characters")}
        />

        <label className="tiny" htmlFor="confirm-password">
          {t("Confirmer le mot de passe", "Confirm password")} </label>
        <input
          id="confirm-password"
          className="input"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder={t("Retapez le mot de passe", "Re-enter password")}
        />

        <p className="tiny password-settings-hint">
          {t("Conseil: utilisez au moins 8 caractères avec lettres, chiffres et symbole si possible.", "Use at least 8 characters, including letters, numbers and a symbol.")} </p>

        <div className="actions-row" style={{ marginTop: 0 }}>
          <button className="cta-button" type="submit" disabled={saving}>
            {saving ? t("Mise à jour...", "Updating…") : t("Enregistrer le nouveau mot de passe", "Save new password")}
          </button>
        </div>

        {statusMessage ? (
          <p className={statusKind === "success" ? "tiny password-settings-message success" : "tiny password-settings-message error"}>
            {statusMessage}
          </p>
        ) : null}
      </form>
    </div>
  );
}
