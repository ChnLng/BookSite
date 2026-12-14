export const euros = (amount: number, language = "fr") => new Intl.NumberFormat(language === "en" ? "en-IE" : "fr-FR", { style: "currency", currency: "EUR" }).format(amount);
