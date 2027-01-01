/* One independent presentation-only control shared by all eight city games. */
(()=>{
 'use strict';
 const root=document.documentElement;
 const b=document.createElement('button');b.type='button';b.id='visdImmersiveToggle';b.hidden=true;
 const expand='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/></svg>';
 const restore='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h6V3m12 6h-6V3M9 21v-6H3m12 6v-6h6"/></svg>';
 let active=false,queued=false,lastBottom=8;
 const turpan=!!document.querySelector('#openingBackdrop');
 const blockedSelectors=turpan?'#menu,#hsk,#rankDialog,#bag,#creditsDialog':'#loading,#welcome,#starterGate,#cityObjectivePanel,#nanjingBag,#bagPanel,#ordosInventory,#inventory,.level-panel';
 const controls=turpan?'#touchMode,#stickSide,#joystick':'#cityTouchMode,#cityTouchSide,#joystick,#lowerRight button,#cloudButton';
 const visible=e=>!!e&&!e.hidden&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none'&&(!e.matches('dialog')||e.open);
 const blockers=()=>Array.from(document.querySelectorAll(blockedSelectors)).some(visible);
 function paint(){
  const en=root.lang==='en';
  const label=active?(en?'Show interface':'Afficher l’interface'):(en?'Immersive exploration':'Exploration immersive');
  b.innerHTML=active?restore:expand;
  b.setAttribute('aria-label',label);
  b.title=label;b.setAttribute('aria-pressed',String(active));root.dataset.visdImmersive=active?'on':'off';
 }
 function layout(){
  queued=false;
  const isReady=turpan?root.classList.contains('scene-ready'):document.body.classList.contains('ready');
  b.hidden=!isReady||blockers();
  if(b.hidden)return;
  // Keep the 44px touch target in the bottom-left without overlapping the
  // optional existing joystick or direct-input mode selector. Never move them.
  let bottom=8;
  const left=b.getBoundingClientRect().left||8;
  const h=window.innerHeight;
  const rects=Array.from(document.querySelectorAll(controls)).filter(visible).map(e=>e.getBoundingClientRect()).filter(r=>r.width>3&&r.height>3&&r.left<left+48&&r.right>left-4);
  for(let i=0;i<rects.length+1;i++){
   const hit=rects.find(r=>h-bottom-44<r.bottom+4&&h-bottom>r.top-4);
   if(!hit)break;bottom=Math.max(bottom,Math.ceil(h-hit.top+4));
  }
  if(bottom!==lastBottom){lastBottom=bottom;b.style.setProperty('--visd-immersive-bottom',bottom+'px');}
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(layout);}}
 function setActive(value){active=value;paint();schedule();}
 b.addEventListener('pointerdown',e=>e.stopPropagation());
 b.addEventListener('pointerup',e=>e.stopPropagation());
 b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(b.hidden)return;setActive(!active);if(e.detail)b.blur();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active&&!blockers()){e.preventDefault();e.stopImmediatePropagation();setActive(false);}},true);
 document.body.append(b);paint();schedule();
 new MutationObserver(records=>{if(records.some(r=>r.target===root&&r.attributeName==='lang'))paint();schedule();}).observe(root,{attributes:true,attributeFilter:['lang','class','data-u-direct','data-u-side','data-u-dialog','data-touch-drive-mode','data-joystick-side']});
 new MutationObserver(records=>{if(records.some(r=>r.target!==b&&(r.target===document.body||r.target.matches?.(blockedSelectors+','+controls))))schedule();}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class','hidden','open','style']});
 addEventListener('resize',schedule);document.fonts?.ready.then(schedule);
})();
