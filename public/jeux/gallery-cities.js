const names={
  tulufan:{zh:[['吐','Tǔ'],['鲁','lǔ'],['番','fān']],fr:'Turpan',en:'Turpan'},
  nanjing:{zh:[['南','Nán'],['京','jīng']],fr:'Nankin',en:'Nanjing'},
  chengdu:{zh:[['成','Chéng'],['都','dū']],fr:'Chengdu',en:'Chengdu'},
  dali:{zh:[['大','Dà'],['理','lǐ']],fr:'Dali',en:'Dali'},
  yuncheng:{zh:[['运','Yùn'],['城','chéng']],fr:'Yuncheng',en:'Yuncheng'},
  dunhuang:{zh:[['敦','Dūn'],['煌','huáng']],fr:'Dunhuang',en:'Dunhuang'},
  yiwu:{zh:[['义','Yì'],['乌','wū']],fr:'Yiwu',en:'Yiwu'},
  eerduosi:{zh:[['鄂','È'],['尔','ěr'],['多','duō'],['斯','sī']],fr:'Ordos',en:'Ordos'}
};
const cookieLang=document.cookie.match(/(?:^|;\s*)visdar-language=(fr|en)(?:;|$)/)?.[1];
let lang=cookieLang||((navigator.languages?.[0]||navigator.language||'fr').toLowerCase().startsWith('fr')?'fr':'en');
const controls=[...document.querySelectorAll('.language-switch button')];
const labels={fr:{title:'Le chinois en 3D',rights:'Tous droits réservés',collection:'Collection de jeux',home:'Accueil Visd AR',lang:'Langue',explore:'Explorer '},en:{title:'Chinese Language 3D Sceneries',rights:'All rights reserved',collection:'Game collection',home:'Visd AR home',lang:'Language',explore:'Explore '}};
const redraws=[];
function setGalleryLang(next,persist=false){
  lang=next;
  document.documentElement.lang=lang;
  const ui=labels[lang];
  document.querySelector('h1').textContent=ui.title;
  document.title=ui.title+' | Visd AR';
  document.querySelector('.grid').setAttribute('aria-label',ui.collection);
  document.querySelector('.brand').setAttribute('aria-label',ui.home);
  document.querySelector('.language-switch').setAttribute('aria-label',ui.lang);
  document.querySelector('#rights').textContent=ui.rights;
  for(const button of controls)button.setAttribute('aria-pressed',String(button.dataset.lang===lang));
  for(const card of document.querySelectorAll('[data-city]')){
    const name=names[card.dataset.city];if(name)card.setAttribute('aria-label',ui.explore+name[lang]);
  }
  if(persist)document.cookie='visdar-language='+lang+'; Path=/; Max-Age=31536000; SameSite=Lax';
  for(const redraw of redraws)redraw();
}
for(const button of controls)button.addEventListener('click',()=>setGalleryLang(button.dataset.lang,true));
setGalleryLang(lang);
const clamp=(a,b,c)=>Math.max(b,Math.min(c,a));
const eased=t=>1-Math.pow(1-t,3);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fontReady=document.fonts?.load('400 40px "Visd City Kai"','吐鲁番成都鄂尔多斯南京义乌敦煌大理运城').catch(()=>{})??Promise.resolve();
function mountGold(card,city){
  const c=document.createElement('canvas');
  c.className='gold-name';c.setAttribute('aria-hidden','true');card.append(c);
  const ctx=c.getContext('2d',{alpha:true});
  if(!ctx)return;
  const mask=document.createElement('canvas');
  const g=mask.getContext('2d',{willReadFrequently:true});
  let points=[],raf=0,w=0,h=0,ratio=1,visible=false,revision=0,startedAt=0,touching=false,hovering=false,focused=false,progress=0;
  function geometry(){
    const r=card.getBoundingClientRect();
    w=Math.max(1,Math.round(r.width));h=Math.max(1,Math.round(r.height));
    ratio=Math.min(window.devicePixelRatio||1,2);
    c.width=Math.round(w*ratio);c.height=Math.round(h*ratio);
    mask.width=w;mask.height=h;
    ctx.setTransform(ratio,0,0,ratio,0,0);
  }
  function paintText(target,opacity=1,shadow=true){
    const n=city.zh.length;
    const size=clamp(Math.min(w/(n+1.25),h*.36),17,70);
    const step=size*1.10;const x0=w/2-(n-1)*step/2;
    const y=h*.53;
    const pySize=clamp(size*.37,9,21),foreignSize=clamp(size*.38,10,22);
    target.save();target.globalAlpha=opacity;target.textAlign='center';target.textBaseline='middle';
    if(shadow){target.shadowColor='rgba(44,23,2,0.80)';target.shadowBlur=4;target.shadowOffsetY=1;}
    const gold=target.createLinearGradient(0,y-size*.9,0,y+size*.7);
    gold.addColorStop(0,'#fff5b4');gold.addColorStop(.24,'#f9d56d');gold.addColorStop(.48,'#fff3ac');gold.addColorStop(.62,'#d7982f');gold.addColorStop(.82,'#f7d365');gold.addColorStop(1,'#e1aa46');
    target.fillStyle=shadow?gold:'#fff';
    city.zh.forEach(([hz,py],i)=>{
      const x=x0+i*step;
      target.font=400+' '+pySize+'px system-ui, sans-serif';
      target.fillText(py,x,y-size*.68);
      target.font='400 '+size+'px "Visd City Kai", "Kaiti SC", serif';
      if(shadow){target.strokeStyle='rgba(105,60,8,.50)';target.lineWidth=.85;target.strokeText(hz,x,y);}
      target.fillText(hz,x,y);
    });
    target.font='500 '+foreignSize+'px Georgia, serif';
    target.fillText(city[lang],w/2,y+size*.71);
    target.restore();
  }
  function pointCloud(){
    g.clearRect(0,0,w,h);paintText(g,1,false);
    const pixels=g.getImageData(0,0,w,h).data;
    let a=[];const gap=w>280?3:2;
    for(let y=1;y<h;y+=gap)for(let x=1;x<w;x+=gap){
      if(pixels[(y*w+x)*4+3]>100){
        const angle=Math.random()*Math.PI*2;
        const radius=Math.min(w,h)*(.19+Math.random()*.55);
        a.push({x,y,sx:x+Math.cos(angle)*radius,sy:y+Math.sin(angle)*radius,
          phase:Math.random(),r:.55+Math.random()*1.25,color:['#fff0ad','#ffd66a','#d9a03c','#fff7cc'][Math.floor(Math.random()*4)]});
      }
    }
    // Keep a finite pixel budget on small and large cards alike.
    if(a.length>850){a=a.sort(()=>Math.random()-.5).slice(0,850);}
    points=a;
  }
  function draw(from,to,elapsed){
    ctx.clearRect(0,0,w,h);
    const t=clamp(elapsed/(reduced?1:Math.max(120,Math.abs(to-from)*(to>from?820:560))),0,1);
    const p=progress=from+(to-from)*eased(t);
    const reveal=clamp((p-.64)/.36,0,1);
    if(p<.999 && p>0){
      for(const v of points){
        const q=clamp((p-v.phase*.13)/.87,0,1);
        const x=v.sx+(v.x-v.sx)*q, y=v.sy+(v.y-v.sy)*q+Math.sin(q*Math.PI)*8*(v.phase-.5);
        ctx.globalAlpha=Math.min(1,p*2.7)*(1-reveal*.85);
        ctx.fillStyle=v.color;ctx.beginPath();ctx.arc(x,y,v.r*(.75+.25*q),0,Math.PI*2);ctx.fill();
      }
    }
    ctx.globalAlpha=1;
    if(reveal>0)paintText(ctx,reveal,true);
    if(t<1)raf=requestAnimationFrame(now=>draw(from,to,now-startedAt));
    else if(to===0)ctx.clearRect(0,0,w,h);
  }
  function transition(on){
    if(visible===on)return;
    visible=on;const rev=++revision;
    cancelAnimationFrame(raf);
    if(on){
      fontReady.then(()=>{
        if(rev!==revision||!visible)return;
        const prev=progress;geometry();pointCloud();startedAt=performance.now();
        draw(prev,1,0);
      });
    }else{
      if(!w||!points.length||progress<=0)return;
      startedAt=performance.now();draw(progress,0,0);
    }
  }
  function sync(){transition(hovering||focused||touching);}
  card.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){hovering=true;sync();}});
  card.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'){hovering=false;sync();}});
  card.addEventListener('focus',()=>{focused=card.matches(':focus-visible');sync();});
  card.addEventListener('blur',()=>{focused=false;sync();});
  card.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){touching=true;sync();}});
  card.addEventListener('pointerup',e=>{if(e.pointerType==='touch'){touching=false;sync();}});
  card.addEventListener('pointercancel',()=>{touching=false;sync();});
  const redraw=()=>{cancelAnimationFrame(raf);if(visible){geometry();pointCloud();progress=1;paintText(ctx,1,true);}else if(w)ctx.clearRect(0,0,w,h);};
  redraws.push(redraw);
  window.addEventListener('resize',redraw,{passive:true});
}
const cards=[...document.querySelectorAll('.tile[data-city]')];
for(const card of cards){
  const name=names[card.dataset.city];
  if(!name)continue;
  mountGold(card,name);
}
// The preview controller binds gesture handling immediately but starts GLB loading only on interaction.
import('/jeux/city-preview/hover.js?v=2').then(m=>{
  for(const card of cards)m.mount(card,card.dataset.model);
}).catch(error=>console.debug('3D preview unavailable',error));
