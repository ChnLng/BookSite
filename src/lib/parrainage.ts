export type Offer = {
  slug: string; brand: string; category: string; url: string; code: string;
  descriptionFr: string; descriptionEn: string; benefitFr: string; benefitEn: string;
  useFr: string; useEn: string; termsUrl: string; visible: boolean;
};
export const initialOffers: Offer[] = [{
  slug: "tripo-ai", brand: "Tripo AI", category: "3D",
  url: "https://studio.tripo3d.ai/?utm_source=creator_invite&utm_medium=linkcopy&utm_campaign=referral_landing_page&invite_code=URIPFW&uid=2251799817875819",
  code: "URIPFW",
  descriptionFr: "Tripo AI permet de transformer une image ou une description en modèle 3D. Une piste à explorer pour créer des accessoires, des animaux et des éléments de décor dans un projet numérique.",
  descriptionEn: "Tripo AI turns images or text descriptions into 3D models. It is an option for creating props, animals and scenery for digital projects.",
  benefitFr: "Si une offre de bienvenue est disponible, ses conditions et son montant sont indiqués par Tripo lors de l'inscription. Vérifiez le type de compte et les droits d'utilisation avant de télécharger un modèle.",
  benefitEn: "If a welcome offer is available, Tripo displays its amount and terms at registration. Check the account type and usage rights before downloading a model.",
  useFr: "Pour mon jeu de découverte de Turpan, j'ai testé la création d'un âne en 3D avec Tripo. Mon conseil : partir de vues bien lisibles, vérifier la géométrie sous tous les angles, puis ajuster le modèle, ses matériaux et son animation dans Blender avant l'intégration au jeu.",
  useEn: "For my Turpan exploration game, I tested creating a 3D donkey with Tripo. My tip: start with clear reference views, inspect the geometry from every angle, then adjust the model, materials and animation in Blender before integrating it into a game.",
  termsUrl: "https://www.tripo3d.ai/terms", visible: true,
}];
export const emptyOffer: Offer = {slug:"",brand:"",category:"",url:"",code:"",descriptionFr:"",descriptionEn:"",benefitFr:"",benefitEn:"",useFr:"",useEn:"",termsUrl:"",visible:false};
function validUrl(value: string) {
  try { const u = new URL(value); return u.protocol === "https:" && !u.username && !u.password; } catch { return false; }
}
export function normalizeOffers(input: unknown): Offer[] {
  if (!Array.isArray(input) || input.length > 200) throw new Error("最多 200 条推荐链接。");
  const slugs = new Set<string>();
  return input.map((item) => {
    if (!item || typeof item !== "object") throw new Error("推荐链接格式错误。");
    const result = {...emptyOffer};
    const keys = Object.keys(emptyOffer).filter(k=>k !== "visible") as Exclude<keyof Offer,"visible">[];
    for (const k of keys) {
      const v = item[k];
      if (typeof v !== "string" || v.length > (["descriptionFr","descriptionEn","benefitFr","benefitEn","useFr","useEn"].includes(k)? 4000 : 2048)) throw new Error("字段格式或长度不正确。");
      result[k] = v.trim();
    }
    result.visible = item.visible === true;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(result.slug) || result.slug.length > 80 || result.slug === "en" || slugs.has(result.slug)) throw new Error("网页标识须唯一，仅限小写英文字母、数字和短横线。");
    if (!result.brand || result.brand.length > 100 || !validUrl(result.url) || (result.termsUrl && !validUrl(result.termsUrl))) throw new Error("请填写品牌及有效的 HTTPS 链接。");
    if (result.visible && (!result.descriptionFr || !result.benefitFr)) throw new Error("公开前请填写法语介绍及优惠条件。");
    slugs.add(result.slug);
    return result;
  });
}
export function publicOffers(offers: Offer[], lang: "fr"|"en") {
  return offers.filter(o=>o.visible && (lang==="fr" || (o.descriptionEn && o.benefitEn)));
}
export function offerPath(lang: "fr"|"en", slug?: string) {
  return "/parrainage" + (lang === "en" ? "/en" : "") + (slug ? "/" + slug : "");
}
