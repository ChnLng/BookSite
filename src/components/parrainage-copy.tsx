"use client";
import {useState} from "react";
import {Copy,Check} from "lucide-react";
export function ReferralCode({code,lang}:{code:string,lang:"en"|"fr"}) {
  const [copied,setCopied]=useState(false);
  return <div className="ref-code"><code>{code}</code><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(code);setCopied(true);setTimeout(()=>setCopied(false),2200);}catch{setCopied(false);}}}>{copied?<Check size={17}/>:<Copy size={17}/>}<span>{copied?(lang==="fr"?"Copié":"Copied"):(lang==="fr"?"Copier le code":"Copy code")}</span></button></div>;
}
