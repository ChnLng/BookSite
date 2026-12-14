export function authErrorMessage(error: { message?: string; code?: string } | null | undefined, lang = "fr") {
  const value = `${error?.code || ""} ${error?.message || ""}`.toLowerCase();
  if (/invalid_credentials|invalid login credentials/.test(value)) return lang === "en" ? "Incorrect email or password. Try again or reset your password." : "L’e-mail ou le mot de passe est incorrect. Vérifiez votre saisie ou réinitialisez votre mot de passe.";
  if (/email_not_confirmed|email not confirmed/.test(value)) return lang === "en" ? "Confirm your address using the latest Visd AR email. Check your spam folder too." : "Confirmez d’abord votre adresse avec le dernier e-mail Visd AR reçu. Vérifiez aussi les courriers indésirables.";
  if (/over_email_send_rate_limit|over_request_rate_limit|rate limit|too many/.test(value)) return lang === "en" ? "Too many attempts. Please wait a moment before trying again." : "Trop de tentatives rapprochées. Patientez quelques instants avant de réessayer.";
  if (/weak_password|password.*(least|short)/.test(value)) return lang === "en" ? "Choose a longer password that is hard to guess." : "Choisissez un mot de passe plus long et difficile à deviner.";
  if (/user_already_exists|already registered/.test(value)) return lang === "en" ? "There is already an account with this email. Sign in or reset your password." : "Cette adresse possède déjà un compte. Connectez-vous ou utilisez « Mot de passe oublié » pour récupérer l’accès.";
  if (/fetch|network|timeout|load failed/.test(value)) return lang === "en" ? "Connection interrupted. Check your network and try again." : "La connexion a été interrompue. Vérifiez votre réseau puis réessayez.";
  if (/email.*(authorized|sending)|smtp/.test(value)) return lang === "en" ? "Email is temporarily unavailable. Try again later or use your usual sign-in method." : "L’envoi des e-mails est momentanément indisponible. Réessayez plus tard ou utilisez votre méthode de connexion habituelle.";
  return lang === "en" ? "Couldn’t sign in. Please try again or contact Visd AR if this continues." : "La connexion n’a pas abouti. Réessayez dans un instant ou contactez Visd AR si le problème persiste.";
}
