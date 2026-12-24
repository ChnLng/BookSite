"use client";
import {useEffect,useState} from "react";
import {useAuth} from "@/components/auth-provider";
import {emptyOffer,normalizeOffers,type Offer} from "@/lib/parrainage";
type Data={offers:Offer[];revision:string};
const fields: {key:Exclude<keyof Offer,"visible">;label:string;area?:boolean;placeholder?:string}[]=[
  {key:"brand",label:"品牌名称",placeholder:"Tripo AI"},
  {key:"slug",label:"网页标识（英文，保存后尽量不要更改）",placeholder:"tripo-ai"},
  {key:"category",label:"类别",placeholder:"3D, Banque, Création…"},
  {key:"url",label:"邀请链接（HTTPS）"},
  {key:"code",label:"推荐码（可留空）"},
  {key:"descriptionFr",label:"法语介绍",area:true},
  {key:"benefitFr",label:"法语优惠与条件（仅填写已确认的内容）",area:true},
  {key:"useFr",label:"法语使用经验或教程（可留空）",area:true},
  {key:"descriptionEn",label:"英语介绍（可留空）",area:true},
  {key:"benefitEn",label:"英语优惠与条件（可留空）",area:true},
  {key:"useEn",label:"英语使用经验或教程（可留空）",area:true},
  {key:"termsUrl",label:"官方条款链接（可留空）"},
];
export function AdminParrainagePanel(){
  const {session}=useAuth();
  const [data,setData]=useState<Data|null>(null),[draft,setDraft]=useState<Offer>(emptyOffer),[original,setOriginal]=useState<string|null>(null),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
  const token=session?.access_token;
  async function load(){if(!token)return;setBusy(true);try{const res=await fetch("/api/admin/parrainage",{headers:{Authorization:`Bearer ${token}`},cache:"no-store"});const body=await res.json();if(!res.ok)throw Error(body.message);setData(body);setMessage("");}catch(e){setMessage(e instanceof Error?e.message:"读取失败。");}finally{setBusy(false);}}
  useEffect(()=>{void load();},[token]);
  async function save(nextOffers:Offer[]){
    if(!data||!token)return;
    setBusy(true);
    try{
      const normalized=normalizeOffers(nextOffers);
      const res=await fetch("/api/admin/parrainage",{method:"POST",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({offers:normalized,revision:data.revision})});
      const body=await res.json();if(!res.ok)throw Error(body.message);
      setData(body);setMessage("已保存，公开页面将自动更新。");setDraft({...emptyOffer});setOriginal(null);
    }catch(e){setMessage(e instanceof Error?e.message:"保存失败。");}finally{setBusy(false);}
  }
  function edit(o:Offer){setOriginal(o.slug);setDraft({...o});setMessage("");}
  const slugify=(v:string)=>v.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  function update(key:Exclude<keyof Offer,"visible">,value:string){setDraft(d=>({...d,[key]:value,...(key==="brand"&&!original&&(!d.slug||d.slug===slugify(d.brand))?{slug:slugify(value)}:{})}));}
  return <section className="panel glass" style={{padding:20}}>
    <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",alignItems:"center"}}><h2>Parrainage 推荐链接</h2><a href="/parrainage" target="_blank" rel="noopener noreferrer" className="pill-button">查看公开页面 ↗</a></div>
    <p className="muted">新增默认是草稿。公开后会自动出现在网站和站点地图中。英语版只有填写英语介绍及条件才会显示。请确认允许公开邀请链接，优惠金额不确定时不要填具体数字。</p>
    {message&&<p role="status" style={{padding:10,background:"#f5f0fa",borderRadius:8}}>{message}</p>}
    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBlock:14}}><button type="button" className="pill-button" disabled={busy} onClick={()=>{setDraft({...emptyOffer});setOriginal(null);}}>新增推荐码</button><button type="button" className="pill-button" disabled={busy} onClick={()=>void load()}>刷新列表</button></div>
    {data?.offers.map(o=><div key={o.slug} style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",padding:"12px 0",borderBottom:"1px solid #ddd"}}><strong style={{flex:"1 1 160px"}}>{o.brand} {o.code}</strong><span>{o.visible?"已公开":"草稿或已隐藏"}</span><button type="button" className="pill-button" disabled={busy} onClick={()=>edit(o)}>编辑</button><button type="button" className="pill-button" disabled={busy} onClick={()=>void save(data.offers.map(x=>x.slug===o.slug?{...x,visible:!x.visible}:x))}>{o.visible?"隐藏":"公开"}</button></div>)}
    <form style={{marginTop:24,display:"grid",gap:12}} onSubmit={e=>{e.preventDefault();if(!data)return;const next=original?data.offers.map(o=>o.slug===original?draft:o):[...data.offers,draft];void save(next);}}>
      <h3>{original?"编辑推荐码":"添加推荐码"}</h3>
      {fields.map(f=><label key={f.key} style={{display:"grid",gap:5}}>{f.label}{f.area?<textarea className="input" rows={3} value={draft[f.key]} onChange={e=>update(f.key,e.target.value)}/>:<input className="input" type={f.key==="url"||f.key==="termsUrl"?"url":"text"} required={["brand","slug","url"].includes(f.key)} placeholder={f.placeholder} value={draft[f.key]} onChange={e=>update(f.key,e.target.value)}/>}</label>)}
      <label style={{display:"flex",alignItems:"center",gap:8}}><input type="checkbox" checked={draft.visible} onChange={e=>setDraft(d=>({...d,visible:e.target.checked}))}/>公开展示（我确认该计划允许公开推荐链接）</label>
      <div style={{display:"flex",gap:8}}><button className="pill-button" type="submit" disabled={!data||busy}>{busy?"处理中…":"保存"}</button><button className="pill-button" type="button" onClick={()=>{setDraft({...emptyOffer});setOriginal(null);}}>取消</button></div>
    </form>
  </section>;
}
