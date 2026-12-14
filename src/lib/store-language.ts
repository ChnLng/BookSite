export type StoreLanguage = "fr" | "en";
export const languageCookie = "visdar-language";

// Storefront defaults. Mixed-language markets defer to the visitor's browser.
const french = new Set("FR MC GP GF MQ YT RE BL MF PM WF NC PF BJ BF CF CD CG CI GA GN ML NE SN TG".split(" "));
const mixed = new Set("BE CA CH LU AD DZ MA TN LB HT CM DJ TD GQ BI RW MG MU SC KM VU MR".split(" "));

export function storeLanguage(preference?: string, country?: string | null, accepted?: string | null): StoreLanguage {
  if (preference === "fr" || preference === "en") return preference;
  const region = country?.trim().toUpperCase();
  if (region && french.has(region)) return "fr";
  if (region && /^[A-Z]{2}$/.test(region) && !mixed.has(region) && region !== "XX") return "en";
  const first = (accepted || "").split(",").map((part) => {
    const [tag, weight] = part.trim().toLowerCase().split(/\s*;\s*q\s*=\s*/);
    return { tag: tag.trim().split("-")[0], q: Number(weight ?? 1) };
  }).filter(({ tag, q }) => /^[a-z]{2,3}$/.test(tag) && q > 0 && q <= 1)
    .sort((a, b) => b.q - a.q)[0];
  return first ? (first.tag === "fr" ? "fr" : "en") : "fr";
}
