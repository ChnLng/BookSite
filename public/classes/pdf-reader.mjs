/* Visd AR inline PDF reader. PDF.js and its resources are self-hosted under /classes. */
import * as pdfjs from './pdf.min.mjs';
pdfjs.GlobalWorkerOptions.workerSrc=new URL('./pdf.worker.min.mjs',import.meta.url).href;
let resources;
class LocalBinaryDataFactory {
 constructor(){}
 async fetch({kind,filename}){
  resources ||= import('./pdf-assets.mjs').then(m=>m.default);
  const bytes=(await resources)[kind+'/'+filename];
  if(typeof bytes!=='string')throw new Error('Missing PDF resource');
  return Uint8Array.from(atob(bytes),c=>c.charCodeAt(0));
 }
}
const style=document.createElement('style');style.textContent=`
.pdfDoc{width:100%;min-width:0;margin:.35rem 0 1.2rem;padding:.5rem;border:1px solid var(--edge,#dbd0d6);border-radius:.65rem;background:#fffdf9}
.pdfControls{display:flex;justify-content:center;align-items:center;gap:.45rem;flex-wrap:wrap;margin:.1rem 0 .45rem}
.pdfControls button{min-height:44px;font-size:1.55rem;min-width:44px;padding:.05rem .45rem;white-space:nowrap}
.pdfCounter{min-width:8.6em;text-align:center;font-size:.9rem;font-variant-numeric:tabular-nums;color:var(--sub,#5f5361)}
.pdfPages{display:grid;grid-template-columns:repeat(1,minmax(0,1fr));align-items:start;gap:.35rem;width:100%;min-width:0;min-height:2rem}
.pdfDoc[data-spread="double"] .pdfPages{grid-template-columns:repeat(2,minmax(0,1fr))}
.pdfDoc[data-spread="double"] .pdfPages:has(>canvas:only-child){grid-template-columns:minmax(0,1fr)}
.pdfDoc[data-spread="double"] .pdfPages:has(>canvas:only-child) canvas{max-width:49.5%;margin-inline:auto}
.pdfPages canvas{display:block;width:100%;height:auto;max-width:100%;border:1px solid #e8dee3;background:white;box-sizing:border-box}
.pdfMessage{text-align:center;color:var(--sub,#5f5361);font-size:.92rem;margin:.5rem 0}
.pdfDoc[aria-busy="true"] .pdfControls{opacity:.68}
`;document.head.append(style);
export function mountPDF(host,{url,authorization='',title='PDF'}){
 if(!(host instanceof HTMLElement))throw Error('Missing PDF host');
 const abort=new AbortController(),frame=document.createElement('div');frame.className='pdfDoc';frame.dataset.noPinyin='';frame.setAttribute('role','region');frame.setAttribute('aria-label',title);
 const controls=document.createElement('div');controls.className='pdfControls';controls.hidden=true;
 const make=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
 const prev=make('button','‹'),next=make('button','›'),counter=make('span','','pdfCounter'),pages=make('div','','pdfPages'),message=make('p','Chargement du PDF…','pdfMessage');
 prev.type=next.type='button';prev.setAttribute('aria-label','Page précédente');next.setAttribute('aria-label','Page suivante');prev.title='Page précédente';next.title='Page suivante';counter.setAttribute('aria-live','polite');message.setAttribute('role','status');controls.append(prev,counter,next);frame.append(controls,pages,message);host.append(frame);
 let task=null,doc=null,first=1,generation=0,renderTasks=[],closed=false,queued=0,lastWidth=0,started=false;
 const landscape=matchMedia('(orientation: landscape)');
 const step=()=>landscape.matches?2:1;
 const cancel=()=>{for(const r of renderTasks)try{r.cancel()}catch{}renderTasks=[]};
 const dispose=()=>{if(closed)return;closed=true;generation++;abort.abort();cancel();clearTimeout(queued);resize.disconnect();landscape.removeEventListener('change',schedule);intersection?.disconnect();if(task)task.destroy().catch(()=>{});frame.remove()};
 const schedule=()=>{clearTimeout(queued);queued=setTimeout(()=>{if(doc&&!closed&&frame.isConnected)display()},80)};
 const resize=new ResizeObserver(()=>{const w=frame.clientWidth;if(Math.abs(w-lastWidth)>2){lastWidth=w;schedule()}});resize.observe(frame);landscape.addEventListener('change',schedule);
 async function display(){
  if(!doc||closed)return;
  const my=++generation;cancel();const n=step();first=Math.max(1,Math.min(doc.numPages,first));if(n===2)first-=((first-1)%2);
  frame.dataset.spread=n===2?'double':'single';const last=Math.min(doc.numPages,first+n-1);
  counter.textContent=first===last?`Page ${first} sur ${doc.numPages}`:`Pages ${first}–${last} sur ${doc.numPages}`;prev.disabled=first===1;next.disabled=last>=doc.numPages;
  frame.setAttribute('aria-busy','true');message.hidden=false;message.textContent='Chargement du PDF…';
  // Keep the previous spread visible while rendering the next into detached canvases.
  const available=Math.max(120,frame.clientWidth-16);const col=n===2?(available-6)/2:available;const result=[];
  try{for(let i=first;i<=last;i++){
   const page=await doc.getPage(i);if(closed||my!==generation)return;
   const base=page.getViewport({scale:1}),cssScale=col/base.width;
   const pixelScale=Math.min(devicePixelRatio||1,2.4,Math.sqrt(9e6/(base.width*base.height*cssScale*cssScale)));
   const viewport=page.getViewport({scale:cssScale*pixelScale}),canvas=make('canvas');
   canvas.width=Math.max(1,Math.ceil(viewport.width));canvas.height=Math.max(1,Math.ceil(viewport.height));canvas.setAttribute('role','img');canvas.setAttribute('aria-label',`${title}, page ${i}`);
   const render=page.render({canvas,canvasContext:canvas.getContext('2d',{alpha:false}),viewport,background:'rgb(255,255,255)'});renderTasks.push(render);await render.promise;if(closed||my!==generation)return;result.push(canvas);
  }
  if(closed||my!==generation)return;pages.replaceChildren(...result);message.hidden=true;controls.hidden=false;frame.removeAttribute('aria-busy');
  }catch(e){if(closed||my!==generation||e?.name==='RenderingCancelledException')return;message.hidden=false;message.textContent='Impossible d’afficher cette page du PDF.';frame.removeAttribute('aria-busy')}
 }
 prev.onclick=()=>{if(!doc||first<=1)return;first=Math.max(1,first-step());display()};
 next.onclick=()=>{if(!doc||first+step()>doc.numPages)return;first+=step();display()};
 frame.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&!prev.disabled){e.preventDefault();prev.click()}else if(e.key==='ArrowRight'&&!next.disabled){e.preventDefault();next.click()}});
 async function start(){
  if(started||closed)return;started=true;intersection?.disconnect();
  try{
   const r=await fetch(url,{headers:authorization?{'Authorization':'Bearer '+authorization}:{},cache:'no-store',credentials:'omit',signal:abort.signal});
   if(!r.ok)throw Error('Unavailable PDF');const data=new Uint8Array(await r.arrayBuffer());if(closed)return;
   if(data.length>8*1024*1024||data.length<5||String.fromCharCode(...data.slice(0,5))!=='%PDF-')throw Error('Invalid PDF');
   task=pdfjs.getDocument({data,BinaryDataFactory:LocalBinaryDataFactory,useWorkerFetch:false,cMapPacked:true,cMapUrl:new URL('./',import.meta.url).href,standardFontDataUrl:new URL('./',import.meta.url).href,wasmUrl:new URL('./',import.meta.url).href,isEvalSupported:false,enableXfa:false,disableWorkerRendering:true,useSystemFonts:true});
   doc=await task.promise;if(closed)return;await display();
  }catch(e){if(closed)return;message.hidden=false;message.textContent='Impossible d’afficher le PDF. ';const retry=make('button','Réessayer');retry.type='button';retry.onclick=()=>{if(task){task.destroy().catch(()=>{});task=null}started=false;message.textContent='Chargement du PDF…';start()};message.append(retry);frame.removeAttribute('aria-busy')}
 }
 // Automatically open the first spread as soon as the document approaches the viewport.
 const intersection=typeof IntersectionObserver==='function'?new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))start()},{rootMargin:'500px'}):null;
 if(intersection)intersection.observe(frame);else start();
 return dispose;
}
