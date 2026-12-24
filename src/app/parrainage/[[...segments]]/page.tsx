import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowUpRight, Gift, Box, Sparkles, ArrowLeft} from "lucide-react";
import {readOffers} from "@/lib/parrainage-server";
import {offerPath,publicOffers,type Offer} from "@/lib/parrainage";
import {ReferralCode} from "@/components/parrainage-copy";
import "./parrainage.css";

export const dynamic = "force-dynamic";
type Props={params:Promise<{segments?:string[]}>};
async function getPage(params:Props["params"]) {
  const {segments=[]}=await params;
  const lang=segments[0]==="en"?"en":"fr";
  const rest=lang==="en"?segments.slice(1):segments;
  if(rest.length>1) notFound();
  const {offers}=await readOffers();
  const list=publicOffers(offers,lang);
  const slug=rest[0];
  const offer=list.find(o=>o.slug===slug);
  if(slug&&!offer) notFound();
  return {lang,slug,offer,list,all:offers} as const;
}
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {lang,slug,offer,all}=await getPage(params);
  const fr=lang==="fr";
  const title=offer?(fr?`Code de parrainage ${offer.brand}${offer.code?" "+offer.code:""}`:`${offer.brand} referral code${offer.code?" "+offer.code:""}`):(fr?"Codes de parrainage et bons plans":"Referral codes and creative tools");
  const description=offer?(fr?offer.descriptionFr:offer.descriptionEn):(fr?"Les liens de parrainage de Visd AR, les conditions des offres et des conseils pour découvrir de nouveaux outils.":"Visd AR referral links, offer terms and tips to discover new tools.");
  const french=offerPath("fr",slug),english=offerPath("en",slug);
  const languages:Record<string,string>={"fr":french,"x-default":french};
  if(!slug || publicOffers(all,"en").some(o=>o.slug===slug)) languages.en=english;
  return {title,description,alternates:{canonical:offerPath(lang,slug),languages},openGraph:{title,description,locale:fr?"fr_FR":"en_US",url:offerPath(lang,slug),type:"website"}};
}
function OfferCard({offer,lang,detail=false}:{offer:Offer,lang:"fr"|"en",detail?:boolean}) {
  const fr=lang==="fr";
  return <article className="ref-card">
    <div className="ref-brand"><span className="ref-icon"><Box size={26}/></span><div><span className="ref-category">{offer.category || (fr?"Bon plan":"Offer")}</span><h2>{offer.brand}</h2></div></div>
    <p>{fr?offer.descriptionFr:offer.descriptionEn}</p>
    <div className="ref-benefit"><strong>{fr?"Ce que vous pouvez obtenir":"Available benefits"}</strong><p>{fr?offer.benefitFr:offer.benefitEn}</p></div>
    {offer.code&&<ReferralCode code={offer.code} lang={lang}/>}
    <a className="ref-primary" href={offer.url} rel="sponsored nofollow noopener noreferrer" target="_blank">{fr?"Accéder à l'offre":"Open referral offer"} <ArrowUpRight size={18}/></a>
    {!detail&&<Link className="ref-more" href={offerPath(lang,offer.slug)}>{fr?"Conseils et conditions":"Tips and terms"} <ArrowUpRight size={14}/></Link>}
    {detail&&<div className="ref-details">
      {(fr?offer.useFr:offer.useEn)&&<section><h3>{fr?"Mon expérience":"My experience"}</h3><p>{fr?offer.useFr:offer.useEn}</p>{offer.slug==="tripo-ai"&&<Link href="/jeux/tulufan">{fr?"Découvrir mon jeu de Turpan":"Explore my Turpan game"} ↗</Link>}</section>}
      <section><h3>{fr?"Comment utiliser le lien ?":"How to use the link"}</h3><ol><li>{fr?"Ouvrez l'offre à partir du bouton ci-dessus.":"Open the offer using the button above."}</li><li>{fr?"Si le site demande un code, saisissez celui indiqué.":"If the site asks for a code, enter the one shown."}</li><li>{fr?"Vérifiez les conditions et le prix avant toute inscription ou souscription.":"Check the terms and price before registering or subscribing."}</li></ol>{offer.termsUrl&&<a href={offer.termsUrl} target="_blank" rel="noopener noreferrer">{fr?"Conditions officielles":"Official terms"} ↗</a>}</section>
    </div>}
  </article>;
}
export default async function ParrainagePage({params}:Props) {
  const {lang,slug,offer,list,all}=await getPage(params);
  const fr=lang==="fr";
  const hasEnglish=!slug||publicOffers(all,"en").some(o=>o.slug===slug);
  return <main className="ref-page" lang={lang}>
    <header className="ref-top"><Link href="/" className="ref-wordmark"><img src="/images/logo.png" width="42" height="42" alt=""/>Visd AR</Link><nav aria-label="Languages"><Link href={offerPath("fr",slug)} aria-current={fr?"page":undefined}>FR</Link><Link href={offerPath("en",hasEnglish?slug:undefined)} aria-current={!fr?"page":undefined}>EN</Link></nav></header>
    <section className="ref-hero"><div className="ref-eyebrow"><Gift size={19}/>{fr?"Bons plans Visd AR":"Visd AR offers"}</div>
      {offer&&<Link className="ref-back" href={offerPath(lang)}><ArrowLeft size={16}/>{fr?"Tous les parrainages":"All referral offers"}</Link>}
      <h1>{offer?(fr?`Code de parrainage ${offer.brand}`:`${offer.brand} referral code`):(fr?"Parrainages et bons plans":"Referral codes and offers")}</h1>
      <p>{offer?(fr?"Un lien, les conditions et des conseils avant de vous lancer.":"A referral link, terms and practical tips before you get started."):(fr?"Des outils à découvrir, des avantages à vérifier et des conseils issus de mes projets numériques.":"Discover useful tools, check available benefits and find tips from my digital projects.")}</p>
    </section>
    <div className="ref-disclosure"><Sparkles size={18}/><span><strong>{fr?"Liens de parrainage. ":"Referral links. "}</strong>{fr?"Si vous utilisez certains liens, Visd AR peut recevoir une récompense. Les conditions et avantages sont fixés par chaque service.":"Visd AR may receive a reward when you use some links. Each service sets its own terms and benefits."}</span></div>
    <div className={offer?"ref-grid ref-detail":"ref-grid"}>{offer?<OfferCard offer={offer} lang={lang} detail/>:list.map(o=><OfferCard key={o.slug} offer={o} lang={lang}/>)}</div>
    {!offer&&list.length===0&&<p className="ref-empty">{fr?"Aucune offre disponible pour le moment.":"No offers available at the moment."}</p>}
    <footer className="ref-footer"><Link href="/">{fr?"Retour à Visd AR":"Back to Visd AR"}</Link><span>{fr?"Les offres peuvent évoluer.":"Offers may change."}</span></footer>
  </main>;
}
