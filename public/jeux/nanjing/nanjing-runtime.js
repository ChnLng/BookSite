var Ht=s=>document.querySelector(s),lt=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},us=(s,e,t)=>{let n=lt("button",s,e);return n.type="button",n.onclick=t,n},pr=()=>document.documentElement.lang==="en"?"en":"fr",Mt=(s,e)=>pr()==="fr"?s:e,Om={nanjing:{fr:"Les cl\xE9s des collines et des cit\xE9s",en:"Radicals of Hills and Cities",rad:"\u961D",mode:"\xC0 v\xE9lo"},chengdu:{fr:"La cl\xE9 de la bouche",en:"The Mouth Radical",rad:"\u53E3"},eerduosi:{fr:"Les cl\xE9s de l\u2019eau et de la glace",en:"Water and Ice Radicals",rad:"\u6C35 \u51AB"},yiwu:{fr:"Les cl\xE9s du commerce",en:"The Radicals of Trade",rad:"\u624C \u9485"},dunhuang:{fr:"Les cl\xE9s du feu",en:"The Fire Radical",rad:"\u706B \u706C"},dali:{fr:"La cl\xE9 du c\u0153ur",en:"The Heart Radical",rad:"\u5FC3 \u5FC4"},yuncheng:{fr:"Les cl\xE9s de la famille",en:"The Family Radicals",rad:"\u5973 \u5B50"}},vd='<svg viewBox="0 0 24 24" aria-hidden="true"><g class="u-speaker-shape"><path fill="currentColor" d="M3 9h4l5-4v14l-5-4H3z"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="M15 9a4.2 4.2 0 0 1 0 6m3.3-8.9a8 8 0 0 1 0 11.8"/></g><path class="u-mute-slash" fill="none" stroke="#f6c867" stroke-width="2.1" stroke-linecap="round" d="M3 3l18 18"/></svg>',fr=(s,e)=>{try{if(e===void 0)return localStorage.getItem(s);localStorage.setItem(s,e)}catch{}},Ia=s=>s&&!s.hidden&&getComputedStyle(s).display!=="none"&&s.getBoundingClientRect().width>0,Md=["#nanjingBag","#bagPanel","#ordosInventory","#inventory","#welcome","#starterGate",".level-panel"];function bd({city:s,getProgress:e,stop:t,motion:n,canMove:i,canTap:r,tap:o,look:a,canObjectives:l=()=>!0,getPose:c=()=>null}){let u=document.documentElement,h=document.body,d=Ht("#topbar"),p=Ht("#heading"),g=Ht("#titleLine"),_=Ht("#actions"),m=Ht("#langs"),f=Ht("#world"),w=Ht("#bottom"),x=Ht("#maparea"),v=Ht("#mapbox"),M=Ht("#maptoggle"),b=Ht("#recenter"),S=Ht("#joystick"),C=Ht("#gallery"),E=Om[s];if(!E||!d||!f)return{isOpen:()=>!1};u.dataset.cityUi="v1";let y=lt("div","u-stack");d.insertBefore(y,p),y.append(p),p.prepend(C);let R=lt("div","u-subtitle");p.append(R);let U=lt("div","u-tools");y.append(U);let H=us("u-objective","Objectifs",()=>Me.hidden?L():ie());H.id="cityObjectives",H.hidden=!0,H.setAttribute("aria-haspopup","dialog"),H.setAttribute("aria-expanded","false"),U.append(H);let F=us("u-mute","",()=>{z=!z,fr("visdar-city-muted",z?"1":"0"),G()});F.id="muteAll",F.innerHTML=vd,_.prepend(F);let z=fr("visdar-city-muted")==="1";function G(){u.dataset.uMuted=String(z),F.setAttribute("aria-pressed",String(z)),F.title=F.getAttribute("aria-label")||"",F.setAttribute("aria-label",z?Mt("R\xE9tablir le son","Unmute"):Mt("Couper le son","Mute")),F.title=F.getAttribute("aria-label"),z&&window.speechSynthesis?.cancel()}let X=window.speechSynthesis;if(X){let de=X.speak.bind(X);try{X.speak=function(Le){z||de(Le)}}catch{}}let V=de=>{if(z||!X||!de)return;let Le=new SpeechSynthesisUtterance(de);Le.lang="zh-CN",Le.rate=.8,X.cancel(),X.speak(Le)},ae=lt("div","u-map-actions");x.prepend(ae),ae.append(b,M),x.parentElement!==h&&h.append(x);let he,me=()=>{M.setAttribute("aria-expanded",String(!v.hidden)),v.hidden?(v.classList.remove("u-opening"),v.classList.add("u-closing"),clearTimeout(he),he=setTimeout(()=>v.classList.remove("u-closing"),220)):(clearTimeout(he),v.classList.remove("u-closing"),v.classList.add("u-opening"),setTimeout(()=>v.classList.remove("u-opening"),220)),ve()};new MutationObserver(me).observe(v,{attributes:!0,attributeFilter:["hidden"]});let Me=lt("section","u-objective-panel");Me.id="cityObjectivePanel",Me.hidden=!0,Me.setAttribute("role","dialog"),Me.setAttribute("aria-modal","false"),Me.setAttribute("aria-labelledby","cityObjectiveTitle"),H.setAttribute("aria-controls",Me.id);let ze=lt("header","u-panel-head"),$=lt("h2","","Objectifs");$.id="cityObjectiveTitle";let W=us("u-close","\xD7",ie);ze.append($,W);let I=lt("p","u-objective-stage"),A=lt("p","u-notice"),K=lt("div","u-card-grid"),le=lt("div","u-pager"),Z=us("","\u2039",()=>{B--,Q()}),oe=lt("span"),_e=us("","\u203A",()=>{B++,Q()});le.append(Z,oe,_e),Me.append(ze,I,A,K,le),h.append(Me);let B=0,q=null;function j(){return innerHeight<450?3:innerWidth<620?4:6}function te(de){if(!de.diagram?.radicalPath)return lt("span","u-glyph",de.glyph);let Le="http://www.w3.org/2000/svg",Xe=document.createElementNS(Le,"svg");Xe.setAttribute("viewBox",de.diagram.viewBox),Xe.setAttribute("role","img"),Xe.setAttribute("aria-label",de.glyph),Xe.classList.add("u-diagram");for(let[kt,en]of[[de.diagram.remainderPath,"#f8ebce"],[de.diagram.radicalPath,"#e7b553"]]){if(!kt)continue;let qt=document.createElementNS(Le,"path");qt.setAttribute("d",kt),qt.setAttribute("transform","scale(1 -1)"),qt.setAttribute("fill",en),Xe.append(qt)}return Xe}function Q(){let de=e();if(!de)return;let Le=de.curriculum.levels.get(de.level);if(!Le)return;q!==de.level&&(B=0,q=de.level);let Xe=Le.targets,kt=new Set(de.getState().built),en=Xe.filter(ht=>kt.has(ht.id)).length,qt=j(),Wn=Math.max(1,Math.ceil(Xe.length/qt));B=Math.max(0,Math.min(Wn-1,B)),Me.style.setProperty("--u-columns",qt===4?"2":"3"),Me.style.setProperty("--u-rows",String(Math.ceil(qt/(qt===4?2:3)))),$.textContent=Mt("Objectifs","Objectives"),W.setAttribute("aria-label",Mt("Fermer","Close")),I.textContent=Le.zh+"\u3000"+(Le[pr()]||Le.fr)+"\u3000"+en+" "+Mt("sur","of")+" "+Xe.length,A.textContent=Mt("Les sens indiqu\xE9s pour les composants sont des indices possibles, pas des traductions directes.","Component meanings are possible clues, not direct translations."),K.replaceChildren();for(let ht of Xe.slice(B*qt,(B+1)*qt)){let Un=lt("article","u-objective-card");Un.classList.toggle("u-built",kt.has(ht.id)),Un.dataset.target=ht.id;let hr=te(ht);Un.append(hr);let pn=lt("div","u-reading-list");for(let wn of ht.readings?.length?ht.readings:[ht]){let mn=lt("div","u-reading"),zt=lt("span","u-pinyin",wn.pinyin||ht.pinyin||"");if(mn.append(zt),(ht.readings?.length||1)===1&&(wn.pinyin||ht.pinyin)&&ht.glyph&&X){let yi=us("u-voice","",()=>V(ht.glyph));yi.innerHTML=vd,yi.setAttribute("aria-label",Mt("\xC9couter ","Listen to ")+ht.glyph+" "+(wn.pinyin||ht.pinyin)),mn.append(yi)}mn.append(lt("span","u-gloss",wn[pr()]||ht[pr()]||"")),pn.append(mn)}Un.append(pn);let ln=ht.part,$n=de.curriculum.data.starters.find(wn=>wn.id===ht.radicalId);if($n&&ln&&(ln.glyph||ln.path)){let wn=lt("div","u-formula"),mn=lt("span","u-formula-radical",$n.glyph),zt=ln.glyph?lt("span","u-formula-part",ln.glyph):null;if(!zt&&ln.path){let Oi="http://www.w3.org/2000/svg";zt=document.createElementNS(Oi,"svg"),zt.setAttribute("viewBox",ln.viewBox||ht.diagram.remainderViewBox||ht.diagram.viewBox),zt.classList.add("u-formula-part"),zt.setAttribute("role","img"),zt.setAttribute("aria-label",Mt("Composant graphique","Graphic component"));let cs=document.createElementNS(Oi,"path");cs.setAttribute("d",ln.path),cs.setAttribute("fill","currentColor"),cs.setAttribute("transform","scale(1 -1)"),zt.append(cs)}let yi=ht.layout==="right"||ht.layout==="bottom";wn.append(yi?zt:mn,lt("span","","+"),yi?mn:zt,lt("span","","="),lt("span","",ht.glyph)),Un.append(wn)}kt.has(ht.id)?Un.append(lt("span","u-learned",Mt("Compos\xE9","Completed"))):Un.append(lt("span","u-learned u-pending",Mt("\xC0 composer","To compose"))),K.append(Un)}for(;K.children.length<qt;){let ht=lt("article","u-objective-card u-empty");ht.setAttribute("aria-hidden","true"),K.append(ht)}Z.disabled=B===0,_e.disabled=B>=Wn-1,Z.setAttribute("aria-label",Mt("Pr\xE9c\xE9dent","Previous")),_e.setAttribute("aria-label",Mt("Suivant","Next")),oe.textContent=B+1+" "+Mt("sur","of")+" "+Wn}function P(){for(let de of["#nanjingBag header button","#bagClose","#ordosInventory .ordos-inventory-header button","#closeBag"]){let Le=Ht(de);Ia(Le)&&Le.click()}}function L(){!e()||!l()||(P(),t(),B=0,Q(),Me.hidden=!1,H.setAttribute("aria-expanded","true"),ve())}function ie(){Me.hidden||(Me.hidden=!0,H.setAttribute("aria-expanded","false"),t(),ve())}let be=lt("div","u-input-tools");be.id="cityInput",w.prepend(be),be.append(S);let Re=us("u-touch-button","",()=>{Ce(),re=!re,fr("visdar-city-motion",re?"direct":"joystick"),xe()});Re.id="cityTouchMode";let O=us("u-touch-button u-touch-side","\u2194",()=>{Se=Se==="right"?"left":"right",fr("visdar-city-joystick-side",Se),xe()});O.id="cityTouchSide",be.prepend(Re,O);let T=lt("p","u-motion-help");T.hidden=!0,h.append(T);let J,se=!1,pe=()=>matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,re=fr("visdar-city-motion")!=="joystick",Se=fr("visdar-city-joystick-side")==="right"?"right":"left";function xe(){u.dataset.uTouch=String(pe()),u.dataset.uDirect=String(re),u.dataset.uSide=Se,Re.textContent=re?Mt("Joystick","Joystick"):Mt("Glisser","Swipe"),Re.setAttribute("aria-label",re?Mt("Utiliser le joystick","Use joystick"):Mt("Conduire en glissant","Drive by swiping")),O.setAttribute("aria-label",Se==="right"?Mt("Joystick \xE0 gauche","Joystick on left"):Mt("Joystick \xE0 droite","Joystick on right")),O.textContent=Se==="right"?"\u2190":"\u2192"}function Pe(){se||!i()||!Me.hidden||(se=!0,T.textContent=pe()?Mt("Glisser pour avancer, deux doigts pour regarder. Un toucher s\xE9lectionne.","Swipe to move, two fingers to look. Tap to select."):Mt("Fl\xE8ches du clavier pour avancer, souris pour regarder.","Arrow keys to move, mouse to look."),T.hidden=!1,J=setTimeout(()=>T.hidden=!0,4500))}let we=new Map,ye=null,Ae=!1,He=!1,Ne=null;function Ce(){n(0,0);for(let de of we.keys())try{f.hasPointerCapture(de)&&f.releasePointerCapture(de)}catch{}we.clear(),ye=null,Ae=!1,He=!1,Ne=null}let Je=()=>{let de=[...we.values()];return[de.reduce((Le,Xe)=>Le+Xe.x,0)/de.length,de.reduce((Le,Xe)=>Le+Xe.y,0)/de.length]},Y=de=>{de.preventDefault(),de.stopImmediatePropagation()};f.addEventListener("pointerdown",de=>{if(!(de.pointerType!=="touch"||!re)&&(Y(de),!(!r()||!Me.hidden))){try{f.setPointerCapture(de.pointerId)}catch{}we.set(de.pointerId,{x:de.clientX,y:de.clientY}),we.size===1?(ye={id:de.pointerId,x:de.clientX,y:de.clientY},Ae=!1,He=!1,Ne=null):(He=!0,Ae=!0,n(0,0),Ne=Je())}},{capture:!0,passive:!1}),f.addEventListener("pointermove",de=>{if(de.pointerType!=="touch"||!re||(Y(de),!we.has(de.pointerId)))return;if(we.set(de.pointerId,{x:de.clientX,y:de.clientY}),!r()||!Me.hidden){Ce();return}if(He){if(we.size>=2){let qt=Je();Ne&&a(qt[0]-Ne[0],qt[1]-Ne[1]),Ne=qt}return}if(!ye)return;let Le=de.clientX-ye.x,Xe=de.clientY-ye.y,kt=Math.hypot(Le,Xe);if(kt>11&&(Ae=!0),!Ae||!i())return;let en=Math.max(50,kt);n(Le/en,Xe/en),T.hidden=!0},{capture:!0,passive:!1});function Ee(de){if(de.pointerType!=="touch"||!re||(Y(de),!we.has(de.pointerId)))return;let Le=de.type==="pointerup"&&!Ae&&!He&&we.size===1&&ye&&Math.hypot(de.clientX-ye.x,de.clientY-ye.y)<12;n(0,0),we.delete(de.pointerId),Le&&r()&&Me.hidden&&o(de),we.size?(Ne=we.size>=2?Je():null,He=!0):(ye=null,He=!1,Ae=!1,Ne=null)}for(let de of["pointerup","pointercancel","lostpointercapture"])f.addEventListener(de,Ee,{capture:!0,passive:!1});addEventListener("blur",Ce),document.addEventListener("visibilitychange",()=>{document.hidden&&Ce()});function Ie(){Oe=!1;let de=Ht(".level-select");if(de&&de.parentElement!==U&&(U.prepend(de),H.hidden=!1),de&&de.classList.add("u-level"),s==="eerduosi"){let Ct=Ht("#cityGrassState");Ct||(Ct=lt("div","u-grass-state"),Ct.id="cityGrassState",w.querySelector("#lowerRight").prepend(Ct));for(let D of["#mode","#grassMode"]){let ee=Ht(D);ee&&ee.parentElement!==Ct&&Ct.append(ee)}}let Le=Mt(E.fr,E.en)+E.rad;R.textContent!==Le&&R.replaceChildren(lt("span","u-subtext",Mt(E.fr,E.en)),lt("span","u-radical",E.rad)),H.textContent=Mt("Objectifs","Objectives"),C.setAttribute("aria-label",Mt("Retour aux jeux","Back to games")),C.title=C.getAttribute("aria-label"),G();let Xe=Mt("Centrer","Center");(b.dataset.uText!==Xe||!b.querySelector(".u-center-target"))&&(b.dataset.uText=Xe,b.replaceChildren(lt("span","u-center-label",Xe),lt("span","u-center-target","\u2316")),b.setAttribute("aria-label",Mt("Recentrer la vue","Center the view"))),M.textContent=Mt("Carte","Map");let kt=d.getBoundingClientRect(),en=p.getBoundingClientRect(),qt=U.getBoundingClientRect(),Wn=m.getBoundingClientRect(),ht=_.getBoundingClientRect(),Un=kt.width,hr=Math.min(290,p.scrollWidth)+112+5;u.dataset.uLangVertical=String(Un<hr&&innerWidth<=470);let pn=_.getBoundingClientRect(),ln=U.getBoundingClientRect(),$n=p.getBoundingClientRect(),wn=ae.getBoundingClientRect().width||127,mn=ae.getBoundingClientRect().height||38,zt=pn.bottom+5,yi=Math.max(0,innerWidth-pn.right);for(let Ct of[$n,ln])pn.right-wn<Ct.right+4&&pn.right>Ct.left&&zt<Ct.bottom+4&&zt+mn>Ct.top&&(zt=Math.ceil(Ct.bottom+5));let Oi=zt+mn+3,cs=v.getBoundingClientRect().width||+getComputedStyle(v).width.replace("px","")||132;for(let Ct of[$n,ln])pn.right-cs<Ct.right+4&&pn.right>Ct.left&&Oi<Ct.bottom+4&&(Oi=Math.ceil(Ct.bottom+4));u.style.setProperty("--u-map-top",Math.round(zt)+"px"),u.style.setProperty("--u-map-right",Math.round(yi)+"px"),u.style.setProperty("--u-map-gap",Math.max(3,Math.round(Oi-zt-mn))+"px"),u.style.setProperty("--u-map-bottom",Math.ceil(v.hidden?zt+mn:Oi+(v.getBoundingClientRect().height||98))+"px"),u.style.setProperty("--u-safe-top",Math.ceil(Math.max($n.bottom,ln.height?ln.bottom:0,pn.bottom)+6)+"px"),u.dataset.uObjective=String(!Me.hidden),u.style.setProperty("--u-bottom-right-height",Math.ceil(Ht("#lowerRight").getBoundingClientRect().height)+"px");let Ca=!Me.hidden||Md.some(Ct=>{let D=Ht(Ct);return D&&Ia(D)&&!["starterGate"].includes(D.id)});u.dataset.uDialog=String(Ca),h.classList.toggle("u-gate",!i()&&Ia(Ht("#starterGate")));for(let Ct of document.querySelectorAll("#nanjingBag,#bagPanel,#ordosInventory,#inventory,#lesson"))if(Ia(Ct))for(let D of Ct.querySelectorAll("button"))(["\xC9couter","Listen","\u{1F50A}"].includes(D.textContent.trim())||/^Écouter|^Listen/.test(D.getAttribute("aria-label")||""))&&D.classList.add("u-native-voice");!Me.hidden&&(q!==e()?.level||Me.dataset.language!==pr())&&(Me.dataset.language=pr(),Q()),Ca?T.hidden||(clearTimeout(J),T.hidden=!0):i()&&Pe()}let Oe=!1;function ve(){Oe||(Oe=!0,requestAnimationFrame(Ie))}let ge=new MutationObserver(de=>{for(let Le of de){if(Le.type==="attributes"&&Le.target===u&&Le.attributeName==="lang"){ve();return}if(Le.type==="attributes"&&Le.attributeName==="hidden"&&(Le.target===v||Le.target===Me||Md.some(Xe=>Le.target.matches?.(Xe)))){ve();return}if(Le.type==="attributes"&&Le.target===h&&Le.attributeName==="class"){ve();return}if(Le.type==="childList"&&(Le.target===g||Le.target===p||Le.target.id==="levelmount"||Le.target.id==="levelMount"||Le.target===h)){ve();return}}});ge.observe(h,{attributes:!0,attributeFilter:["hidden","class"],subtree:!0,childList:!0}),ge.observe(u,{attributes:!0,attributeFilter:["lang"]}),new ResizeObserver(ve).observe(d),new ResizeObserver(ve).observe(p),new ResizeObserver(ve).observe(Ht("#lowerRight")),addEventListener("resize",()=>{xe(),Me.hidden||Q(),ve()}),document.fonts.ready.then(ve),document.addEventListener("keydown",de=>{Me.hidden||(de.key==="Escape"?(de.stopImmediatePropagation(),ie(),H.focus()):["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d","W","A","S","D","o","O","e","E"," "].includes(de.key)&&!de.target.closest?.("button")&&(de.preventDefault(),de.stopImmediatePropagation()))},!0),document.addEventListener("click",de=>{let Le=de.target.closest("button");Le&&(Le.matches(".level-select")&&ie(),Le.matches("#fr,#en")&&requestAnimationFrame(()=>{Me.hidden||Q(),ve()}),Le.closest("#starterCards")&&setTimeout(Pe,800))},!0),xe(),ve();let ke={isOpen:()=>!Me.hidden,close:ie,render:Q};return new URLSearchParams(location.search).has("qa-layout")&&(window.cityLayoutQA={getState:()=>e()?.getState(),mode:()=>({direct:re,side:Se,pointers:we.size}),pose:c,openObjective:L,closeObjective:ie}),ke}var mf=0,Vu=1,gf=2;var Gu=1,Nl=2,Li=3,si=0,bn=1,Ln=2,es=0,Ns=1,Wu=2,Xu=3,qu=4,xf=5,xs=100,yf=101,_f=102,vf=103,Mf=104,bf=200,Sf=201,Ef=202,Tf=203,ll=204,cl=205,wf=206,Af=207,Rf=208,Cf=209,If=210,Pf=211,Lf=212,Df=213,Nf=214,Ul=0,Fl=1,Ol=2,Us=3,Bl=4,kl=5,zl=6,Hl=7,Yu=0,Uf=1,Ff=2,ts=0,Of=1,Bf=2,kf=3,Vl=4,zf=5,Hf=6,Vf=7,Cu="attached",Gf="detached",ju=300,Ys=301,js=302,Ks=303,Gl=304,fa=306,ys=1e3,vi=1001,Nr=1002,sn=1003,Wl=1004;var Zs=1005;var yn=1006,Yr=1007;var ci=1008;var ui=1009,Ku=1010,Zu=1011,jr=1012,Xl=1013,Ss=1014,Dn=1015,Kr=1016,ql=1017,Yl=1018,Zr=1020,Ju=35902,$u=35899,Qu=1021,eh=1022,Sn=1023,Ur=1026,Jr=1027,jl=1028,Kl=1029,th=1030,Zl=1031;var Jl=1033,pa=33776,ma=33777,ga=33778,xa=33779,$l=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,uc=37813,hc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,xc=37820,yc=37821,_c=36492,vc=36494,Mc=36495,bc=36283,Sc=36284,Ec=36285,Tc=36286,Wf=2200,Xf=2201,qf=2202,Fs=2300,Os=2301,al=2302,Ls=2400,Ds=2401,Lo=2402,wc=2500,Yf=2501,nh=0,ya=1,$r=2,jf=3200,Kf=3201;var ih=0,Zf=1,ns="",pt="srgb",rn="srgb-linear",Do="linear",_t="srgb";var Ps=7680;var Iu=519,Jf=512,$f=513,Qf=514,sh=515,ep=516,tp=517,np=518,ip=519,ul=35044,is=35048;var rh="300 es",ii=2e3,No=2001;var Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sd=1234567,Ro=Math.PI/180,Bs=180/Math.PI;function jn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function nt(s,e,t){return Math.max(e,Math.min(t,s))}function oh(s,e){return(s%e+e)%e}function Bm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function km(s,e,t){return s!==e?(t-s)/(e-s):0}function Co(s,e,t){return(1-t)*s+t*e}function zm(s,e,t,n){return Co(s,e,1-Math.exp(-t*n))}function Hm(s,e=1){return e-Math.abs(oh(s,e*2)-e)}function Vm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Gm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Wm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Xm(s,e){return s+Math.random()*(e-s)}function qm(s){return s*(.5-Math.random())}function Ym(s){s!==void 0&&(Sd=s);let e=Sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jm(s){return s*Ro}function Km(s){return s*Bs}function Zm(s){return(s&s-1)===0&&s!==0}function Jm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $m(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ni(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var hi={DEG2RAD:Ro,RAD2DEG:Bs,generateUUID:jn,clamp:nt,euclideanModulo:oh,mapLinear:Bm,inverseLerp:km,lerp:Co,damp:zm,pingpong:Hm,smoothstep:Vm,smootherstep:Gm,randInt:Wm,randFloat:Xm,randFloatSpread:qm,seededRandom:Ym,degToRad:jm,radToDeg:Km,isPowerOfTwo:Zm,ceilPowerOfTwo:Jm,floorPowerOfTwo:$m,setQuaternionFromProperEuler:Qm,normalize:yt,denormalize:ni},fe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==p||u!==g){let m=1-a,f=l*d+c*p+u*g+h*_,w=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let M=Math.sqrt(x),b=Math.atan2(M,f*w);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}let v=a*w;if(l=l*m+d*v,c=c*m+p*v,u=u*m+g*v,h=h*m+_*v,m===1-a){let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-a*p,e[t+2]=c*g+u*p+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new k,Ed=new ct,Ze=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],w=i[1],x=i[4],v=i[7],M=i[2],b=i[5],S=i[8];return r[0]=o*_+a*w+l*M,r[3]=o*m+a*x+l*b,r[6]=o*f+a*v+l*S,r[1]=c*_+u*w+h*M,r[4]=c*m+u*x+h*b,r[7]=c*f+u*v+h*S,r[2]=d*_+p*w+g*M,r[5]=d*m+p*x+g*b,r[8]=d*f+p*v+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,g=t*h+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new Ze;function ah(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sp(){let s=Fr("canvas");return s.style.display="block",s}var Td={};function Or(s){s in Td||(Td[s]=!0,console.warn(s))}function rp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wd=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let s={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(i.r=Dr(i.r),i.g=Dr(i.g),i.b=Dr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ns?Do:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rn]:{primaries:e,whitePoint:n,transfer:Do,toXYZ:wd,fromXYZ:Ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:wd,fromXYZ:Ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),s}var ot=eg();function Xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var mr,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Fr("canvas")),mr.width=e.width,mr.height=e.height;let i=mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tg=0,Br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(eu(i[o].image)):r.push(eu(i[o]))}else r=eu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function eu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ng=0,tu=new k,Jt=class s extends Si{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=vi,i=vi,r=yn,o=ci,a=Sn,l=ui,c=s.DEFAULT_ANISOTROPY,u=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=jn(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ys:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ys:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=ju;Jt.DEFAULT_ANISOTROPY=1;var ft=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(p+1)/2,M=(f+1)/2,b=(u+d)/4,S=(h+_)/4,C=(g+m)/4;return x>v&&x>M?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=b/n,r=S/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=C/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=S/r,i=C/r),this.set(n,i,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-_)/w,this.z=(d-u)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Jt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Uo=class extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),La.subVectors(this.max,go),gr.subVectors(e.a,go),xr.subVectors(e.b,go),yr.subVectors(e.c,go),hs.subVectors(xr,gr),ds.subVectors(yr,xr),As.subVectors(gr,yr);let t=[0,-hs.z,hs.y,0,-ds.z,ds.y,0,-As.z,As.y,hs.z,0,-hs.x,ds.z,0,-ds.x,As.z,0,-As.x,-hs.y,hs.x,0,-ds.y,ds.x,0,-As.y,As.x,0];return!nu(t,gr,xr,yr,La)||(t=[1,0,0,0,1,0,0,0,1],!nu(t,gr,xr,yr,La))?!1:(Da.crossVectors(hs,ds),t=[Da.x,Da.y,Da.z],nu(t,gr,xr,yr,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new k,new k,new k,new k,new k,new k,new k,new k],Qn=new k,Pa=new _n,gr=new k,xr=new k,yr=new k,hs=new k,ds=new k,As=new k,go=new k,La=new k,Da=new k,Rs=new k;function nu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Rs.fromArray(s,r);let a=i.x*Math.abs(Rs.x)+i.y*Math.abs(Rs.y)+i.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ig=new _n,xo=new k,iu=new k,Rn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ig.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(iu)),this.expandByPoint(xo.copy(e.center).sub(iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ki=new k,su=new k,Na=new k,fs=new k,ru=new k,Ua=new k,ou=new k,Ti=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){su.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(su);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Na),a=fs.dot(this.direction),l=-fs.dot(Na),c=fs.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(su).addScaledVector(Na,d),p}intersectSphere(e,t){ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),i=ki.dot(ki)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,i,r){ru.subVectors(t,e),Ua.subVectors(n,e),ou.crossVectors(ru,Ua);let o=this.direction.dot(ou),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,e);let l=a*this.direction.dot(Ua.crossVectors(fs,Ua));if(l<0)return null;let c=a*this.direction.dot(ru.cross(fs));if(c<0||l+c>o)return null;let u=-a*fs.dot(ou);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,d,p,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,p,g,_,m)}set(e,t,n,i,r,o,a,l,c,u,h,d,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sg,e,rg)}lookAt(e,t,n){let i=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ps.crossVectors(n,Bn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ps.crossVectors(n,Bn)),ps.normalize(),Fa.crossVectors(Bn,ps),i[0]=ps.x,i[4]=Fa.x,i[8]=Bn.x,i[1]=ps.y,i[5]=Fa.y,i[9]=Bn.y,i[2]=ps.z,i[6]=Fa.z,i[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],w=n[3],x=n[7],v=n[11],M=n[15],b=i[0],S=i[4],C=i[8],E=i[12],y=i[1],R=i[5],U=i[9],H=i[13],F=i[2],z=i[6],G=i[10],X=i[14],V=i[3],ae=i[7],he=i[11],me=i[15];return r[0]=o*b+a*y+l*F+c*V,r[4]=o*S+a*R+l*z+c*ae,r[8]=o*C+a*U+l*G+c*he,r[12]=o*E+a*H+l*X+c*me,r[1]=u*b+h*y+d*F+p*V,r[5]=u*S+h*R+d*z+p*ae,r[9]=u*C+h*U+d*G+p*he,r[13]=u*E+h*H+d*X+p*me,r[2]=g*b+_*y+m*F+f*V,r[6]=g*S+_*R+m*z+f*ae,r[10]=g*C+_*U+m*G+f*he,r[14]=g*E+_*H+m*X+f*me,r[3]=w*b+x*y+v*F+M*V,r[7]=w*S+x*R+v*z+M*ae,r[11]=w*C+x*U+v*G+M*he,r[15]=w*E+x*H+v*X+M*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*p-n*l*p)+_*(+t*l*p-t*c*d+r*o*d-i*o*p+i*c*u-r*l*u)+m*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+f*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],w=h*m*c-_*d*c+_*l*p-a*m*p-h*l*f+a*d*f,x=g*d*c-u*m*c-g*l*p+o*m*p+u*l*f-o*d*f,v=u*_*c-g*h*c+g*a*p-o*_*p-u*a*f+o*h*f,M=g*h*l-u*_*l-g*a*d+o*_*d+u*a*m-o*h*m,b=t*w+n*x+i*v+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=w*S,e[1]=(_*d*r-h*m*r-_*i*p+n*m*p+h*i*f-n*d*f)*S,e[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*f+n*l*f)*S,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*p-n*l*p)*S,e[4]=x*S,e[5]=(u*m*r-g*d*r+g*i*p-t*m*p-u*i*f+t*d*f)*S,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*f-t*l*f)*S,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*p+t*l*p)*S,e[8]=v*S,e[9]=(g*h*r-u*_*r-g*n*p+t*_*p+u*n*f-t*h*f)*S,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*f+t*a*f)*S,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*p-t*a*p)*S,e[12]=M*S,e[13]=(u*_*i-g*h*i+g*n*d-t*_*d-u*n*m+t*h*m)*S,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*S,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,g=r*h,_=o*u,m=o*h,f=a*h,w=l*c,x=l*u,v=l*h,M=n.x,b=n.y,S=n.z;return i[0]=(1-(_+f))*M,i[1]=(p+v)*M,i[2]=(g-x)*M,i[3]=0,i[4]=(p-v)*b,i[5]=(1-(d+f))*b,i[6]=(m+w)*b,i[7]=0,i[8]=(g+x)*S,i[9]=(m-w)*S,i[10]=(1-(d+_))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=_r.set(i[0],i[1],i[2]).length(),o=_r.set(i[4],i[5],i[6]).length(),a=_r.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ei.copy(this);let c=1/r,u=1/o,h=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ii,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===No)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ii,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===ii)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===No)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new k,ei=new $e,sg=new k(0,0,0),rg=new k(1,1,1),ps=new k,Fa=new k,Bn=new k,Rd=new $e,Cd=new ct,ri=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},og=0,Id=new k,vr=new ct,zi=new $e,Oa=new k,yo=new k,ag=new k,lg=new ct,Pd=new k(1,0,0),Ld=new k(0,1,0),Dd=new k(0,0,1),Nd={type:"added"},cg={type:"removed"},Mr={type:"childadded",child:null},au={type:"childremoved",child:null},At=class s extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new ri,n=new ct,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ze}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(Pd,e)}rotateY(e){return this.rotateOnAxis(Ld,e)}rotateZ(e){return this.rotateOnAxis(Dd,e)}translateOnAxis(e,t){return Id.copy(e).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pd,e)}translateY(e){return this.translateOnAxis(Ld,e)}translateZ(e){return this.translateOnAxis(Dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(yo,Oa,this.up):zi.lookAt(Oa,yo,this.up),this.quaternion.setFromRotationMatrix(zi),i&&(zi.extractRotation(i.matrixWorld),vr.setFromRotationMatrix(zi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nd),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cg),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nd),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};At.DEFAULT_UP=new k(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new k,Hi=new k,lu=new k,Vi=new k,br=new k,Sr=new k,Ud=new k,cu=new k,uu=new k,hu=new k,du=new ft,fu=new ft,pu=new ft,Wi=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ti.subVectors(e,t),i.cross(ti);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ti.subVectors(i,t),Hi.subVectors(n,t),lu.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Hi),l=ti.dot(lu),c=Hi.dot(Hi),u=Hi.dot(lu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return du.setScalar(0),fu.setScalar(0),pu.setScalar(0),du.fromBufferAttribute(e,t),fu.fromBufferAttribute(e,n),pu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(du,r.x),o.addScaledVector(fu,r.y),o.addScaledVector(pu,r.z),o}static isFrontFacing(e,t,n,i){return ti.subVectors(n,t),Hi.subVectors(e,t),ti.cross(Hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),ti.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;br.subVectors(i,n),Sr.subVectors(r,n),cu.subVectors(e,n);let l=br.dot(cu),c=Sr.dot(cu);if(l<=0&&c<=0)return t.copy(n);uu.subVectors(e,i);let u=br.dot(uu),h=Sr.dot(uu);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(br,o);hu.subVectors(e,r);let p=br.dot(hu),g=Sr.dot(hu);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Sr,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Ud.subVectors(r,i),a=(h-u)/(h-u+(p-g)),t.copy(i).addScaledVector(Ud,a);let f=1/(m+_+d);return o=_*f,a=d*f,t.copy(n).addScaledVector(br,o).addScaledVector(Sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function mu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=oh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=mu(o,r,e+1/3),this.g=mu(o,r,e),this.b=mu(o,r,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=op[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return ot.workingToColorSpace(un.copy(this),e),Math.round(nt(un.r*255,0,255))*65536+Math.round(nt(un.g*255,0,255))*256+Math.round(nt(un.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(un.copy(this),t);let n=un.r,i=un.g,r=un.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=pt){ot.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,i=un.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(Ba);let n=Co(ms.h,Ba.h,t),i=Co(ms.s,Ba.s,t),r=Co(ms.l,Ba.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ge;Ge.NAMES=op;var ug=0,vn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Ns,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ll&&(n.blendSrc=this.blendSrc),this.blendDst!==cl&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mn=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new k,ka=new fe,hg=0,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}};var Fo=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oo=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Zt=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},dg=0,Yn=new $e,gu=new At,Er=new k,kn=new _n,_o=new _n,tn=new k,Et=class s extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ah(e)?Oo:Fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return gu.lookAt(e),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(kn.min,_o.min),kn.expandByPoint(tn),tn.addVectors(kn.max,_o.max),kn.expandByPoint(tn)):(kn.expandByPoint(_o.min),kn.expandByPoint(_o.max))}kn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(e,c),tn.add(Er)),i=Math.max(i,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new k,l[C]=new k;let c=new k,u=new k,h=new k,d=new fe,p=new fe,g=new fe,_=new k,m=new k;function f(C,E,y){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,y),u.sub(c),h.sub(c),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),a[C].add(_),a[E].add(_),a[y].add(_),l[C].add(m),l[E].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,E=w.length;C<E;++C){let y=w[C],R=y.start,U=y.count;for(let H=R,F=R+U;H<F;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let x=new k,v=new k,M=new k,b=new k;function S(C){M.fromBufferAttribute(i,C),b.copy(M);let E=a[C];x.copy(E),x.sub(M.multiplyScalar(M.dot(E))).normalize(),v.crossVectors(b,E);let R=v.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,R)}for(let C=0,E=w.length;C<E;++C){let y=w[C],R=y.start,U=y.count;for(let H=R,F=R+U;H<F;H+=3)S(e.getX(H+0)),S(e.getX(H+1)),S(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new ut(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fd=new $e,Cs=new Ti,za=new Rn,Od=new k,Ha=new k,Va=new k,Ga=new k,xu=new k,Wa=new k,Bd=new k,Xa=new k,Ot=class extends At{constructor(e=new Et,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(xu.fromBufferAttribute(h,e),o?Wa.addScaledVector(xu,u):Wa.addScaledVector(xu.sub(t),u))}t.add(Wa)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(za.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(za,Od)===null||Cs.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(Fd.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Fd),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,M=x;v<M;v+=3){let b=a.getX(v),S=a.getX(v+1),C=a.getX(v+2);i=qa(this,f,e,n,c,u,h,b,S,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let w=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);i=qa(this,o,e,n,c,u,h,w,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,M=x;v<M;v+=3){let b=v,S=v+1,C=v+2;i=qa(this,f,e,n,c,u,h,b,S,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let w=m,x=m+1,v=m+2;i=qa(this,o,e,n,c,u,h,w,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function fg(s,e,t,n,i,r,o,a){let l;if(e.side===bn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===si,a),l===null)return null;Xa.copy(a),Xa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:s}}function qa(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ha),s.getVertexPosition(l,Va),s.getVertexPosition(c,Ga);let u=fg(s,e,t,n,Ha,Va,Ga,Bd);if(u){let h=new k;Wi.getBarycoord(Bd,Ha,Va,Ga,h),i&&(u.uv=Wi.getInterpolatedAttribute(i,a,l,c,h,new fe)),r&&(u.uv1=Wi.getInterpolatedAttribute(r,a,l,c,h,new fe)),o&&(u.normal=Wi.getInterpolatedAttribute(o,a,l,c,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new k,materialIndex:0};Wi.getNormal(Ha,Va,Ga,d.normal),u.face=d,u.barycoord=h}return u}var zr=class s extends Et{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2));function g(_,m,f,w,x,v,M,b,S,C,E){let y=v/S,R=M/C,U=v/2,H=M/2,F=b/2,z=S+1,G=C+1,X=0,V=0,ae=new k;for(let he=0;he<G;he++){let me=he*R-H;for(let Me=0;Me<z;Me++){let ze=Me*y-U;ae[_]=ze*w,ae[m]=me*x,ae[f]=F,c.push(ae.x,ae.y,ae.z),ae[_]=0,ae[m]=0,ae[f]=b>0?1:-1,u.push(ae.x,ae.y,ae.z),h.push(Me/S),h.push(1-he/C),X+=1}}for(let he=0;he<C;he++)for(let me=0;me<S;me++){let Me=d+me+z*he,ze=d+me+z*(he+1),$=d+(me+1)+z*(he+1),W=d+(me+1)+z*he;l.push(Me,ze,W),l.push(ze,$,W),V+=6}a.addGroup(p,V,E),p+=V,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Js(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function hn(s){let e={};for(let t=0;t<s.length;t++){let n=Js(s[t]);for(let i in n)e[i]=n[i]}return e}function pg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function lh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var ap={clone:Js,merge:hn},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Bo=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new k,kd=new fe,zd=new fe,Vt=class extends Bo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,kd,zd),t.subVectors(zd,kd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,wr=1,pl=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(Tr,wr,e,t);i.layers=this.layers,this.add(i);let r=new Vt(Tr,wr,e,t);r.layers=this.layers,this.add(r);let o=new Vt(Tr,wr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(Tr,wr,e,t);a.layers=this.layers,this.add(a);let l=new Vt(Tr,wr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Tr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ko=class extends Jt{constructor(e=[],t=Ys,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ko(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new zr(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:es});r.uniforms.tEquirect.value=t;let o=new Ot(i,r),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=yn),new pl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},zn=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ho=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ul,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new k,_s=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yi=class extends vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ar,vo=new k,Rr=new k,Cr=new k,Ir=new fe,Mo=new fe,lp=new $e,Ya=new k,bo=new k,ja=new k,Hd=new fe,yu=new fe,Vd=new fe,vs=class extends At{constructor(e=new Yi){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ks(t,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new _s(n,3,0,!1)),Ar.setAttribute("uv",new _s(n,2,3,!1))}this.geometry=Ar,this.material=e,this.center=new fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),lp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Ka(Ya.set(-.5,-.5,0),Cr,o,Rr,i,r),Ka(bo.set(.5,-.5,0),Cr,o,Rr,i,r),Ka(ja.set(.5,.5,0),Cr,o,Rr,i,r),Hd.set(0,0),yu.set(1,0),Vd.set(1,1);let a=e.ray.intersectTriangle(Ya,bo,ja,!1,vo);if(a===null&&(Ka(bo.set(-.5,.5,0),Cr,o,Rr,i,r),yu.set(0,1),a=e.ray.intersectTriangle(Ya,ja,bo,!1,vo),a===null))return;let l=e.ray.origin.distanceTo(vo);l<e.near||l>e.far||t.push({distance:l,point:vo.clone(),uv:Wi.getInterpolation(vo,Ya,bo,ja,Hd,yu,Vd,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ka(s,e,t,n,i,r){Ir.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Mo.x=r*Ir.x-i*Ir.y,Mo.y=i*Ir.x+r*Ir.y):Mo.copy(Ir),s.copy(e),s.x+=Mo.x,s.y+=Mo.y,s.applyMatrix4(lp)}var Gd=new k,Wd=new ft,Xd=new ft,yg=new k,qd=new $e,Za=new k,_u=new Rn,Yd=new $e,vu=new Ti,Vo=class extends Ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cu,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_u.copy(this.boundingSphere),_u.applyMatrix4(i),e.ray.intersectsSphere(_u)!==!1&&(Yd.copy(i).invert(),vu.copy(e.ray).applyMatrix4(Yd),!(this.boundingBox!==null&&vu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Wd.fromBufferAttribute(i.attributes.skinIndex,e),Xd.fromBufferAttribute(i.attributes.skinWeight,e),Gd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Xd.getComponent(r);if(o!==0){let a=Wd.getComponent(r);qd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(yg.copy(Gd).applyMatrix4(qd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},zs=class extends Jt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=sn,u=sn,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jd=new $e,_g=new $e,Go=class s{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:_g;jd.multiplyMatrices(a,t[r]),jd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zs(t,e,e,Sn,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vr),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ms=class extends ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new $e,Kd=new $e,Ja=[],Zd=new _n,vg=new $e,So=new Ot,Eo=new Rn,Wo=class extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Zd.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Eo.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Pr),Kd.multiplyMatrices(n,Pr),So.matrixWorld=Kd,So.raycast(e,Ja);for(let o=0,a=Ja.length;o<a;o++){let l=Ja[o];l.instanceId=r,l.object=this,t.push(l)}Ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(i*this.count),i,this.count,jl,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mu=new k,Mg=new k,bg=new Ze,_i=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Mu.subVectors(n,t).cross(Mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Mu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bg.getNormalMatrix(e),i=this.coplanarPoint(Mu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new Rn,Sg=new fe(.5,.5),$a=new k,Gr=class{constructor(e=new _i,t=new _i,n=new _i,i=new _i,r=new _i,o=new _i){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],w=r[12],x=r[13],v=r[14],M=r[15];if(i[0].setComponents(c-o,p-u,f-g,M-w).normalize(),i[1].setComponents(c+o,p+u,f+g,M+w).normalize(),i[2].setComponents(c+a,p+h,f+_,M+x).normalize(),i[3].setComponents(c-a,p-h,f-_,M-x).normalize(),n)i[4].setComponents(l,d,m,v).normalize(),i[5].setComponents(c-l,p-d,f-m,M-v).normalize();else if(i[4].setComponents(c-l,p-d,f-m,M-v).normalize(),t===ii)i[5].setComponents(c+l,p+d,f+m,M+v).normalize();else if(t===No)i[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);let t=Sg.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if($a.x=i.normal.x>0?e.max.x:e.min.x,$a.y=i.normal.y>0?e.max.y:e.min.y,$a.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wr=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new k,xl=new k,Jd=new $e,To=new Ti,Qa=new Rn,bu=new k,$d=new k,Hs=class extends At{constructor(e=new Et,t=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)gl.fromBufferAttribute(t,i-1),xl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gl.distanceTo(xl);e.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(i),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;Jd.copy(i).invert(),To.copy(e.ray).applyMatrix4(Jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let f=u.getX(_),w=u.getX(_+1),x=el(this,e,To,l,f,w,_);x&&t.push(x)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(p),f=el(this,e,To,l,_,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let f=el(this,e,To,l,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){let _=el(this,e,To,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function el(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(gl.fromBufferAttribute(a,i),xl.fromBufferAttribute(a,r),t.distanceSqToSegment(gl,xl,bu,$d)>n)return;bu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(bu);if(!(c<e.near||c>e.far))return{distance:c,point:$d.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Qd=new k,ef=new k,Xo=class extends Hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Qd.fromBufferAttribute(t,i),ef.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qd.distanceTo(ef);e.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qo=class extends Hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},wi=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tf=new $e,Pu=new Ti,tl=new Rn,nl=new k,Cn=class extends At{constructor(e=new Et,t=new wi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(i),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;tf.copy(i).invert(),Pu.copy(e.ray).applyMatrix4(tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,_=p;g<_;g++){let m=c.getX(g);nl.fromBufferAttribute(h,m),nf(nl,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,_=p;g<_;g++)nl.fromBufferAttribute(h,g),nf(nl,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nf(s,e,t,n,i,r,o){let a=Pu.distanceSqToPoint(s);if(a<t){let l=new k;Pu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ai=class extends Jt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yo=class extends Jt{constructor(e,t,n=Ss,i,r,o,a=sn,l=sn,c,u=Ur,h=1){if(u!==Ur&&u!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jo=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,p=(o-u)/d;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new fe:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],r=[],o=[],a=new k,l=new $e;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(nt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xr=class extends Hn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends Xr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,i(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var il=new k,Su=new ch,Eu=new ch,Tu=new ch,_l=class extends Hn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(il.subVectors(i[0],i[1]).add(i[0]),c=il);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(il.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=il),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Su.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,m),Eu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,m),Tu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Eu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Tu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Su.calc(l),Eu.calc(l),Tu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sf(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Eg(s,e){let t=1-s;return t*t*e}function Tg(s,e){return 2*(1-s)*s*e}function wg(s,e){return s*s*e}function Io(s,e,t,n){return Eg(s,e)+Tg(s,t)+wg(s,n)}function Ag(s,e){let t=1-s;return t*t*t*e}function Rg(s,e){let t=1-s;return 3*t*t*s*e}function Cg(s,e){return 3*(1-s)*s*s*e}function Ig(s,e){return s*s*s*e}function Po(s,e,t,n,i){return Ag(s,e)+Rg(s,t)+Cg(s,n)+Ig(s,i)}var Ko=class extends Hn{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Po(e,i.x,r.x,o.x,a.x),Po(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends Hn{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Po(e,i.x,r.x,o.x,a.x),Po(e,i.y,r.y,o.y,a.y),Po(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Hn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Hn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Hn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,i.x,r.x,o.x),Io(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Hn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,i.x,r.x,o.x),Io(e,i.y,r.y,o.y),Io(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(sf(a,l.x,c.x,u.x,h.x),sf(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:_l,CubicBezierCurve:Ko,CubicBezierCurve3:vl,EllipseCurve:Xr,LineCurve:Zo,LineCurve3:Ml,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:bl,SplineCurve:$o}),Sl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Lu[i.type]().fromJSON(i))}return this}},Ai=class extends Sl{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zo(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Jo(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ko(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $o(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Xr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qi=class extends Ai{constructor(e){super(e),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ai().fromJSON(i))}return this}};function Pg(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=cp(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Fg(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=t;d<i;d+=t){let p=s[d],g=s[d+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Qo(r,o,t,a,l,c,0),o}function cp(s,e,t,n,i){let r;if(i===Yg(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=rf(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=rf(o/n|0,s[o],s[o+1],r);return r&&qr(r,r.next)&&(ta(r),r=r.next),r}function Vs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(qr(t,t.next)||Lt(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Hg(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Dg(s,n,i,r):Lg(s)){e.push(l.i,s.i,c.i),ta(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Ng(Vs(s),e),Qo(s,e,t,n,i,r,2)):o===2&&Ug(s,e,t,n,i,r):Qo(Vs(s),e,t,n,i,r,1);break}}}function Lg(s){let e=s.prev,t=s,n=s.next;if(Lt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),d=Math.max(i,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&Ao(i,a,r,l,o,c,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dg(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Lt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(u,h,d),_=Math.max(a,l,c),m=Math.max(u,h,d),f=Du(p,g,e,t,n),w=Du(_,m,e,t,n),x=s.prevZ,v=s.nextZ;for(;x&&x.z>=f&&v&&v.z<=w;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ao(a,u,l,h,c,d,x.x,x.y)&&Lt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ao(a,u,l,h,c,d,v.x,v.y)&&Lt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ao(a,u,l,h,c,d,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ao(a,u,l,h,c,d,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ng(s,e){let t=s;do{let n=t.prev,i=t.next.next;!qr(n,i)&&hp(n,t,t.next,i)&&ea(n,i)&&ea(i,n)&&(e.push(n.i,t.i,i.i),ta(t),ta(t.next),t=s=i),t=t.next}while(t!==s);return Vs(t)}function Ug(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wg(o,a)){let l=dp(o,a);o=Vs(o,o.next),l=Vs(l,l.next),Qo(o,e,t,n,i,r,0),Qo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Fg(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=cp(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Gg(c))}i.sort(Og);for(let r=0;r<i.length;r++)t=Bg(i[r],t);return t}function Og(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Bg(s,e){let t=kg(s,e);if(!t)return e;let n=dp(t,s);return Vs(n,n.next),Vs(t,t.next)}function kg(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(qr(s,t))return t;do{if(qr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&up(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);ea(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&zg(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function zg(s,e){return Lt(s.prev,s,e.prev)<0&&Lt(e.next,s,s.next)<0}function Hg(s,e,t,n){let i=s;do i.z===0&&(i.z=Du(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Vg(i)}function Vg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Du(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Gg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function up(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ao(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&up(s,e,t,n,i,r,o,a)}function Wg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Xg(s,e)&&(ea(s,e)&&ea(e,s)&&qg(s,e)&&(Lt(s.prev,s,e.prev)||Lt(s,e.prev,e))||qr(s,e)&&Lt(s.prev,s,s.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function qr(s,e){return s.x===e.x&&s.y===e.y}function hp(s,e,t,n){let i=rl(Lt(s,e,t)),r=rl(Lt(s,e,n)),o=rl(Lt(t,n,s)),a=rl(Lt(t,n,e));return!!(i!==r&&o!==a||i===0&&sl(s,t,e)||r===0&&sl(s,n,e)||o===0&&sl(t,s,n)||a===0&&sl(t,e,n))}function sl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function rl(s){return s>0?1:s<0?-1:0}function Xg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&hp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ea(s,e){return Lt(s.prev,s,s.next)<0?Lt(s,e,s.next)>=0&&Lt(s,s.prev,e)>=0:Lt(s,e,s.prev)<0||Lt(s,s.next,e)<0}function qg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function dp(s,e){let t=Nu(s.i,s.x,s.y),n=Nu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rf(s,e,t,n){let i=Nu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ta(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Nu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Uu=class{static triangulate(e,t,n=2){return Pg(e,t,n)}},Mi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];of(e),af(n,e);let o=e.length;t.forEach(of);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,af(n,t[l]);let a=Uu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function of(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function af(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var na=class s extends Et{constructor(e=new qi([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:jg,x,v=!1,M,b,S,C;f&&(x=f.getSpacedPoints(u),v=!0,d=!1,M=f.computeFrenetFrames(u,!1),b=new k,S=new k,C=new k),d||(m=0,p=0,g=0,_=0);let E=a.extractPoints(c),y=E.shape,R=E.holes;if(!Mi.isClockWise(y)){y=y.reverse();for(let q=0,j=R.length;q<j;q++){let te=R[q];Mi.isClockWise(te)&&(R[q]=te.reverse())}}function H(q){let te=10000000000000001e-36,Q=q[0];for(let P=1;P<=q.length;P++){let L=P%q.length,ie=q[L],be=ie.x-Q.x,Re=ie.y-Q.y,O=be*be+Re*Re,T=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(Q.x),Math.abs(Q.y)),J=te*T*T;if(O<=J){q.splice(L,1),P--;continue}Q=ie}}H(y),R.forEach(H);let F=R.length,z=y;for(let q=0;q<F;q++){let j=R[q];y=y.concat(j)}function G(q,j,te){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(j,te)}let X=y.length;function V(q,j,te){let Q,P,L,ie=q.x-j.x,be=q.y-j.y,Re=te.x-q.x,O=te.y-q.y,T=ie*ie+be*be,J=ie*O-be*Re;if(Math.abs(J)>Number.EPSILON){let se=Math.sqrt(T),pe=Math.sqrt(Re*Re+O*O),re=j.x-be/se,Se=j.y+ie/se,xe=te.x-O/pe,Pe=te.y+Re/pe,we=((xe-re)*O-(Pe-Se)*Re)/(ie*O-be*Re);Q=re+ie*we-q.x,P=Se+be*we-q.y;let ye=Q*Q+P*P;if(ye<=2)return new fe(Q,P);L=Math.sqrt(ye/2)}else{let se=!1;ie>Number.EPSILON?Re>Number.EPSILON&&(se=!0):ie<-Number.EPSILON?Re<-Number.EPSILON&&(se=!0):Math.sign(be)===Math.sign(O)&&(se=!0),se?(Q=-be,P=ie,L=Math.sqrt(T)):(Q=ie,P=be,L=Math.sqrt(T/2))}return new fe(Q/L,P/L)}let ae=[];for(let q=0,j=z.length,te=j-1,Q=q+1;q<j;q++,te++,Q++)te===j&&(te=0),Q===j&&(Q=0),ae[q]=V(z[q],z[te],z[Q]);let he=[],me,Me=ae.concat();for(let q=0,j=F;q<j;q++){let te=R[q];me=[];for(let Q=0,P=te.length,L=P-1,ie=Q+1;Q<P;Q++,L++,ie++)L===P&&(L=0),ie===P&&(ie=0),me[Q]=V(te[Q],te[L],te[ie]);he.push(me),Me=Me.concat(me)}let ze;if(m===0)ze=Mi.triangulateShape(z,R);else{let q=[],j=[];for(let te=0;te<m;te++){let Q=te/m,P=p*Math.cos(Q*Math.PI/2),L=g*Math.sin(Q*Math.PI/2)+_;for(let ie=0,be=z.length;ie<be;ie++){let Re=G(z[ie],ae[ie],L);le(Re.x,Re.y,-P),Q===0&&q.push(Re)}for(let ie=0,be=F;ie<be;ie++){let Re=R[ie];me=he[ie];let O=[];for(let T=0,J=Re.length;T<J;T++){let se=G(Re[T],me[T],L);le(se.x,se.y,-P),Q===0&&O.push(se)}Q===0&&j.push(O)}}ze=Mi.triangulateShape(q,j)}let $=ze.length,W=g+_;for(let q=0;q<X;q++){let j=d?G(y[q],Me[q],W):y[q];v?(S.copy(M.normals[0]).multiplyScalar(j.x),b.copy(M.binormals[0]).multiplyScalar(j.y),C.copy(x[0]).add(S).add(b),le(C.x,C.y,C.z)):le(j.x,j.y,0)}for(let q=1;q<=u;q++)for(let j=0;j<X;j++){let te=d?G(y[j],Me[j],W):y[j];v?(S.copy(M.normals[q]).multiplyScalar(te.x),b.copy(M.binormals[q]).multiplyScalar(te.y),C.copy(x[q]).add(S).add(b),le(C.x,C.y,C.z)):le(te.x,te.y,h/u*q)}for(let q=m-1;q>=0;q--){let j=q/m,te=p*Math.cos(j*Math.PI/2),Q=g*Math.sin(j*Math.PI/2)+_;for(let P=0,L=z.length;P<L;P++){let ie=G(z[P],ae[P],Q);le(ie.x,ie.y,h+te)}for(let P=0,L=R.length;P<L;P++){let ie=R[P];me=he[P];for(let be=0,Re=ie.length;be<Re;be++){let O=G(ie[be],me[be],Q);v?le(O.x,O.y+x[u-1].y,x[u-1].x+te):le(O.x,O.y,h+te)}}}I(),A();function I(){let q=i.length/3;if(d){let j=0,te=X*j;for(let Q=0;Q<$;Q++){let P=ze[Q];Z(P[2]+te,P[1]+te,P[0]+te)}j=u+m*2,te=X*j;for(let Q=0;Q<$;Q++){let P=ze[Q];Z(P[0]+te,P[1]+te,P[2]+te)}}else{for(let j=0;j<$;j++){let te=ze[j];Z(te[2],te[1],te[0])}for(let j=0;j<$;j++){let te=ze[j];Z(te[0]+X*u,te[1]+X*u,te[2]+X*u)}}n.addGroup(q,i.length/3-q,0)}function A(){let q=i.length/3,j=0;K(z,j),j+=z.length;for(let te=0,Q=R.length;te<Q;te++){let P=R[te];K(P,j),j+=P.length}n.addGroup(q,i.length/3-q,1)}function K(q,j){let te=q.length;for(;--te>=0;){let Q=te,P=te-1;P<0&&(P=q.length-1);for(let L=0,ie=u+m*2;L<ie;L++){let be=X*L,Re=X*(L+1),O=j+Q+be,T=j+P+be,J=j+P+Re,se=j+Q+Re;oe(O,T,J,se)}}}function le(q,j,te){l.push(q),l.push(j),l.push(te)}function Z(q,j,te){_e(q),_e(j),_e(te);let Q=i.length/3,P=w.generateTopUV(n,i,Q-3,Q-2,Q-1);B(P[0]),B(P[1]),B(P[2])}function oe(q,j,te,Q){_e(q),_e(j),_e(Q),_e(j),_e(te),_e(Q);let P=i.length/3,L=w.generateSideWallUV(n,i,P-6,P-3,P-2,P-1);B(L[0]),B(L[1]),B(L[3]),B(L[1]),B(L[2]),B(L[3])}function _e(q){i.push(l[q*3+0]),i.push(l[q*3+1]),i.push(l[q*3+2])}function B(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Lu[i.type]().fromJSON(i)),new s(n,e.options)}},jg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new fe(r,o),new fe(a,l),new fe(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],p=e[i*3+1],g=e[i*3+2],_=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-h),new fe(d,1-g),new fe(_,1-f)]:[new fe(a,1-l),new fe(u,1-h),new fe(p,1-g),new fe(m,1-f)]}};function Kg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ji=class s extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){let w=f*d-o;for(let x=0;x<c;x++){let v=x*h-r;g.push(v,-w,0),_.push(0,0,1),m.push(x/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<a;w++){let x=w+c*f,v=w+c*(f+1),M=w+1+c*(f+1),b=w+1+c*f;p.push(x,v,b),p.push(v,M,b)}this.setIndex(p),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ki=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends Ki{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var El=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ol(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Zg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Jg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function lf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function fp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wl=class extends Zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ls,endingEnd:Ls}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ds:r=e,a=2*t-n;break;case Lo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ds:o=e,l=2*n-t;break;case Lo:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,w=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let M=0;M!==a;++M)r[M]=f*o[u+M]+w*o[c+M]+x*o[l+M]+v*o[h+M];return r}},ia=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Al=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ol(t,this.TimeBufferType),this.values=ol(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ol(e.times,Array),values:ol(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Zg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===al,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[d+g]||_!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Os;var Ji=class extends Pn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Fs;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};sa.prototype.ValueTypeName="color";var Ri=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};Ri.prototype.ValueTypeName="number";var Rl=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)ct.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ci=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Pn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Fs;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};Ii.prototype.ValueTypeName="vector";var Gs=class{constructor(e="",t=-1,n=[],i=wc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Qg(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Jg(l);l=lf(l,1,u),c=lf(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,p,g,_){if(p.length!==0){let m=[],f=[];fp(p,m,f,g),m.length!==0&&_.push(new h(d,m,f))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)p[d[g].morphTargets[_]]=-1;for(let _ in p){let m=[],f=[];for(let w=0;w!==d[g].morphTargets.length;++w){let x=d[g];m.push(x.time),f.push(x.morphTarget===_?1:0)}i.push(new Ri(".morphTargetInfluence["+_+"]",m,f))}l=p.length*o}else{let p=".bones["+t[h].name+"]";n(Ii,p+".position",d,"pos",i),n(Ci,p+".quaternion",d,"rot",i),n(Ii,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $g(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return sa;case"quaternion":return Ci;case"bool":case"boolean":return Ji;case"string":return $i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Qg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$g(s.type);if(s.times===void 0){let t=[],n=[];fp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var bi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Cl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pp=new Cl,Kn=class{constructor(e){this.manager=e!==void 0?e:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},Fu=class extends Error{constructor(e,t){super(e),this.response=t}},bs=class extends Kn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:i});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Gi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,_=0,m=new ReadableStream({start(f){w();function w(){h.read().then(({done:x,value:v})=>{if(x)f.close();else{_+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let b=0,S=u.length;b<S;b++){let C=u[b];C.onProgress&&C.onProgress(M)}f.enqueue(v),w()}},x=>{f.error(x)})}}});return new Response(m)}else throw new Fu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{bi.add(`file:${e}`,c);let u=Gi[e];delete Gi[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Gi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=new WeakMap,Il=class extends Kn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Lr.get(o);h===void 0&&(h=[],Lr.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=Fr("img");function l(){u(),t&&t(this);let h=Lr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Lr.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),bi.remove(`image:${e}`);let d=Lr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}Lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ra=class extends Kn{constructor(e){super(e)}load(e,t,n,i){let r=new Jt,o=new Il(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ws=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xs=class extends Ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wu=new $e,cf=new k,uf=new k,oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ou=class extends oa{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},aa=class extends Ws{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},hf=new $e,wo=new k,Au=new k,Bu=class extends oa{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(wo),Au.copy(n.position),Au.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Au),n.updateMatrixWorld(),i.makeTranslation(-wo.x,-wo.y,-wo.z),hf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hf,n.coordinateSystem,n.reversedDepth)}},la=class extends Ws{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},qs=class extends Bo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ku=class extends oa{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pi=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ru=new WeakMap,ca=class extends Kn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Ru.has(o)===!0)i&&i(Ru.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ru.set(l,c),bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ll=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){ct.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;ct.multiplyQuaternionsFlat(e,o,e,t,e,n),ct.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},uh="\\[\\]\\.:\\/",e0=new RegExp("["+uh+"]","g"),hh="[^"+uh+"]",t0="[^"+uh.replace("\\.","")+"]",n0=/((?:WC+[\/:])*)/.source.replace("WC",hh),i0=/(WCOD+)?/.source.replace("WCOD",t0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),r0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),o0=new RegExp("^"+n0+i0+s0+r0+"$"),a0=["material","materials","bones","map"],zu=class{constructor(e,t,n){let i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(e){let t=o0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);a0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=zu;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Ls,endingEnd:Ls};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Xf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Yf:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case wc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===qf;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Wf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ds,i.endingEnd=Ds):(e?i.endingStart=this.zeroSlopeAtStart?Ds:Ls:i.endingStart=Lo,t?i.endingEnd=this.zeroSlopeAtEnd?Ds:Ls:i.endingEnd=Lo)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},l0=new Float32Array(1),ua=class extends Si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=i[h],p=d.name,g=u[p];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}let _=t&&t._propertyBindings[h].binding.parsedPath;g=new Ll(bt.create(n,p,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ia(new Float32Array(2),new Float32Array(2),1,l0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Gs.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=wc),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Dl(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Gs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var df=new $e,ha=class{constructor(e,t,n=0,i=1/0){this.ray=new Ti(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return df.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(e,t=!0,n=[]){return Hu(e,this,n,t),n.sort(ff),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Hu(e[i],this,n,t);return n.sort(ff),n}};function ff(s,e){return s.distance-e.distance}function Hu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Hu(r[o],e,t,!0)}}var pf=new fe,da=class{constructor(e=new fe(1/0,1/0),t=new fe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pf.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pf).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var li=class{constructor(){this.type="ShapePath",this.color=new Ge,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ai,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(f){let w=[];for(let x=0,v=f.length;x<v;x++){let M=f[x],b=new qi;b.curves=M.curves,w.push(b)}return w}function n(f,w){let x=w.length,v=!1;for(let M=x-1,b=0;b<x;M=b++){let S=w[M],C=w[b],E=C.x-S.x,y=C.y-S.y;if(Math.abs(y)>Number.EPSILON){if(y<0&&(S=w[b],E=-E,C=w[M],y=-y),f.y<S.y||f.y>C.y)continue;if(f.y===S.y){if(f.x===S.x)return!0}else{let R=y*(f.x-S.x)-E*(f.y-S.y);if(R===0)return!0;if(R<0)continue;v=!v}}else{if(f.y!==S.y)continue;if(C.x<=f.x&&f.x<=S.x||S.x<=f.x&&f.x<=C.x)return!0}}return v}let i=Mi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new qi,l.curves=a.curves,c.push(l),c;let u=!i(r[0].getPoints());u=e?!u:u;let h=[],d=[],p=[],g=0,_;d[g]=void 0,p[g]=[];for(let f=0,w=r.length;f<w;f++)a=r[f],_=a.getPoints(),o=i(_),o=e?!o:o,o?(!u&&d[g]&&g++,d[g]={s:new qi,p:_},d[g].s.curves=a.curves,u&&g++,p[g]=[]):p[g].push({h:a,p:_[0]});if(!d[0])return t(r);if(d.length>1){let f=!1,w=0;for(let x=0,v=d.length;x<v;x++)h[x]=[];for(let x=0,v=d.length;x<v;x++){let M=p[x];for(let b=0;b<M.length;b++){let S=M[b],C=!0;for(let E=0;E<d.length;E++)n(S.p,d[E].p)&&(x!==E&&w++,C?(C=!1,h[E].push(S)):f=!0);C&&h[x].push(S)}}w>0&&f===!1&&(p=h)}let m;for(let f=0,w=d.length;f<w;f++){l=d[f].s,c.push(l),m=p[f];for(let x=0,v=m.length;x<v;x++)l.holes.push(m[x].h)}return c}};function dh(s,e,t,n){let i=c0(n);switch(t){case Qu:return s*e;case jl:return s*e/i.components*i.byteLength;case Kl:return s*e/i.components*i.byteLength;case th:return s*e*2/i.components*i.byteLength;case Zl:return s*e*2/i.components*i.byteLength;case eh:return s*e*3/i.components*i.byteLength;case Sn:return s*e*4/i.components*i.byteLength;case Jl:return s*e*4/i.components*i.byteLength;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ga:case xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(s,16)*Math.max(e,8)/4;case $l:case ec:return Math.max(s,8)*Math.max(e,8)/2;case nc:case ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _c:case vc:case Mc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case bc:case Sc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ec:case Tc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c0(s){switch(s){case ui:case Ku:return{byteLength:1,components:1};case jr:case Zu:case Kr:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case Ss:case Xl:case Dn:return{byteLength:4,components:1};case Ju:case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function h0(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let _=h[p];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,p0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,T0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,w0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,U0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,F0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,O0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,sx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ux=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,yy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_y=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ty=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ly=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ny=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,By=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:d0,alphahash_pars_fragment:f0,alphamap_fragment:p0,alphamap_pars_fragment:m0,alphatest_fragment:g0,alphatest_pars_fragment:x0,aomap_fragment:y0,aomap_pars_fragment:_0,batching_pars_vertex:v0,batching_vertex:M0,begin_vertex:b0,beginnormal_vertex:S0,bsdfs:E0,iridescence_fragment:T0,bumpmap_pars_fragment:w0,clipping_planes_fragment:A0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:I0,color_fragment:P0,color_pars_fragment:L0,color_pars_vertex:D0,color_vertex:N0,common:U0,cube_uv_reflection_fragment:F0,defaultnormal_vertex:O0,displacementmap_pars_vertex:B0,displacementmap_vertex:k0,emissivemap_fragment:z0,emissivemap_pars_fragment:H0,colorspace_fragment:V0,colorspace_pars_fragment:G0,envmap_fragment:W0,envmap_common_pars_fragment:X0,envmap_pars_fragment:q0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:sx,envmap_vertex:j0,fog_vertex:K0,fog_pars_vertex:Z0,fog_fragment:J0,fog_pars_fragment:$0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:ex,lights_lambert_fragment:tx,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ox,lights_phong_fragment:ax,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:ux,lights_fragment_begin:hx,lights_fragment_maps:dx,lights_fragment_end:fx,logdepthbuf_fragment:px,logdepthbuf_pars_fragment:mx,logdepthbuf_pars_vertex:gx,logdepthbuf_vertex:xx,map_fragment:yx,map_pars_fragment:_x,map_particle_fragment:vx,map_particle_pars_fragment:Mx,metalnessmap_fragment:bx,metalnessmap_pars_fragment:Sx,morphinstance_vertex:Ex,morphcolor_vertex:Tx,morphnormal_vertex:wx,morphtarget_pars_vertex:Ax,morphtarget_vertex:Rx,normal_fragment_begin:Cx,normal_fragment_maps:Ix,normal_pars_fragment:Px,normal_pars_vertex:Lx,normal_vertex:Dx,normalmap_pars_fragment:Nx,clearcoat_normal_fragment_begin:Ux,clearcoat_normal_fragment_maps:Fx,clearcoat_pars_fragment:Ox,iridescence_pars_fragment:Bx,opaque_fragment:kx,packing:zx,premultiplied_alpha_fragment:Hx,project_vertex:Vx,dithering_fragment:Gx,dithering_pars_fragment:Wx,roughnessmap_fragment:Xx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:jx,shadowmap_vertex:Kx,shadowmask_pars_fragment:Zx,skinbase_vertex:Jx,skinning_pars_vertex:$x,skinning_vertex:Qx,skinnormal_vertex:ey,specularmap_fragment:ty,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:uy,background_vert:hy,background_frag:dy,backgroundCube_vert:fy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:xy,depth_frag:yy,distanceRGBA_vert:_y,distanceRGBA_frag:vy,equirect_vert:My,equirect_frag:by,linedashed_vert:Sy,linedashed_frag:Ey,meshbasic_vert:Ty,meshbasic_frag:wy,meshlambert_vert:Ay,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Iy,meshnormal_vert:Py,meshnormal_frag:Ly,meshphong_vert:Dy,meshphong_frag:Ny,meshphysical_vert:Uy,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:ky,points_frag:zy,shadow_vert:Hy,shadow_frag:Vy,sprite_vert:Gy,sprite_frag:Wy},De={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Di={basic:{uniforms:hn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:hn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:hn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:hn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:hn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ge(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:hn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:hn([De.points,De.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:hn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:hn([De.common,De.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:hn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:hn([De.sprite,De.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:hn([De.common,De.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:hn([De.lights,De.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Di.physical={uniforms:hn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Ac={r:0,b:0,g:0},$s=new ri,Xy=new $e;function qy(s,e,t,n,i,r,o){let a=new Ge(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1,M=g(x);M===null?f(a,l):M&&M.isColor&&(f(M,1),v=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===fa)?(u===void 0&&(u=new Ot(new zr(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Js(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),$s.copy(v.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler($s)),u.material.toneMapped=ot.getTransfer(M.colorSpace)!==_t,(h!==M||d!==M.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,p=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ot(new ji(2,2),new oi({name:"BackgroundMaterial",uniforms:Js(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ot.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,p=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,v){x.getRGB(Ac,lh(s)),n.buffers.color.setClear(Ac.r,Ac.g,Ac.b,v,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(a,l)},render:_,addToRenderList:m,dispose:w}}function Yy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(y,R,U,H,F){let z=!1,G=h(H,U,R);r!==G&&(r=G,c(r.object)),z=p(y,H,U,F),z&&g(y,H,U,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(y,R,U,H),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function h(y,R,U){let H=U.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let z=F[R.id];z===void 0&&(z={},F[R.id]=z);let G=z[H];return G===void 0&&(G=d(l()),z[H]=G),G}function d(y){let R=[],U=[],H=[];for(let F=0;F<t;F++)R[F]=0,U[F]=0,H[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:H,object:y,attributes:{},index:null}}function p(y,R,U,H){let F=r.attributes,z=R.attributes,G=0,X=U.getAttributes();for(let V in X)if(X[V].location>=0){let he=F[V],me=z[V];if(me===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(me=y.instanceColor)),he===void 0||he.attribute!==me||me&&he.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function g(y,R,U,H){let F={},z=R.attributes,G=0,X=U.getAttributes();for(let V in X)if(X[V].location>=0){let he=z[V];he===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));let me={};me.attribute=he,he&&he.data&&(me.data=he.data),F[V]=me,G++}r.attributes=F,r.attributesNum=G,r.index=H}function _(){let y=r.newAttributes;for(let R=0,U=y.length;R<U;R++)y[R]=0}function m(y){f(y,0)}function f(y,R){let U=r.newAttributes,H=r.enabledAttributes,F=r.attributeDivisors;U[y]=1,H[y]===0&&(s.enableVertexAttribArray(y),H[y]=1),F[y]!==R&&(s.vertexAttribDivisor(y,R),F[y]=R)}function w(){let y=r.newAttributes,R=r.enabledAttributes;for(let U=0,H=R.length;U<H;U++)R[U]!==y[U]&&(s.disableVertexAttribArray(U),R[U]=0)}function x(y,R,U,H,F,z,G){G===!0?s.vertexAttribIPointer(y,R,U,F,z):s.vertexAttribPointer(y,R,U,H,F,z)}function v(y,R,U,H){_();let F=H.attributes,z=U.getAttributes(),G=R.defaultAttributeValues;for(let X in z){let V=z[X];if(V.location>=0){let ae=F[X];if(ae===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),ae!==void 0){let he=ae.normalized,me=ae.itemSize,Me=e.get(ae);if(Me===void 0)continue;let ze=Me.buffer,$=Me.type,W=Me.bytesPerElement,I=$===s.INT||$===s.UNSIGNED_INT||ae.gpuType===Xl;if(ae.isInterleavedBufferAttribute){let A=ae.data,K=A.stride,le=ae.offset;if(A.isInstancedInterleavedBuffer){for(let Z=0;Z<V.locationSize;Z++)f(V.location+Z,A.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let Z=0;Z<V.locationSize;Z++)x(V.location+Z,me/V.locationSize,$,he,K*W,(le+me/V.locationSize*Z)*W,I)}else{if(ae.isInstancedBufferAttribute){for(let A=0;A<V.locationSize;A++)f(V.location+A,ae.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let A=0;A<V.locationSize;A++)m(V.location+A);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let A=0;A<V.locationSize;A++)x(V.location+A,me/V.locationSize,$,he,me*W,me/V.locationSize*A*W,I)}}else if(G!==void 0){let he=G[X];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(V.location,he);break;case 3:s.vertexAttrib3fv(V.location,he);break;case 4:s.vertexAttrib4fv(V.location,he);break;default:s.vertexAttrib1fv(V.location,he)}}}}w()}function M(){C();for(let y in n){let R=n[y];for(let U in R){let H=R[U];for(let F in H)u(H[F].object),delete H[F];delete R[U]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let U in R){let H=R[U];for(let F in H)u(H[F].object),delete H[F];delete R[U]}delete n[y.id]}function S(y){for(let R in n){let U=n[R];if(U[y.id]===void 0)continue;let H=U[y.id];for(let F in H)u(H[F].object),delete H[F];delete U[y.id]}}function C(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function jy(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ky(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Sn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let C=S===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==ui&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Dn&&!C)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:M,maxSamples:b}}function Zy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new _i,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let w=r?0:n,x=w*4,v=f.clippingState||null;l.value=v,v=u(g,d,x,p);for(let M=0;M!==x;++M)v[M]=t[M];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,v=p;x!==_;++x,v+=4)o.copy(h[x]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Jy(s){let e=new WeakMap;function t(o,a){return a===Ks?o.mapping=Ys:a===Gl&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ks||a===Gl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ml(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var eo=4,mp=[.125,.215,.35,.446,.526,.582],tr=20,fh=new qs,gp=new Ge,ph=null,mh=0,gh=0,xh=!1,er=(1+Math.sqrt(5))/2,Qr=1/er,xp=[new k(-er,Qr,0),new k(er,Qr,0),new k(-Qr,0,er),new k(Qr,0,er),new k(0,er,-Qr),new k(0,er,Qr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],$y=new k,no=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=$y}=r;ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ph,mh,gh),this._renderer.xr.enabled=xh,e.scissorTest=!1,Rc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Kr,format:Sn,colorSpace:rn,depthBuffer:!1},i=yp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qy(r)),this._blurMaterial=e_(r,e,t)}return i}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,fh)}_sceneToCubeUV(e,t,n,i,r){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(gp),h.toneMapping=ts,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let _=new Mn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),m=new Ot(new zr,_),f=!1,w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,f=!0):(_.color.copy(gp),f=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));let M=this._cubeSize;Rc(i,v*M,x>2?M:0,M,M),h.setRenderTarget(i),f&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ys||e.mapping===js;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_p());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Rc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,fh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xp[(i-r-1)%xp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ot(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*tr-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):tr;m>tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tr}`);let f=[],w=0;for(let S=0;S<tr;++S){let C=S/_,E=Math.exp(-C*C/2);f.push(E),S===0?w+=E:S<m&&(w+=2*E)}for(let S=0;S<f.length;S++)f[S]=f[S]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let v=this._sizeLods[i],M=3*v*(i>x-eo?i-x+eo:0),b=4*(this._cubeSize-v);Rc(t,M,b,3*v,2*v),l.setRenderTarget(t),l.render(h,fh)}};function Qy(s){let e=[],t=[],n=[],i=s,r=s-eo+1+mp.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-eo?l=mp[o-s+eo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,w=new Float32Array(_*g*p),x=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let b=0;b<p;b++){let S=b%3*2/3-1,C=b>2?0:-1,E=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];w.set(E,_*g*b),x.set(d,m*g*b);let y=[b,b,b,b,b,b];v.set(y,f*g*b)}let M=new Et;M.setAttribute("position",new ut(w,_)),M.setAttribute("uv",new ut(x,m)),M.setAttribute("faceIndex",new ut(v,f)),e.push(M),i>eo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yp(s,e,t){let n=new Ei(s,e,t);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function e_(s,e,t){let n=new Float32Array(tr),i=new k(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function _p(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function vp(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Ah(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function t_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ks||l===Gl,u=l===Ys||l===js;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new no(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new no(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function n_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function i_(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],s.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,g=h.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let x=0,v=w.length;x<v;x+=3){let M=w[x+0],b=w[x+1],S=w[x+2];d.push(M,b,b,S,S,M)}}else if(g!==void 0){let w=g.array;_=g.version;for(let x=0,v=w.length/3-1;x<v;x+=3){let M=x+0,b=x+1,S=x+2;d.push(M,b,b,S,S,M)}}else return;let m=new(ah(d)?Oo:Fo)(d,1);m.version=_;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function s_(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function h(d,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*_[w];t.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function r_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function o_(s,e,t){let n=new WeakMap,i=new ft;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let E=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*M*4*h),S=new Uo(b,v,M,h);S.type=Dn,S.needsUpdate=!0;let C=x*4;for(let y=0;y<h;y++){let R=m[y],U=f[y],H=w[y],F=v*M*4*y;for(let z=0;z<R.count;z++){let G=z*C;p===!0&&(i.fromBufferAttribute(R,z),b[F+G+0]=i.x,b[F+G+1]=i.y,b[F+G+2]=i.z,b[F+G+3]=0),g===!0&&(i.fromBufferAttribute(U,z),b[F+G+4]=i.x,b[F+G+5]=i.y,b[F+G+6]=i.z,b[F+G+7]=0),_===!0&&(i.fromBufferAttribute(H,z),b[F+G+8]=i.x,b[F+G+9]=i.y,b[F+G+10]=i.z,b[F+G+11]=H.itemSize===4?i.w:1)}}d={count:h,texture:S,size:new fe(v,M)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function a_(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var kp=new Jt,Mp=new Yo(1,1),zp=new Uo,Hp=new fl,Vp=new ko,bp=[],Sp=[],Ep=new Float32Array(16),Tp=new Float32Array(9),wp=new Float32Array(4);function io(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=bp[i];if(r===void 0&&(r=new Float32Array(i),bp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function $t(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Pc(s,e){let t=Sp[e];t===void 0&&(t=new Int32Array(e),Sp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function l_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function c_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2fv(this.addr,e),Qt(t,e)}}function u_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;s.uniform3fv(this.addr,e),Qt(t,e)}}function h_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4fv(this.addr,e),Qt(t,e)}}function d_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;wp.set(n),s.uniformMatrix2fv(this.addr,!1,wp),Qt(t,n)}}function f_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Tp.set(n),s.uniformMatrix3fv(this.addr,!1,Tp),Qt(t,n)}}function p_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Ep.set(n),s.uniformMatrix4fv(this.addr,!1,Ep),Qt(t,n)}}function m_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function g_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2iv(this.addr,e),Qt(t,e)}}function x_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3iv(this.addr,e),Qt(t,e)}}function y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4iv(this.addr,e),Qt(t,e)}}function __(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function v_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2uiv(this.addr,e),Qt(t,e)}}function M_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3uiv(this.addr,e),Qt(t,e)}}function b_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4uiv(this.addr,e),Qt(t,e)}}function S_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Mp.compareFunction=sh,r=Mp):r=kp,t.setTexture2D(e||r,i)}function E_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hp,i)}function T_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Vp,i)}function w_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zp,i)}function A_(s){switch(s){case 5126:return l_;case 35664:return c_;case 35665:return u_;case 35666:return h_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return __;case 36294:return v_;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return w_}}function R_(s,e){s.uniform1fv(this.addr,e)}function C_(s,e){let t=io(e,this.size,2);s.uniform2fv(this.addr,t)}function I_(s,e){let t=io(e,this.size,3);s.uniform3fv(this.addr,t)}function P_(s,e){let t=io(e,this.size,4);s.uniform4fv(this.addr,t)}function L_(s,e){let t=io(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function D_(s,e){let t=io(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function N_(s,e){let t=io(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function U_(s,e){s.uniform1iv(this.addr,e)}function F_(s,e){s.uniform2iv(this.addr,e)}function O_(s,e){s.uniform3iv(this.addr,e)}function B_(s,e){s.uniform4iv(this.addr,e)}function k_(s,e){s.uniform1uiv(this.addr,e)}function z_(s,e){s.uniform2uiv(this.addr,e)}function H_(s,e){s.uniform3uiv(this.addr,e)}function V_(s,e){s.uniform4uiv(this.addr,e)}function G_(s,e,t){let n=this.cache,i=e.length,r=Pc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||kp,r[o])}function W_(s,e,t){let n=this.cache,i=e.length,r=Pc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Hp,r[o])}function X_(s,e,t){let n=this.cache,i=e.length,r=Pc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Vp,r[o])}function q_(s,e,t){let n=this.cache,i=e.length,r=Pc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||zp,r[o])}function Y_(s){switch(s){case 5126:return R_;case 35664:return C_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return k_;case 36294:return z_;case 36295:return H_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=A_(t.type)}},vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y_(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Ap(s,e){s.seq.push(e),s.map[e.id]=e}function j_(s,e,t){let n=s.name,i=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),o=yh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ap(t,c===void 0?new _h(a,s,e):new vh(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Mh(a),Ap(t,h)),t=h}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);j_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Rp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var K_=37297,Z_=0;function J_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Cp=new Ze;function $_(s){ot._getMatrix(Cp,ot.workingColorSpace,s);let e=`mat3( ${Cp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case Do:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ip(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+J_(s.getShaderSource(e),a)}else return r}function Q_(s,e){let t=$_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ev(s,e){let t;switch(e){case Of:t="Linear";break;case Bf:t="Reinhard";break;case kf:t="Cineon";break;case Vl:t="ACESFilmic";break;case Hf:t="AgX";break;case Vf:t="Neutral";break;case zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new k;function tv(){ot.getLuminanceCoefficients(Cc);let s=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function iv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function _a(s){return s!==""}function Pp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(s){return s.replace(rv,av)}var ov=new Map;function av(s,e){let t=et[e];if(t===void 0){let n=ov.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bh(t)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(s){return s.replace(lv,cv)}function cv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Np(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function uv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Gu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function hv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ys:case js:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function fv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yu:e="ENVMAP_BLENDING_MULTIPLY";break;case Uf:e="ENVMAP_BLENDING_MIX";break;case Ff:e="ENVMAP_BLENDING_ADD";break}return e}function pv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function mv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=uv(t),c=hv(t),u=dv(t),h=fv(t),d=pv(t),p=nv(t),g=iv(r),_=i.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_a).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_a).join(`
`),f.length>0&&(f+=`
`)):(m=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),f=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?et.tonemapping_pars_fragment:"",t.toneMapping!==ts?ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Q_("linearToOutputTexel",t.outputColorSpace),tv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),o=bh(o),o=Pp(o,t),o=Lp(o,t),a=bh(a),a=Pp(a,t),a=Lp(a,t),o=Dp(o),a=Dp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=w+m+o,v=w+f+a,M=Rp(i,i.VERTEX_SHADER,x),b=Rp(i,i.FRAGMENT_SHADER,v);i.attachShader(_,M),i.attachShader(_,b),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(R){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(_)||"",H=i.getShaderInfoLog(M)||"",F=i.getShaderInfoLog(b)||"",z=U.trim(),G=H.trim(),X=F.trim(),V=!0,ae=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,M,b);else{let he=Ip(i,M,"vertex"),me=Ip(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+he+`
`+me)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(G===""||X==="")&&(ae=!1);ae&&(R.diagnostics={runnable:V,programLog:z,vertexShader:{log:G,prefix:m},fragmentShader:{log:X,prefix:f}})}i.deleteShader(M),i.deleteShader(b),C=new to(i,_),E=sv(i,_)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,K_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=b,this}var gv=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eh(e),t.set(e,n)),n}},Eh=class{constructor(e){this.id=gv++,this.code=e,this.usedTimes=0}};function xv(s,e,t,n,i,r,o){let a=new kr,l=new Sh,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,y,R,U,H){let F=U.fog,z=H.geometry,G=E.isMeshStandardMaterial?U.environment:null,X=(E.isMeshStandardMaterial?t:e).get(E.envMap||G),V=X&&X.mapping===fa?X.image.height:null,ae=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let he=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,me=he!==void 0?he.length:0,Me=0;z.morphAttributes.position!==void 0&&(Me=1),z.morphAttributes.normal!==void 0&&(Me=2),z.morphAttributes.color!==void 0&&(Me=3);let ze,$,W,I;if(ae){let Xe=Di[ae];ze=Xe.vertexShader,$=Xe.fragmentShader}else ze=E.vertexShader,$=E.fragmentShader,l.update(E),W=l.getVertexShaderID(E),I=l.getFragmentShaderID(E);let A=s.getRenderTarget(),K=s.state.buffers.depth.getReversed(),le=H.isInstancedMesh===!0,Z=H.isBatchedMesh===!0,oe=!!E.map,_e=!!E.matcap,B=!!X,q=!!E.aoMap,j=!!E.lightMap,te=!!E.bumpMap,Q=!!E.normalMap,P=!!E.displacementMap,L=!!E.emissiveMap,ie=!!E.metalnessMap,be=!!E.roughnessMap,Re=E.anisotropy>0,O=E.clearcoat>0,T=E.dispersion>0,J=E.iridescence>0,se=E.sheen>0,pe=E.transmission>0,re=Re&&!!E.anisotropyMap,Se=O&&!!E.clearcoatMap,xe=O&&!!E.clearcoatNormalMap,Pe=O&&!!E.clearcoatRoughnessMap,we=J&&!!E.iridescenceMap,ye=J&&!!E.iridescenceThicknessMap,Ae=se&&!!E.sheenColorMap,He=se&&!!E.sheenRoughnessMap,Ne=!!E.specularMap,Ce=!!E.specularColorMap,Je=!!E.specularIntensityMap,Y=pe&&!!E.transmissionMap,Ee=pe&&!!E.thicknessMap,Ie=!!E.gradientMap,Oe=!!E.alphaMap,ve=E.alphaTest>0,ge=!!E.alphaHash,ke=!!E.extensions,de=ts;E.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(de=s.toneMapping);let Le={shaderID:ae,shaderType:E.type,shaderName:E.name,vertexShader:ze,fragmentShader:$,defines:E.defines,customVertexShaderID:W,customFragmentShaderID:I,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Z,batchingColor:Z&&H._colorsTexture!==null,instancing:le,instancingColor:le&&H.instanceColor!==null,instancingMorph:le&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:A===null?s.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:rn,alphaToCoverage:!!E.alphaToCoverage,map:oe,matcap:_e,envMap:B,envMapMode:B&&X.mapping,envMapCubeUVHeight:V,aoMap:q,lightMap:j,bumpMap:te,normalMap:Q,displacementMap:d&&P,emissiveMap:L,normalMapObjectSpace:Q&&E.normalMapType===Zf,normalMapTangentSpace:Q&&E.normalMapType===ih,metalnessMap:ie,roughnessMap:be,anisotropy:Re,anisotropyMap:re,clearcoat:O,clearcoatMap:Se,clearcoatNormalMap:xe,clearcoatRoughnessMap:Pe,dispersion:T,iridescence:J,iridescenceMap:we,iridescenceThicknessMap:ye,sheen:se,sheenColorMap:Ae,sheenRoughnessMap:He,specularMap:Ne,specularColorMap:Ce,specularIntensityMap:Je,transmission:pe,transmissionMap:Y,thicknessMap:Ee,gradientMap:Ie,opaque:E.transparent===!1&&E.blending===Ns&&E.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ve,alphaHash:ge,combine:E.combine,mapUv:oe&&_(E.map.channel),aoMapUv:q&&_(E.aoMap.channel),lightMapUv:j&&_(E.lightMap.channel),bumpMapUv:te&&_(E.bumpMap.channel),normalMapUv:Q&&_(E.normalMap.channel),displacementMapUv:P&&_(E.displacementMap.channel),emissiveMapUv:L&&_(E.emissiveMap.channel),metalnessMapUv:ie&&_(E.metalnessMap.channel),roughnessMapUv:be&&_(E.roughnessMap.channel),anisotropyMapUv:re&&_(E.anisotropyMap.channel),clearcoatMapUv:Se&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:xe&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:He&&_(E.sheenRoughnessMap.channel),specularMapUv:Ne&&_(E.specularMap.channel),specularColorMapUv:Ce&&_(E.specularColorMap.channel),specularIntensityMapUv:Je&&_(E.specularIntensityMap.channel),transmissionMapUv:Y&&_(E.transmissionMap.channel),thicknessMapUv:Ee&&_(E.thicknessMap.channel),alphaMapUv:Oe&&_(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Q||Re),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!z.attributes.uv&&(oe||Oe),fog:!!F,useFog:E.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:K,skinning:H.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Me,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:oe&&E.map.isVideoTexture===!0&&ot.getTransfer(E.map.colorSpace)===_t,decodeVideoTextureEmissive:L&&E.emissiveMap.isVideoTexture===!0&&ot.getTransfer(E.emissiveMap.colorSpace)===_t,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ln,flipSided:E.side===bn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ke&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&E.extensions.multiDraw===!0||Z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function f(E){let y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(let R in E.defines)y.push(R),y.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(w(y,E),x(y,E),y.push(s.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function w(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function x(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let y=g[E.type],R;if(y){let U=Di[y];R=ap.clone(U.uniforms)}else R=E.uniforms;return R}function M(E,y){let R;for(let U=0,H=u.length;U<H;U++){let F=u[U];if(F.cacheKey===y){R=F,++R.usedTimes;break}}return R===void 0&&(R=new mv(s,y,E,r),u.push(R)),R}function b(E){if(--E.usedTimes===0){let y=u.indexOf(E);u[y]=u[u.length-1],u.pop(),E.destroy()}}function S(E){l.remove(E)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:u,dispose:C}}function yv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function _v(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Up(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,p,g,_,m){let f=s[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function a(h,d,p,g,_,m){let f=o(h,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function l(h,d,p,g,_,m){let f=o(h,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||_v),n.length>1&&n.sort(d||Up),i.length>1&&i.sort(d||Up)}function u(){for(let h=e,d=s.length;h<d;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function vv(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Fp,s.set(n,[o])):i>=r.length?(o=new Fp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Mv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ge};break;case"SpotLight":t={position:new k,direction:new k,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function bv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Sv=0;function Ev(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Tv(s){let e=new Mv,t=bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let i=new k,r=new $e,o=new $e;function a(c){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,w=0,x=0,v=0,M=0,b=0,S=0;c.sort(Ev);for(let E=0,y=c.length;E<y;E++){let R=c[E],U=R.color,H=R.intensity,F=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=U.r*H,h+=U.g*H,d+=U.b*H;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],H);S++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,V=t.get(R);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=R.shadow.matrix,w++}n.directional[p]=G,p++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(U).multiplyScalar(H),G.distance=F,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[_]=G;let X=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,X.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[_]=X.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=z,v++}_++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(U).multiplyScalar(H),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=G,m++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let X=R.shadow,V=t.get(R);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=G,g++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(H),G.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[f]=G,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==w||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==S)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=S,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=w,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=S,n.version=Sv++)}function l(c,u){let h=0,d=0,p=0,g=0,_=0,m=u.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let x=c[f];if(x.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),h++}else if(x.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Op(s){let e=new Tv(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function wv(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Op(s),e.set(i,[a])):r>=o.length?(a=new Op(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Cv(s,e,t){let n=new Gr,i=new fe,r=new fe,o=new ft,a=new El({depthPacking:Kf}),l=new Tl,c={},u=t.maxTextureSize,h={[si]:bn,[bn]:si,[Ln]:Ln},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gu;let f=this.type;this.render=function(b,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let E=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(es),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=f!==Li&&this.type===Li,F=f===Li&&this.type!==Li;for(let z=0,G=b.length;z<G;z++){let X=b[z],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let ae=V.getFrameExtents();if(i.multiply(ae),r.copy(V.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ae.x),i.x=r.x*ae.x,V.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ae.y),i.y=r.y*ae.y,V.mapSize.y=r.y)),V.map===null||H===!0||F===!0){let me=this.type!==Li?{minFilter:sn,magFilter:sn}:{};V.map!==null&&V.map.dispose(),V.map=new Ei(i.x,i.y,me),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let he=V.getViewportCount();for(let me=0;me<he;me++){let Me=V.getViewport(me);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),U.viewport(o),V.updateMatrices(X,me),n=V.getFrustum(),v(S,C,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===Li&&w(V,C),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(E,y,R)};function w(b,S){let C=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ei(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(S,null,C,d,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(S,null,C,p,_,null)}function x(b,S,C,E){let y=null,R=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)y=R;else if(y=C.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let U=y.uuid,H=S.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let z=F[H];z===void 0&&(z=y.clone(),F[H]=z,S.addEventListener("dispose",M)),y=z}if(y.visible=S.visible,y.wireframe=S.wireframe,E===Li?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:h[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let U=s.properties.get(y);U.light=C}return y}function v(b,S,C,E,y){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Li)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let H=e.update(b),F=b.material;if(Array.isArray(F)){let z=H.groups;for(let G=0,X=z.length;G<X;G++){let V=z[G],ae=F[V.materialIndex];if(ae&&ae.visible){let he=x(b,ae,E,y);b.onBeforeShadow(s,b,S,C,H,he,V),s.renderBufferDirect(C,null,H,he,b,V),b.onAfterShadow(s,b,S,C,H,he,V)}}}else if(F.visible){let z=x(b,F,E,y);b.onBeforeShadow(s,b,S,C,H,z,null),s.renderBufferDirect(C,null,H,z,b,null),b.onAfterShadow(s,b,S,C,H,z,null)}}let U=b.children;for(let H=0,F=U.length;H<F;H++)v(U[H],S,C,E,y)}function M(b){b.target.removeEventListener("dispose",M);for(let C in c){let E=c[C],y=b.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}var Iv={[Ul]:Fl,[Ol]:zl,[Bl]:Hl,[Us]:kl,[Fl]:Ul,[zl]:Ol,[Hl]:Bl,[kl]:Us};function Pv(s,e){function t(){let Y=!1,Ee=new ft,Ie=null,Oe=new ft(0,0,0,0);return{setMask:function(ve){Ie!==ve&&!Y&&(s.colorMask(ve,ve,ve,ve),Ie=ve)},setLocked:function(ve){Y=ve},setClear:function(ve,ge,ke,de,Le){Le===!0&&(ve*=de,ge*=de,ke*=de),Ee.set(ve,ge,ke,de),Oe.equals(Ee)===!1&&(s.clearColor(ve,ge,ke,de),Oe.copy(Ee))},reset:function(){Y=!1,Ie=null,Oe.set(-1,0,0,0)}}}function n(){let Y=!1,Ee=!1,Ie=null,Oe=null,ve=null;return{setReversed:function(ge){if(Ee!==ge){let ke=e.get("EXT_clip_control");ge?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Ee=ge;let de=ve;ve=null,this.setClear(de)}},getReversed:function(){return Ee},setTest:function(ge){ge?A(s.DEPTH_TEST):K(s.DEPTH_TEST)},setMask:function(ge){Ie!==ge&&!Y&&(s.depthMask(ge),Ie=ge)},setFunc:function(ge){if(Ee&&(ge=Iv[ge]),Oe!==ge){switch(ge){case Ul:s.depthFunc(s.NEVER);break;case Fl:s.depthFunc(s.ALWAYS);break;case Ol:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case Bl:s.depthFunc(s.EQUAL);break;case kl:s.depthFunc(s.GEQUAL);break;case zl:s.depthFunc(s.GREATER);break;case Hl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Oe=ge}},setLocked:function(ge){Y=ge},setClear:function(ge){ve!==ge&&(Ee&&(ge=1-ge),s.clearDepth(ge),ve=ge)},reset:function(){Y=!1,Ie=null,Oe=null,ve=null,Ee=!1}}}function i(){let Y=!1,Ee=null,Ie=null,Oe=null,ve=null,ge=null,ke=null,de=null,Le=null;return{setTest:function(Xe){Y||(Xe?A(s.STENCIL_TEST):K(s.STENCIL_TEST))},setMask:function(Xe){Ee!==Xe&&!Y&&(s.stencilMask(Xe),Ee=Xe)},setFunc:function(Xe,kt,en){(Ie!==Xe||Oe!==kt||ve!==en)&&(s.stencilFunc(Xe,kt,en),Ie=Xe,Oe=kt,ve=en)},setOp:function(Xe,kt,en){(ge!==Xe||ke!==kt||de!==en)&&(s.stencilOp(Xe,kt,en),ge=Xe,ke=kt,de=en)},setLocked:function(Xe){Y=Xe},setClear:function(Xe){Le!==Xe&&(s.clearStencil(Xe),Le=Xe)},reset:function(){Y=!1,Ee=null,Ie=null,Oe=null,ve=null,ge=null,ke=null,de=null,Le=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,x=null,v=null,M=null,b=null,S=new Ge(0,0,0),C=0,E=!1,y=null,R=null,U=null,H=null,F=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,X=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=X>=2);let ae=null,he={},me=s.getParameter(s.SCISSOR_BOX),Me=s.getParameter(s.VIEWPORT),ze=new ft().fromArray(me),$=new ft().fromArray(Me);function W(Y,Ee,Ie,Oe){let ve=new Uint8Array(4),ge=s.createTexture();s.bindTexture(Y,ge),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<Ie;ke++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Ee,0,s.RGBA,1,1,Oe,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(Ee+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return ge}let I={};I[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),I[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),I[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),A(s.DEPTH_TEST),o.setFunc(Us),te(!1),Q(Vu),A(s.CULL_FACE),q(es);function A(Y){u[Y]!==!0&&(s.enable(Y),u[Y]=!0)}function K(Y){u[Y]!==!1&&(s.disable(Y),u[Y]=!1)}function le(Y,Ee){return h[Y]!==Ee?(s.bindFramebuffer(Y,Ee),h[Y]=Ee,Y===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Ee),Y===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Z(Y,Ee){let Ie=p,Oe=!1;if(Y){Ie=d.get(Ee),Ie===void 0&&(Ie=[],d.set(Ee,Ie));let ve=Y.textures;if(Ie.length!==ve.length||Ie[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,ke=ve.length;ge<ke;ge++)Ie[ge]=s.COLOR_ATTACHMENT0+ge;Ie.length=ve.length,Oe=!0}}else Ie[0]!==s.BACK&&(Ie[0]=s.BACK,Oe=!0);Oe&&s.drawBuffers(Ie)}function oe(Y){return g!==Y?(s.useProgram(Y),g=Y,!0):!1}let _e={[xs]:s.FUNC_ADD,[yf]:s.FUNC_SUBTRACT,[_f]:s.FUNC_REVERSE_SUBTRACT};_e[vf]=s.MIN,_e[Mf]=s.MAX;let B={[bf]:s.ZERO,[Sf]:s.ONE,[Ef]:s.SRC_COLOR,[ll]:s.SRC_ALPHA,[If]:s.SRC_ALPHA_SATURATE,[Rf]:s.DST_COLOR,[wf]:s.DST_ALPHA,[Tf]:s.ONE_MINUS_SRC_COLOR,[cl]:s.ONE_MINUS_SRC_ALPHA,[Cf]:s.ONE_MINUS_DST_COLOR,[Af]:s.ONE_MINUS_DST_ALPHA,[Pf]:s.CONSTANT_COLOR,[Lf]:s.ONE_MINUS_CONSTANT_COLOR,[Df]:s.CONSTANT_ALPHA,[Nf]:s.ONE_MINUS_CONSTANT_ALPHA};function q(Y,Ee,Ie,Oe,ve,ge,ke,de,Le,Xe){if(Y===es){_===!0&&(K(s.BLEND),_=!1);return}if(_===!1&&(A(s.BLEND),_=!0),Y!==xf){if(Y!==m||Xe!==E){if((f!==xs||v!==xs)&&(s.blendEquation(s.FUNC_ADD),f=xs,v=xs),Xe)switch(Y){case Ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wu:s.blendFunc(s.ONE,s.ONE);break;case Xu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}w=null,x=null,M=null,b=null,S.set(0,0,0),C=0,m=Y,E=Xe}return}ve=ve||Ee,ge=ge||Ie,ke=ke||Oe,(Ee!==f||ve!==v)&&(s.blendEquationSeparate(_e[Ee],_e[ve]),f=Ee,v=ve),(Ie!==w||Oe!==x||ge!==M||ke!==b)&&(s.blendFuncSeparate(B[Ie],B[Oe],B[ge],B[ke]),w=Ie,x=Oe,M=ge,b=ke),(de.equals(S)===!1||Le!==C)&&(s.blendColor(de.r,de.g,de.b,Le),S.copy(de),C=Le),m=Y,E=!1}function j(Y,Ee){Y.side===Ln?K(s.CULL_FACE):A(s.CULL_FACE);let Ie=Y.side===bn;Ee&&(Ie=!Ie),te(Ie),Y.blending===Ns&&Y.transparent===!1?q(es):q(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Oe=Y.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),L(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?A(s.SAMPLE_ALPHA_TO_COVERAGE):K(s.SAMPLE_ALPHA_TO_COVERAGE)}function te(Y){y!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),y=Y)}function Q(Y){Y!==mf?(A(s.CULL_FACE),Y!==R&&(Y===Vu?s.cullFace(s.BACK):Y===gf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):K(s.CULL_FACE),R=Y}function P(Y){Y!==U&&(G&&s.lineWidth(Y),U=Y)}function L(Y,Ee,Ie){Y?(A(s.POLYGON_OFFSET_FILL),(H!==Ee||F!==Ie)&&(s.polygonOffset(Ee,Ie),H=Ee,F=Ie)):K(s.POLYGON_OFFSET_FILL)}function ie(Y){Y?A(s.SCISSOR_TEST):K(s.SCISSOR_TEST)}function be(Y){Y===void 0&&(Y=s.TEXTURE0+z-1),ae!==Y&&(s.activeTexture(Y),ae=Y)}function Re(Y,Ee,Ie){Ie===void 0&&(ae===null?Ie=s.TEXTURE0+z-1:Ie=ae);let Oe=he[Ie];Oe===void 0&&(Oe={type:void 0,texture:void 0},he[Ie]=Oe),(Oe.type!==Y||Oe.texture!==Ee)&&(ae!==Ie&&(s.activeTexture(Ie),ae=Ie),s.bindTexture(Y,Ee||I[Y]),Oe.type=Y,Oe.texture=Ee)}function O(){let Y=he[ae];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function J(){try{s.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function se(){try{s.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{s.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function re(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Se(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xe(){try{s.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Pe(){try{s.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{s.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ye(){try{s.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ae(Y){ze.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),ze.copy(Y))}function He(Y){$.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),$.copy(Y))}function Ne(Y,Ee){let Ie=c.get(Ee);Ie===void 0&&(Ie=new WeakMap,c.set(Ee,Ie));let Oe=Ie.get(Y);Oe===void 0&&(Oe=s.getUniformBlockIndex(Ee,Y.name),Ie.set(Y,Oe))}function Ce(Y,Ee){let Oe=c.get(Ee).get(Y);l.get(Ee)!==Oe&&(s.uniformBlockBinding(Ee,Oe,Y.__bindingPointIndex),l.set(Ee,Oe))}function Je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ae=null,he={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,x=null,v=null,M=null,b=null,S=new Ge(0,0,0),C=0,E=!1,y=null,R=null,U=null,H=null,F=null,ze.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:A,disable:K,bindFramebuffer:le,drawBuffers:Z,useProgram:oe,setBlending:q,setMaterial:j,setFlipSided:te,setCullFace:Q,setLineWidth:P,setPolygonOffset:L,setScissorTest:ie,activeTexture:be,bindTexture:Re,unbindTexture:O,compressedTexImage2D:T,compressedTexImage3D:J,texImage2D:we,texImage3D:ye,updateUBOMapping:Ne,uniformBlockBinding:Ce,texStorage2D:xe,texStorage3D:Pe,texSubImage2D:se,texSubImage3D:pe,compressedTexSubImage2D:re,compressedTexSubImage3D:Se,scissor:Ae,viewport:He,reset:Je}}function Lv(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,T){return p?new OffscreenCanvas(O,T):Fr("canvas")}function _(O,T,J){let se=1,pe=Re(O);if((pe.width>J||pe.height>J)&&(se=J/Math.max(pe.width,pe.height)),se<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let re=Math.floor(se*pe.width),Se=Math.floor(se*pe.height);h===void 0&&(h=g(re,Se));let xe=T?g(re,Se):h;return xe.width=re,xe.height=Se,xe.getContext("2d").drawImage(O,0,0,re,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+re+"x"+Se+")."),xe}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),O;return O}function m(O){return O.generateMipmaps}function f(O){s.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(O,T,J,se,pe=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let re=T;if(T===s.RED&&(J===s.FLOAT&&(re=s.R32F),J===s.HALF_FLOAT&&(re=s.R16F),J===s.UNSIGNED_BYTE&&(re=s.R8)),T===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(re=s.R8UI),J===s.UNSIGNED_SHORT&&(re=s.R16UI),J===s.UNSIGNED_INT&&(re=s.R32UI),J===s.BYTE&&(re=s.R8I),J===s.SHORT&&(re=s.R16I),J===s.INT&&(re=s.R32I)),T===s.RG&&(J===s.FLOAT&&(re=s.RG32F),J===s.HALF_FLOAT&&(re=s.RG16F),J===s.UNSIGNED_BYTE&&(re=s.RG8)),T===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(re=s.RG8UI),J===s.UNSIGNED_SHORT&&(re=s.RG16UI),J===s.UNSIGNED_INT&&(re=s.RG32UI),J===s.BYTE&&(re=s.RG8I),J===s.SHORT&&(re=s.RG16I),J===s.INT&&(re=s.RG32I)),T===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(re=s.RGB8UI),J===s.UNSIGNED_SHORT&&(re=s.RGB16UI),J===s.UNSIGNED_INT&&(re=s.RGB32UI),J===s.BYTE&&(re=s.RGB8I),J===s.SHORT&&(re=s.RGB16I),J===s.INT&&(re=s.RGB32I)),T===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(re=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(re=s.RGBA16UI),J===s.UNSIGNED_INT&&(re=s.RGBA32UI),J===s.BYTE&&(re=s.RGBA8I),J===s.SHORT&&(re=s.RGBA16I),J===s.INT&&(re=s.RGBA32I)),T===s.RGB&&(J===s.UNSIGNED_INT_5_9_9_9_REV&&(re=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(re=s.R11F_G11F_B10F)),T===s.RGBA){let Se=pe?Do:ot.getTransfer(se);J===s.FLOAT&&(re=s.RGBA32F),J===s.HALF_FLOAT&&(re=s.RGBA16F),J===s.UNSIGNED_BYTE&&(re=Se===_t?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(O,T){let J;return O?T===null||T===Ss||T===Zr?J=s.DEPTH24_STENCIL8:T===Dn?J=s.DEPTH32F_STENCIL8:T===jr&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ss||T===Zr?J=s.DEPTH_COMPONENT24:T===Dn?J=s.DEPTH_COMPONENT32F:T===jr&&(J=s.DEPTH_COMPONENT16),J}function M(O,T){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==sn&&O.minFilter!==yn?Math.log2(Math.max(T.width,T.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?T.mipmaps.length:1}function b(O){let T=O.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&u.delete(T)}function S(O){let T=O.target;T.removeEventListener("dispose",S),y(T)}function C(O){let T=n.get(O);if(T.__webglInit===void 0)return;let J=O.source,se=d.get(J);if(se){let pe=se[T.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&E(O),Object.keys(se).length===0&&d.delete(J)}n.remove(O)}function E(O){let T=n.get(O);s.deleteTexture(T.__webglTexture);let J=O.source,se=d.get(J);delete se[T.__cacheKey],o.memory.textures--}function y(O){let T=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let pe=0;pe<T.__webglFramebuffer[se].length;pe++)s.deleteFramebuffer(T.__webglFramebuffer[se][pe]);else s.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)s.deleteFramebuffer(T.__webglFramebuffer[se]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=O.textures;for(let se=0,pe=J.length;se<pe;se++){let re=n.get(J[se]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(J[se])}n.remove(O)}let R=0;function U(){R=0}function H(){let O=R;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),R+=1,O}function F(O){let T=[];return T.push(O.wrapS),T.push(O.wrapT),T.push(O.wrapR||0),T.push(O.magFilter),T.push(O.minFilter),T.push(O.anisotropy),T.push(O.internalFormat),T.push(O.format),T.push(O.type),T.push(O.generateMipmaps),T.push(O.premultiplyAlpha),T.push(O.flipY),T.push(O.unpackAlignment),T.push(O.colorSpace),T.join()}function z(O,T){let J=n.get(O);if(O.isVideoTexture&&ie(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&J.__version!==O.version){let se=O.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(J,O,T);return}}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+T)}function G(O,T){let J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){I(J,O,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+T)}function X(O,T){let J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){I(J,O,T);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+T)}function V(O,T){let J=n.get(O);if(O.version>0&&J.__version!==O.version){A(J,O,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+T)}let ae={[ys]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[Nr]:s.MIRRORED_REPEAT},he={[sn]:s.NEAREST,[Wl]:s.NEAREST_MIPMAP_NEAREST,[Zs]:s.NEAREST_MIPMAP_LINEAR,[yn]:s.LINEAR,[Yr]:s.LINEAR_MIPMAP_NEAREST,[ci]:s.LINEAR_MIPMAP_LINEAR},me={[Jf]:s.NEVER,[ip]:s.ALWAYS,[$f]:s.LESS,[sh]:s.LEQUAL,[Qf]:s.EQUAL,[np]:s.GEQUAL,[ep]:s.GREATER,[tp]:s.NOTEQUAL};function Me(O,T){if(T.type===Dn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===yn||T.magFilter===Yr||T.magFilter===Zs||T.magFilter===ci||T.minFilter===yn||T.minFilter===Yr||T.minFilter===Zs||T.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,ae[T.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,ae[T.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,ae[T.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,he[T.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==Zs&&T.minFilter!==ci||T.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ze(O,T){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,T.addEventListener("dispose",b));let se=T.source,pe=d.get(se);pe===void 0&&(pe={},d.set(se,pe));let re=F(T);if(re!==O.__cacheKey){pe[re]===void 0&&(pe[re]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),pe[re].usedTimes++;let Se=pe[O.__cacheKey];Se!==void 0&&(pe[O.__cacheKey].usedTimes--,Se.usedTimes===0&&E(T)),O.__cacheKey=re,O.__webglTexture=pe[re].texture}return J}function $(O,T,J){return Math.floor(Math.floor(O/J)/T)}function W(O,T,J,se){let re=O.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,J,se,T.data);else{re.sort((ye,Ae)=>ye.start-Ae.start);let Se=0;for(let ye=1;ye<re.length;ye++){let Ae=re[Se],He=re[ye],Ne=Ae.start+Ae.count,Ce=$(He.start,T.width,4),Je=$(Ae.start,T.width,4);He.start<=Ne+1&&Ce===Je&&$(He.start+He.count-1,T.width,4)===Ce?Ae.count=Math.max(Ae.count,He.start+He.count-Ae.start):(++Se,re[Se]=He)}re.length=Se+1;let xe=s.getParameter(s.UNPACK_ROW_LENGTH),Pe=s.getParameter(s.UNPACK_SKIP_PIXELS),we=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let ye=0,Ae=re.length;ye<Ae;ye++){let He=re[ye],Ne=Math.floor(He.start/4),Ce=Math.ceil(He.count/4),Je=Ne%T.width,Y=Math.floor(Ne/T.width),Ee=Ce,Ie=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Je),s.pixelStorei(s.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(s.TEXTURE_2D,0,Je,Y,Ee,Ie,J,se,T.data)}O.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,xe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pe),s.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function I(O,T,J){let se=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=s.TEXTURE_3D);let pe=ze(O,T),re=T.source;t.bindTexture(se,O.__webglTexture,s.TEXTURE0+J);let Se=n.get(re);if(re.version!==Se.__version||pe===!0){t.activeTexture(s.TEXTURE0+J);let xe=ot.getPrimaries(ot.workingColorSpace),Pe=T.colorSpace===ns?null:ot.getPrimaries(T.colorSpace),we=T.colorSpace===ns||xe===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ye=_(T.image,!1,i.maxTextureSize);ye=be(T,ye);let Ae=r.convert(T.format,T.colorSpace),He=r.convert(T.type),Ne=x(T.internalFormat,Ae,He,T.colorSpace,T.isVideoTexture);Me(se,T);let Ce,Je=T.mipmaps,Y=T.isVideoTexture!==!0,Ee=Se.__version===void 0||pe===!0,Ie=re.dataReady,Oe=M(T,ye);if(T.isDepthTexture)Ne=v(T.format===Jr,T.type),Ee&&(Y?t.texStorage2D(s.TEXTURE_2D,1,Ne,ye.width,ye.height):t.texImage2D(s.TEXTURE_2D,0,Ne,ye.width,ye.height,0,Ae,He,null));else if(T.isDataTexture)if(Je.length>0){Y&&Ee&&t.texStorage2D(s.TEXTURE_2D,Oe,Ne,Je[0].width,Je[0].height);for(let ve=0,ge=Je.length;ve<ge;ve++)Ce=Je[ve],Y?Ie&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,Ce.width,Ce.height,Ae,He,Ce.data):t.texImage2D(s.TEXTURE_2D,ve,Ne,Ce.width,Ce.height,0,Ae,He,Ce.data);T.generateMipmaps=!1}else Y?(Ee&&t.texStorage2D(s.TEXTURE_2D,Oe,Ne,ye.width,ye.height),Ie&&W(T,ye,Ae,He)):t.texImage2D(s.TEXTURE_2D,0,Ne,ye.width,ye.height,0,Ae,He,ye.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Y&&Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,Ne,Je[0].width,Je[0].height,ye.depth);for(let ve=0,ge=Je.length;ve<ge;ve++)if(Ce=Je[ve],T.format!==Sn)if(Ae!==null)if(Y){if(Ie)if(T.layerUpdates.size>0){let ke=dh(Ce.width,Ce.height,T.format,T.type);for(let de of T.layerUpdates){let Le=Ce.data.subarray(de*ke/Ce.data.BYTES_PER_ELEMENT,(de+1)*ke/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,de,Ce.width,Ce.height,1,Ae,Le)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,Ce.width,Ce.height,ye.depth,Ae,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,Ne,Ce.width,Ce.height,ye.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,Ce.width,Ce.height,ye.depth,Ae,He,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,Ne,Ce.width,Ce.height,ye.depth,0,Ae,He,Ce.data)}else{Y&&Ee&&t.texStorage2D(s.TEXTURE_2D,Oe,Ne,Je[0].width,Je[0].height);for(let ve=0,ge=Je.length;ve<ge;ve++)Ce=Je[ve],T.format!==Sn?Ae!==null?Y?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,Ce.width,Ce.height,Ae,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,Ne,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Ie&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,Ce.width,Ce.height,Ae,He,Ce.data):t.texImage2D(s.TEXTURE_2D,ve,Ne,Ce.width,Ce.height,0,Ae,He,Ce.data)}else if(T.isDataArrayTexture)if(Y){if(Ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,Ne,ye.width,ye.height,ye.depth),Ie)if(T.layerUpdates.size>0){let ve=dh(ye.width,ye.height,T.format,T.type);for(let ge of T.layerUpdates){let ke=ye.data.subarray(ge*ve/ye.data.BYTES_PER_ELEMENT,(ge+1)*ve/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,ye.width,ye.height,1,Ae,He,ke)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ae,He,ye.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,ye.width,ye.height,ye.depth,0,Ae,He,ye.data);else if(T.isData3DTexture)Y?(Ee&&t.texStorage3D(s.TEXTURE_3D,Oe,Ne,ye.width,ye.height,ye.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ae,He,ye.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,ye.width,ye.height,ye.depth,0,Ae,He,ye.data);else if(T.isFramebufferTexture){if(Ee)if(Y)t.texStorage2D(s.TEXTURE_2D,Oe,Ne,ye.width,ye.height);else{let ve=ye.width,ge=ye.height;for(let ke=0;ke<Oe;ke++)t.texImage2D(s.TEXTURE_2D,ke,Ne,ve,ge,0,Ae,He,null),ve>>=1,ge>>=1}}else if(Je.length>0){if(Y&&Ee){let ve=Re(Je[0]);t.texStorage2D(s.TEXTURE_2D,Oe,Ne,ve.width,ve.height)}for(let ve=0,ge=Je.length;ve<ge;ve++)Ce=Je[ve],Y?Ie&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,Ae,He,Ce):t.texImage2D(s.TEXTURE_2D,ve,Ne,Ae,He,Ce);T.generateMipmaps=!1}else if(Y){if(Ee){let ve=Re(ye);t.texStorage2D(s.TEXTURE_2D,Oe,Ne,ve.width,ve.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,He,ye)}else t.texImage2D(s.TEXTURE_2D,0,Ne,Ae,He,ye);m(T)&&f(se),Se.__version=re.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function A(O,T,J){if(T.image.length!==6)return;let se=ze(O,T),pe=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+J);let re=n.get(pe);if(pe.version!==re.__version||se===!0){t.activeTexture(s.TEXTURE0+J);let Se=ot.getPrimaries(ot.workingColorSpace),xe=T.colorSpace===ns?null:ot.getPrimaries(T.colorSpace),Pe=T.colorSpace===ns||Se===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let we=T.isCompressedTexture||T.image[0].isCompressedTexture,ye=T.image[0]&&T.image[0].isDataTexture,Ae=[];for(let ge=0;ge<6;ge++)!we&&!ye?Ae[ge]=_(T.image[ge],!0,i.maxCubemapSize):Ae[ge]=ye?T.image[ge].image:T.image[ge],Ae[ge]=be(T,Ae[ge]);let He=Ae[0],Ne=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),Je=x(T.internalFormat,Ne,Ce,T.colorSpace),Y=T.isVideoTexture!==!0,Ee=re.__version===void 0||se===!0,Ie=pe.dataReady,Oe=M(T,He);Me(s.TEXTURE_CUBE_MAP,T);let ve;if(we){Y&&Ee&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,Je,He.width,He.height);for(let ge=0;ge<6;ge++){ve=Ae[ge].mipmaps;for(let ke=0;ke<ve.length;ke++){let de=ve[ke];T.format!==Sn?Ne!==null?Y?Ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke,0,0,de.width,de.height,Ne,de.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke,Je,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke,0,0,de.width,de.height,Ne,Ce,de.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke,Je,de.width,de.height,0,Ne,Ce,de.data)}}}else{if(ve=T.mipmaps,Y&&Ee){ve.length>0&&Oe++;let ge=Re(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,Je,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ye){Y?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ae[ge].width,Ae[ge].height,Ne,Ce,Ae[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Je,Ae[ge].width,Ae[ge].height,0,Ne,Ce,Ae[ge].data);for(let ke=0;ke<ve.length;ke++){let Le=ve[ke].image[ge].image;Y?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke+1,0,0,Le.width,Le.height,Ne,Ce,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke+1,Je,Le.width,Le.height,0,Ne,Ce,Le.data)}}else{Y?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ne,Ce,Ae[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Je,Ne,Ce,Ae[ge]);for(let ke=0;ke<ve.length;ke++){let de=ve[ke];Y?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke+1,0,0,Ne,Ce,de.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke+1,Je,Ne,Ce,de.image[ge])}}}m(T)&&f(s.TEXTURE_CUBE_MAP),re.__version=pe.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function K(O,T,J,se,pe,re){let Se=r.convert(J.format,J.colorSpace),xe=r.convert(J.type),Pe=x(J.internalFormat,Se,xe,J.colorSpace),we=n.get(T),ye=n.get(J);if(ye.__renderTarget=T,!we.__hasExternalTextures){let Ae=Math.max(1,T.width>>re),He=Math.max(1,T.height>>re);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,re,Pe,Ae,He,T.depth,0,Se,xe,null):t.texImage2D(pe,re,Pe,Ae,He,0,Se,xe,null)}t.bindFramebuffer(s.FRAMEBUFFER,O),L(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,pe,ye.__webglTexture,0,P(T)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,pe,ye.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(O,T,J){if(s.bindRenderbuffer(s.RENDERBUFFER,O),T.depthBuffer){let se=T.depthTexture,pe=se&&se.isDepthTexture?se.type:null,re=v(T.stencilBuffer,pe),Se=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=P(T);L(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe,re,T.width,T.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,re,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,re,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,O)}else{let se=T.textures;for(let pe=0;pe<se.length;pe++){let re=se[pe],Se=r.convert(re.format,re.colorSpace),xe=r.convert(re.type),Pe=x(re.internalFormat,Se,xe,re.colorSpace),we=P(T);J&&L(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,Pe,T.width,T.height):L(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,Pe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Z(O,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,O),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(T.depthTexture);se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);let pe=se.__webglTexture,re=P(T);if(T.depthTexture.format===Ur)L(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,pe,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,pe,0);else if(T.depthTexture.format===Jr)L(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,pe,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function oe(O){let T=n.get(O),J=O.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==O.depthTexture){let se=O.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let pe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",pe)};se.addEventListener("dispose",pe),T.__depthDisposeCallback=pe}T.__boundDepthTexture=se}if(O.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let se=O.texture.mipmaps;se&&se.length>0?Z(T.__webglFramebuffer[0],O):Z(T.__webglFramebuffer,O)}else if(J){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=s.createRenderbuffer(),le(T.__webglDepthbuffer[se],O,!1);else{let pe=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,re)}}else{let se=O.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),le(T.__webglDepthbuffer,O,!1);else{let pe=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,re)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(O,T,J){let se=n.get(O);T!==void 0&&K(se.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&oe(O)}function B(O){let T=O.texture,J=n.get(O),se=n.get(T);O.addEventListener("dispose",S);let pe=O.textures,re=O.isWebGLCubeRenderTarget===!0,Se=pe.length>1;if(Se||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=T.version,o.memory.textures++),re){J.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[xe]=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)J.__webglFramebuffer[xe][Pe]=s.createFramebuffer()}else J.__webglFramebuffer[xe]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let xe=0;xe<T.mipmaps.length;xe++)J.__webglFramebuffer[xe]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Se)for(let xe=0,Pe=pe.length;xe<Pe;xe++){let we=n.get(pe[xe]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),o.memory.textures++)}if(O.samples>0&&L(O)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let xe=0;xe<pe.length;xe++){let Pe=pe[xe];J.__webglColorRenderbuffer[xe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[xe]);let we=r.convert(Pe.format,Pe.colorSpace),ye=r.convert(Pe.type),Ae=x(Pe.internalFormat,we,ye,Pe.colorSpace,O.isXRRenderTarget===!0),He=P(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,Ae,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,J.__webglColorRenderbuffer[xe])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),le(J.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),Me(s.TEXTURE_CUBE_MAP,T);for(let xe=0;xe<6;xe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)K(J.__webglFramebuffer[xe][Pe],O,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe);else K(J.__webglFramebuffer[xe],O,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(T)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let xe=0,Pe=pe.length;xe<Pe;xe++){let we=pe[xe],ye=n.get(we),Ae=s.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ae=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ye.__webglTexture),Me(Ae,we),K(J.__webglFramebuffer,O,we,s.COLOR_ATTACHMENT0+xe,Ae,0),m(we)&&f(Ae)}t.unbindTexture()}else{let xe=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(xe=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(xe,se.__webglTexture),Me(xe,T),T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)K(J.__webglFramebuffer[Pe],O,T,s.COLOR_ATTACHMENT0,xe,Pe);else K(J.__webglFramebuffer,O,T,s.COLOR_ATTACHMENT0,xe,0);m(T)&&f(xe),t.unbindTexture()}O.depthBuffer&&oe(O)}function q(O){let T=O.textures;for(let J=0,se=T.length;J<se;J++){let pe=T[J];if(m(pe)){let re=w(O),Se=n.get(pe).__webglTexture;t.bindTexture(re,Se),f(re),t.unbindTexture()}}}let j=[],te=[];function Q(O){if(O.samples>0){if(L(O)===!1){let T=O.textures,J=O.width,se=O.height,pe=s.COLOR_BUFFER_BIT,re=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(O),xe=T.length>1;if(xe)for(let we=0;we<T.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let Pe=O.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let we=0;we<T.length;we++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),xe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);let ye=n.get(T[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ye,0)}s.blitFramebuffer(0,0,J,se,0,0,J,se,pe,s.NEAREST),l===!0&&(j.length=0,te.length=0,j.push(s.COLOR_ATTACHMENT0+we),O.depthBuffer&&O.resolveDepthBuffer===!1&&(j.push(re),te.push(re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,te)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xe)for(let we=0;we<T.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);let ye=n.get(T[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let T=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function P(O){return Math.min(i.maxSamples,O.samples)}function L(O){let T=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ie(O){let T=o.render.frame;u.get(O)!==T&&(u.set(O,T),O.update())}function be(O,T){let J=O.colorSpace,se=O.format,pe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==rn&&J!==ns&&(ot.getTransfer(J)===_t?(se!==Sn||pe!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function Re(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=V,this.rebindTextures=_e,this.setupRenderTarget=B,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=K,this.useMultisampledRTT=L}function Dv(s,e){function t(n,i=ns){let r,o=ot.getTransfer(i);if(n===ui)return s.UNSIGNED_BYTE;if(n===ql)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return s.BYTE;if(n===Zu)return s.SHORT;if(n===jr)return s.UNSIGNED_SHORT;if(n===Xl)return s.INT;if(n===Ss)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===Kr)return s.HALF_FLOAT;if(n===Qu)return s.ALPHA;if(n===eh)return s.RGB;if(n===Sn)return s.RGBA;if(n===Ur)return s.DEPTH_COMPONENT;if(n===Jr)return s.DEPTH_STENCIL;if(n===jl)return s.RED;if(n===Kl)return s.RED_INTEGER;if(n===th)return s.RG;if(n===Zl)return s.RG_INTEGER;if(n===Jl)return s.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===Ql||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===vc||n===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Sc||n===Ec||n===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oi({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Si{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new Th,f={},w=t.getContextAttributes(),x=null,v=null,M=[],b=[],S=new fe,C=null,E=new Vt;E.viewport=new ft;let y=new Vt;y.viewport=new ft;let R=[E,y],U=new Pl,H=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let A=M[I];return A===void 0&&(A=new Hr,M[I]=A),A.getTargetRaySpace()},this.getControllerGrip=function(I){let A=M[I];return A===void 0&&(A=new Hr,M[I]=A),A.getGripSpace()},this.getHand=function(I){let A=M[I];return A===void 0&&(A=new Hr,M[I]=A),A.getHandSpace()};function z(I){let A=b.indexOf(I.inputSource);if(A===-1)return;let K=M[A];K!==void 0&&(K.update(I.inputSource,I.frame,c||o),K.dispatchEvent({type:I.type,data:I.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",X);for(let I=0;I<M.length;I++){let A=b[I];A!==null&&(b[I]=null,M[I].disconnect(A))}H=null,F=null,m.reset();for(let I in f)delete f[I];e.setRenderTarget(x),p=null,d=null,h=null,i=null,v=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(I){if(i=I,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",X),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,le=null,Z=null;w.depth&&(Z=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=w.stencil?Jr:Ur,le=w.stencil?Zr:Ss);let oe={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(oe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ei(d.textureWidth,d.textureHeight,{format:Sn,type:ui,depthTexture:new Yo(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let K={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,K),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ei(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(I){for(let A=0;A<I.removed.length;A++){let K=I.removed[A],le=b.indexOf(K);le>=0&&(b[le]=null,M[le].disconnect(K))}for(let A=0;A<I.added.length;A++){let K=I.added[A],le=b.indexOf(K);if(le===-1){for(let oe=0;oe<M.length;oe++)if(oe>=b.length){b.push(K),le=oe;break}else if(b[oe]===null){b[oe]=K,le=oe;break}if(le===-1)break}let Z=M[le];Z&&Z.connect(K)}}let V=new k,ae=new k;function he(I,A,K){V.setFromMatrixPosition(A.matrixWorld),ae.setFromMatrixPosition(K.matrixWorld);let le=V.distanceTo(ae),Z=A.projectionMatrix.elements,oe=K.projectionMatrix.elements,_e=Z[14]/(Z[10]-1),B=Z[14]/(Z[10]+1),q=(Z[9]+1)/Z[5],j=(Z[9]-1)/Z[5],te=(Z[8]-1)/Z[0],Q=(oe[8]+1)/oe[0],P=_e*te,L=_e*Q,ie=le/(-te+Q),be=ie*-te;if(A.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(be),I.translateZ(ie),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),Z[10]===-1)I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let Re=_e+ie,O=B+ie,T=P-be,J=L+(le-be),se=q*B/O*Re,pe=j*B/O*Re;I.projectionMatrix.makePerspective(T,J,se,pe,Re,O),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function me(I,A){A===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(A.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(i===null)return;let A=I.near,K=I.far;m.texture!==null&&(m.depthNear>0&&(A=m.depthNear),m.depthFar>0&&(K=m.depthFar)),U.near=y.near=E.near=A,U.far=y.far=E.far=K,(H!==U.near||F!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,F=U.far),U.layers.mask=I.layers.mask|6,E.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;let le=I.parent,Z=U.cameras;me(U,le);for(let oe=0;oe<Z.length;oe++)me(Z[oe],le);Z.length===2?he(U,E,y):U.projectionMatrix.copy(E.projectionMatrix),Me(I,U,le)};function Me(I,A,K){K===null?I.matrix.copy(A.matrixWorld):(I.matrix.copy(K.matrixWorld),I.matrix.invert(),I.matrix.multiply(A.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Bs*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(I){return f[I]};let ze=null;function $(I,A){if(u=A.getViewerPose(c||o),g=A,u!==null){let K=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let le=!1;K.length!==U.cameras.length&&(U.cameras.length=0,le=!0);for(let B=0;B<K.length;B++){let q=K[B],j=null;if(p!==null)j=p.getViewport(q);else{let Q=h.getViewSubImage(d,q);j=Q.viewport,B===0&&(e.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(v))}let te=R[B];te===void 0&&(te=new Vt,te.layers.enable(B),te.viewport=new ft,R[B]=te),te.matrix.fromArray(q.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(q.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(j.x,j.y,j.width,j.height),B===0&&(U.matrix.copy(te.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),le===!0&&U.cameras.push(te)}let Z=i.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let B=h.getDepthInformation(K[0]);B&&B.isValid&&B.texture&&m.init(B,i.renderState)}if(Z&&Z.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let B=0;B<K.length;B++){let q=K[B].camera;if(q){let j=f[q];j||(j=new jo,f[q]=j);let te=h.getCameraImage(q);j.sourceTexture=te}}}}for(let K=0;K<M.length;K++){let le=b[K],Z=M[K];le!==null&&Z!==void 0&&Z.update(le,A,c||o)}ze&&ze(I,A),A.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:A}),g=null}let W=new Bp;W.setAnimationLoop($),this.setAnimationLoop=function(I){ze=I},this.dispose=function(){}}},Qs=new ri,Fv=new $e;function Ov(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,lh(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,w,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,w,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===bn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===bn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),x=w.envMap,v=w.envMapRotation;x&&(m.envMap.value=x,Qs.copy(v),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),m.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(Qs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=x*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===bn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Bv(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){let v=x.program;n.uniformBlockBinding(w,v)}function c(w,x){let v=i[w.id];v===void 0&&(g(w),v=u(w),i[w.id]=v,w.addEventListener("dispose",m));let M=x.program;n.updateUBOMapping(w,M);let b=e.render.frame;r[w.id]!==b&&(d(w),r[w.id]=b)}function u(w){let x=h();w.__bindingPointIndex=x;let v=s.createBuffer(),M=w.__size,b=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let x=i[w.id],v=w.uniforms,M=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,S=v.length;b<S;b++){let C=Array.isArray(v[b])?v[b]:[v[b]];for(let E=0,y=C.length;E<y;E++){let R=C[E];if(p(R,b,E,M)===!0){let U=R.__offset,H=Array.isArray(R.value)?R.value:[R.value],F=0;for(let z=0;z<H.length;z++){let G=H[z],X=_(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,U+F,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(w,x,v,M){let b=w.value,S=x+"_"+v;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let C=M[S];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return M[S]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(w){let x=w.uniforms,v=0,M=16;for(let S=0,C=x.length;S<C;S++){let E=Array.isArray(x[S])?x[S]:[x[S]];for(let y=0,R=E.length;y<R;y++){let U=E[y],H=Array.isArray(U.value)?U.value:[U.value];for(let F=0,z=H.length;F<z;F++){let G=H[F],X=_(G),V=v%M,ae=V%X.boundary,he=V+ae;v+=ae,he!==0&&M-he<X.storage&&(v+=M-he),U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=X.storage}}}let b=v%M;return b>0&&(v+=M-b),w.__size=v,w.__cache={},this}function _(w){let x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){let x=w.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function f(){for(let w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}var Ic=class{constructor(e={}){let{canvas:t=sp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,w=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=pt;let b=0,S=0,C=null,E=-1,y=null,R=new ft,U=new ft,H=null,F=new Ge(0),z=0,G=t.width,X=t.height,V=1,ae=null,he=null,me=new ft(0,0,G,X),Me=new ft(0,0,G,X),ze=!1,$=new Gr,W=!1,I=!1,A=new $e,K=new k,le=new ft,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function _e(){return C===null?V:1}let B=n;function q(D,ee){return t.getContext(D,ee)}try{let D={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),B===null){let ee="webgl2";if(B=q(ee,D),B===null)throw q(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let j,te,Q,P,L,ie,be,Re,O,T,J,se,pe,re,Se,xe,Pe,we,ye,Ae,He,Ne,Ce,Je;function Y(){j=new n_(B),j.init(),Ne=new Dv(B,j),te=new Ky(B,j,e,Ne),Q=new Pv(B,j),te.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),P=new r_(B),L=new yv,ie=new Lv(B,j,Q,L,te,Ne,P),be=new Jy(v),Re=new t_(v),O=new h0(B),Ce=new Yy(B,O),T=new i_(B,O,P,Ce),J=new a_(B,T,O,P),ye=new o_(B,te,ie),xe=new Zy(L),se=new xv(v,be,Re,j,te,Ce,xe),pe=new Ov(v,L),re=new vv,Se=new wv(j),we=new qy(v,be,Re,Q,J,p,l),Pe=new Cv(v,J,te),Je=new Bv(B,P,te,Q),Ae=new jy(B,j,P),He=new s_(B,j,P),P.programs=se.programs,v.capabilities=te,v.extensions=j,v.properties=L,v.renderLists=re,v.shadowMap=Pe,v.state=Q,v.info=P}Y();let Ee=new wh(v,B);this.xr=Ee,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let D=j.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=j.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(D){D!==void 0&&(V=D,this.setSize(G,X,!1))},this.getSize=function(D){return D.set(G,X)},this.setSize=function(D,ee,ce=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=D,X=ee,t.width=Math.floor(D*V),t.height=Math.floor(ee*V),ce===!0&&(t.style.width=D+"px",t.style.height=ee+"px"),this.setViewport(0,0,D,ee)},this.getDrawingBufferSize=function(D){return D.set(G*V,X*V).floor()},this.setDrawingBufferSize=function(D,ee,ce){G=D,X=ee,V=ce,t.width=Math.floor(D*ce),t.height=Math.floor(ee*ce),this.setViewport(0,0,D,ee)},this.getCurrentViewport=function(D){return D.copy(R)},this.getViewport=function(D){return D.copy(me)},this.setViewport=function(D,ee,ce,ue){D.isVector4?me.set(D.x,D.y,D.z,D.w):me.set(D,ee,ce,ue),Q.viewport(R.copy(me).multiplyScalar(V).round())},this.getScissor=function(D){return D.copy(Me)},this.setScissor=function(D,ee,ce,ue){D.isVector4?Me.set(D.x,D.y,D.z,D.w):Me.set(D,ee,ce,ue),Q.scissor(U.copy(Me).multiplyScalar(V).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(D){Q.setScissorTest(ze=D)},this.setOpaqueSort=function(D){ae=D},this.setTransparentSort=function(D){he=D},this.getClearColor=function(D){return D.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(D=!0,ee=!0,ce=!0){let ue=0;if(D){let ne=!1;if(C!==null){let Te=C.texture.format;ne=Te===Jl||Te===Zl||Te===Kl}if(ne){let Te=C.texture.type,Ue=Te===ui||Te===Ss||Te===jr||Te===Zr||Te===ql||Te===Yl,Ve=we.getClearColor(),Be=we.getClearAlpha(),Ke=Ve.r,Qe=Ve.g,Ye=Ve.b;Ue?(g[0]=Ke,g[1]=Qe,g[2]=Ye,g[3]=Be,B.clearBufferuiv(B.COLOR,0,g)):(_[0]=Ke,_[1]=Qe,_[2]=Ye,_[3]=Be,B.clearBufferiv(B.COLOR,0,_))}else ue|=B.COLOR_BUFFER_BIT}ee&&(ue|=B.DEPTH_BUFFER_BIT),ce&&(ue|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),we.dispose(),re.dispose(),Se.dispose(),L.dispose(),be.dispose(),Re.dispose(),J.dispose(),Ce.dispose(),Je.dispose(),se.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",en),Ee.removeEventListener("sessionend",qt),Wn.stop()};function Ie(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let D=P.autoReset,ee=Pe.enabled,ce=Pe.autoUpdate,ue=Pe.needsUpdate,ne=Pe.type;Y(),P.autoReset=D,Pe.enabled=ee,Pe.autoUpdate=ce,Pe.needsUpdate=ue,Pe.type=ne}function ve(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ge(D){let ee=D.target;ee.removeEventListener("dispose",ge),ke(ee)}function ke(D){de(D),L.remove(D)}function de(D){let ee=L.get(D).programs;ee!==void 0&&(ee.forEach(function(ce){se.releaseProgram(ce)}),D.isShaderMaterial&&se.releaseShaderCache(D))}this.renderBufferDirect=function(D,ee,ce,ue,ne,Te){ee===null&&(ee=Z);let Ue=ne.isMesh&&ne.matrixWorld.determinant()<0,Ve=zt(D,ee,ce,ue,ne);Q.setMaterial(ue,Ue);let Be=ce.index,Ke=1;if(ue.wireframe===!0){if(Be=T.getWireframeAttribute(ce),Be===void 0)return;Ke=2}let Qe=ce.drawRange,Ye=ce.attributes.position,rt=Qe.start*Ke,vt=(Qe.start+Qe.count)*Ke;Te!==null&&(rt=Math.max(rt,Te.start*Ke),vt=Math.min(vt,(Te.start+Te.count)*Ke)),Be!==null?(rt=Math.max(rt,0),vt=Math.min(vt,Be.count)):Ye!=null&&(rt=Math.max(rt,0),vt=Math.min(vt,Ye.count));let Ft=vt-rt;if(Ft<0||Ft===1/0)return;Ce.setup(ne,ue,Ve,ce,Be);let wt,St=Ae;if(Be!==null&&(wt=O.get(Be),St=He,St.setIndex(wt)),ne.isMesh)ue.wireframe===!0?(Q.setLineWidth(ue.wireframeLinewidth*_e()),St.setMode(B.LINES)):St.setMode(B.TRIANGLES);else if(ne.isLine){let je=ue.linewidth;je===void 0&&(je=1),Q.setLineWidth(je*_e()),ne.isLineSegments?St.setMode(B.LINES):ne.isLineLoop?St.setMode(B.LINE_LOOP):St.setMode(B.LINE_STRIP)}else ne.isPoints?St.setMode(B.POINTS):ne.isSprite&&St.setMode(B.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))St.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let je=ne._multiDrawStarts,It=ne._multiDrawCounts,dt=ne._multiDrawCount,Fn=Be?O.get(Be).bytesPerElement:1,dr=L.get(ue).currentProgram.getUniforms();for(let On=0;On<dt;On++)dr.setValue(B,"_gl_DrawID",On),St.render(je[On]/Fn,It[On])}else if(ne.isInstancedMesh)St.renderInstances(rt,Ft,ne.count);else if(ce.isInstancedBufferGeometry){let je=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,It=Math.min(ce.instanceCount,je);St.renderInstances(rt,Ft,It)}else St.render(rt,Ft)};function Le(D,ee,ce){D.transparent===!0&&D.side===Ln&&D.forceSinglePass===!1?(D.side=bn,D.needsUpdate=!0,$n(D,ee,ce),D.side=si,D.needsUpdate=!0,$n(D,ee,ce),D.side=Ln):$n(D,ee,ce)}this.compile=function(D,ee,ce=null){ce===null&&(ce=D),f=Se.get(ce),f.init(ee),x.push(f),ce.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(f.pushLight(ne),ne.castShadow&&f.pushShadow(ne))}),D!==ce&&D.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(f.pushLight(ne),ne.castShadow&&f.pushShadow(ne))}),f.setupLights();let ue=new Set;return D.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Te=ne.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){let Ve=Te[Ue];Le(Ve,ce,ne),ue.add(Ve)}else Le(Te,ce,ne),ue.add(Te)}),f=x.pop(),ue},this.compileAsync=function(D,ee,ce=null){let ue=this.compile(D,ee,ce);return new Promise(ne=>{function Te(){if(ue.forEach(function(Ue){L.get(Ue).currentProgram.isReady()&&ue.delete(Ue)}),ue.size===0){ne(D);return}setTimeout(Te,10)}j.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Xe=null;function kt(D){Xe&&Xe(D)}function en(){Wn.stop()}function qt(){Wn.start()}let Wn=new Bp;Wn.setAnimationLoop(kt),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(D){Xe=D,Ee.setAnimationLoop(D),D===null?Wn.stop():Wn.start()},Ee.addEventListener("sessionstart",en),Ee.addEventListener("sessionend",qt),this.render=function(D,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(ee),ee=Ee.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,ee,C),f=Se.get(D,x.length),f.init(ee),x.push(f),A.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),$.setFromProjectionMatrix(A,ii,ee.reversedDepth),I=this.localClippingEnabled,W=xe.init(this.clippingPlanes,I),m=re.get(D,w.length),m.init(),w.push(m),Ee.enabled===!0&&Ee.isPresenting===!0){let Te=v.xr.getDepthSensingMesh();Te!==null&&ht(Te,ee,-1/0,v.sortObjects)}ht(D,ee,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ae,he),oe=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,oe&&we.addToRenderList(m,D),this.info.render.frame++,W===!0&&xe.beginShadows();let ce=f.state.shadowsArray;Pe.render(ce,D,ee),W===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=m.opaque,ne=m.transmissive;if(f.setupLights(),ee.isArrayCamera){let Te=ee.cameras;if(ne.length>0)for(let Ue=0,Ve=Te.length;Ue<Ve;Ue++){let Be=Te[Ue];hr(ue,ne,D,Be)}oe&&we.render(D);for(let Ue=0,Ve=Te.length;Ue<Ve;Ue++){let Be=Te[Ue];Un(m,D,Be,Be.viewport)}}else ne.length>0&&hr(ue,ne,D,ee),oe&&we.render(D),Un(m,D,ee);C!==null&&S===0&&(ie.updateMultisampleRenderTarget(C),ie.updateRenderTargetMipmap(C)),D.isScene===!0&&D.onAfterRender(v,D,ee),Ce.resetDefaultState(),E=-1,y=null,x.pop(),x.length>0?(f=x[x.length-1],W===!0&&xe.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ht(D,ee,ce,ue){if(D.visible===!1)return;if(D.layers.test(ee.layers)){if(D.isGroup)ce=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ee);else if(D.isLight)f.pushLight(D),D.castShadow&&f.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||$.intersectsSprite(D)){ue&&le.setFromMatrixPosition(D.matrixWorld).applyMatrix4(A);let Ue=J.update(D),Ve=D.material;Ve.visible&&m.push(D,Ue,Ve,ce,le.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||$.intersectsObject(D))){let Ue=J.update(D),Ve=D.material;if(ue&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),le.copy(D.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),le.copy(Ue.boundingSphere.center)),le.applyMatrix4(D.matrixWorld).applyMatrix4(A)),Array.isArray(Ve)){let Be=Ue.groups;for(let Ke=0,Qe=Be.length;Ke<Qe;Ke++){let Ye=Be[Ke],rt=Ve[Ye.materialIndex];rt&&rt.visible&&m.push(D,Ue,rt,ce,le.z,Ye)}}else Ve.visible&&m.push(D,Ue,Ve,ce,le.z,null)}}let Te=D.children;for(let Ue=0,Ve=Te.length;Ue<Ve;Ue++)ht(Te[Ue],ee,ce,ue)}function Un(D,ee,ce,ue){let ne=D.opaque,Te=D.transmissive,Ue=D.transparent;f.setupLightsView(ce),W===!0&&xe.setGlobalState(v.clippingPlanes,ce),ue&&Q.viewport(R.copy(ue)),ne.length>0&&pn(ne,ee,ce),Te.length>0&&pn(Te,ee,ce),Ue.length>0&&pn(Ue,ee,ce),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function hr(D,ee,ce,ue){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ue.id]===void 0&&(f.state.transmissionRenderTarget[ue.id]=new Ei(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Kr:ui,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let Te=f.state.transmissionRenderTarget[ue.id],Ue=ue.viewport||R;Te.setSize(Ue.z*v.transmissionResolutionScale,Ue.w*v.transmissionResolutionScale);let Ve=v.getRenderTarget(),Be=v.getActiveCubeFace(),Ke=v.getActiveMipmapLevel();v.setRenderTarget(Te),v.getClearColor(F),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),oe&&we.render(ce);let Qe=v.toneMapping;v.toneMapping=ts;let Ye=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),f.setupLightsView(ue),W===!0&&xe.setGlobalState(v.clippingPlanes,ue),pn(D,ce,ue),ie.updateMultisampleRenderTarget(Te),ie.updateRenderTargetMipmap(Te),j.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let vt=0,Ft=ee.length;vt<Ft;vt++){let wt=ee[vt],St=wt.object,je=wt.geometry,It=wt.material,dt=wt.group;if(It.side===Ln&&St.layers.test(ue.layers)){let Fn=It.side;It.side=bn,It.needsUpdate=!0,ln(St,ce,ue,je,It,dt),It.side=Fn,It.needsUpdate=!0,rt=!0}}rt===!0&&(ie.updateMultisampleRenderTarget(Te),ie.updateRenderTargetMipmap(Te))}v.setRenderTarget(Ve,Be,Ke),v.setClearColor(F,z),Ye!==void 0&&(ue.viewport=Ye),v.toneMapping=Qe}function pn(D,ee,ce){let ue=ee.isScene===!0?ee.overrideMaterial:null;for(let ne=0,Te=D.length;ne<Te;ne++){let Ue=D[ne],Ve=Ue.object,Be=Ue.geometry,Ke=Ue.group,Qe=Ue.material;Qe.allowOverride===!0&&ue!==null&&(Qe=ue),Ve.layers.test(ce.layers)&&ln(Ve,ee,ce,Be,Qe,Ke)}}function ln(D,ee,ce,ue,ne,Te){D.onBeforeRender(v,ee,ce,ue,ne,Te),D.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ne.onBeforeRender(v,ee,ce,ue,D,Te),ne.transparent===!0&&ne.side===Ln&&ne.forceSinglePass===!1?(ne.side=bn,ne.needsUpdate=!0,v.renderBufferDirect(ce,ee,ue,ne,D,Te),ne.side=si,ne.needsUpdate=!0,v.renderBufferDirect(ce,ee,ue,ne,D,Te),ne.side=Ln):v.renderBufferDirect(ce,ee,ue,ne,D,Te),D.onAfterRender(v,ee,ce,ue,ne,Te)}function $n(D,ee,ce){ee.isScene!==!0&&(ee=Z);let ue=L.get(D),ne=f.state.lights,Te=f.state.shadowsArray,Ue=ne.state.version,Ve=se.getParameters(D,ne.state,Te,ee,ce),Be=se.getProgramCacheKey(Ve),Ke=ue.programs;ue.environment=D.isMeshStandardMaterial?ee.environment:null,ue.fog=ee.fog,ue.envMap=(D.isMeshStandardMaterial?Re:be).get(D.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&D.envMap===null?ee.environmentRotation:D.envMapRotation,Ke===void 0&&(D.addEventListener("dispose",ge),Ke=new Map,ue.programs=Ke);let Qe=Ke.get(Be);if(Qe!==void 0){if(ue.currentProgram===Qe&&ue.lightsStateVersion===Ue)return mn(D,Ve),Qe}else Ve.uniforms=se.getUniforms(D),D.onBeforeCompile(Ve,v),Qe=se.acquireProgram(Ve,Be),Ke.set(Be,Qe),ue.uniforms=Ve.uniforms;let Ye=ue.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ye.clippingPlanes=xe.uniform),mn(D,Ve),ue.needsLights=Oi(D),ue.lightsStateVersion=Ue,ue.needsLights&&(Ye.ambientLightColor.value=ne.state.ambient,Ye.lightProbe.value=ne.state.probe,Ye.directionalLights.value=ne.state.directional,Ye.directionalLightShadows.value=ne.state.directionalShadow,Ye.spotLights.value=ne.state.spot,Ye.spotLightShadows.value=ne.state.spotShadow,Ye.rectAreaLights.value=ne.state.rectArea,Ye.ltc_1.value=ne.state.rectAreaLTC1,Ye.ltc_2.value=ne.state.rectAreaLTC2,Ye.pointLights.value=ne.state.point,Ye.pointLightShadows.value=ne.state.pointShadow,Ye.hemisphereLights.value=ne.state.hemi,Ye.directionalShadowMap.value=ne.state.directionalShadowMap,Ye.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ye.spotShadowMap.value=ne.state.spotShadowMap,Ye.spotLightMatrix.value=ne.state.spotLightMatrix,Ye.spotLightMap.value=ne.state.spotLightMap,Ye.pointShadowMap.value=ne.state.pointShadowMap,Ye.pointShadowMatrix.value=ne.state.pointShadowMatrix),ue.currentProgram=Qe,ue.uniformsList=null,Qe}function wn(D){if(D.uniformsList===null){let ee=D.currentProgram.getUniforms();D.uniformsList=to.seqWithValue(ee.seq,D.uniforms)}return D.uniformsList}function mn(D,ee){let ce=L.get(D);ce.outputColorSpace=ee.outputColorSpace,ce.batching=ee.batching,ce.batchingColor=ee.batchingColor,ce.instancing=ee.instancing,ce.instancingColor=ee.instancingColor,ce.instancingMorph=ee.instancingMorph,ce.skinning=ee.skinning,ce.morphTargets=ee.morphTargets,ce.morphNormals=ee.morphNormals,ce.morphColors=ee.morphColors,ce.morphTargetsCount=ee.morphTargetsCount,ce.numClippingPlanes=ee.numClippingPlanes,ce.numIntersection=ee.numClipIntersection,ce.vertexAlphas=ee.vertexAlphas,ce.vertexTangents=ee.vertexTangents,ce.toneMapping=ee.toneMapping}function zt(D,ee,ce,ue,ne){ee.isScene!==!0&&(ee=Z),ie.resetTextureUnits();let Te=ee.fog,Ue=ue.isMeshStandardMaterial?ee.environment:null,Ve=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rn,Be=(ue.isMeshStandardMaterial?Re:be).get(ue.envMap||Ue),Ke=ue.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Qe=!!ce.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ye=!!ce.morphAttributes.position,rt=!!ce.morphAttributes.normal,vt=!!ce.morphAttributes.color,Ft=ts;ue.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=v.toneMapping);let wt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,St=wt!==void 0?wt.length:0,je=L.get(ue),It=f.state.lights;if(W===!0&&(I===!0||D!==y)){let gn=D===y&&ue.id===E;xe.setState(ue,D,gn)}let dt=!1;ue.version===je.__version?(je.needsLights&&je.lightsStateVersion!==It.state.version||je.outputColorSpace!==Ve||ne.isBatchedMesh&&je.batching===!1||!ne.isBatchedMesh&&je.batching===!0||ne.isBatchedMesh&&je.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&je.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&je.instancing===!1||!ne.isInstancedMesh&&je.instancing===!0||ne.isSkinnedMesh&&je.skinning===!1||!ne.isSkinnedMesh&&je.skinning===!0||ne.isInstancedMesh&&je.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&je.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&je.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&je.instancingMorph===!1&&ne.morphTexture!==null||je.envMap!==Be||ue.fog===!0&&je.fog!==Te||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==xe.numPlanes||je.numIntersection!==xe.numIntersection)||je.vertexAlphas!==Ke||je.vertexTangents!==Qe||je.morphTargets!==Ye||je.morphNormals!==rt||je.morphColors!==vt||je.toneMapping!==Ft||je.morphTargetsCount!==St)&&(dt=!0):(dt=!0,je.__version=ue.version);let Fn=je.currentProgram;dt===!0&&(Fn=$n(ue,ee,ne));let dr=!1,On=!1,mo=!1,Pt=Fn.getUniforms(),Xn=je.uniforms;if(Q.useProgram(Fn.program)&&(dr=!0,On=!0,mo=!0),ue.id!==E&&(E=ue.id,On=!0),dr||y!==D){Q.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Pt.setValue(B,"projectionMatrix",D.projectionMatrix),Pt.setValue(B,"viewMatrix",D.matrixWorldInverse);let An=Pt.map.cameraPosition;An!==void 0&&An.setValue(B,K.setFromMatrixPosition(D.matrixWorld)),te.logarithmicDepthBuffer&&Pt.setValue(B,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Pt.setValue(B,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,On=!0,mo=!0)}if(ne.isSkinnedMesh){Pt.setOptional(B,ne,"bindMatrix"),Pt.setOptional(B,ne,"bindMatrixInverse");let gn=ne.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Pt.setValue(B,"boneTexture",gn.boneTexture,ie))}ne.isBatchedMesh&&(Pt.setOptional(B,ne,"batchingTexture"),Pt.setValue(B,"batchingTexture",ne._matricesTexture,ie),Pt.setOptional(B,ne,"batchingIdTexture"),Pt.setValue(B,"batchingIdTexture",ne._indirectTexture,ie),Pt.setOptional(B,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Pt.setValue(B,"batchingColorTexture",ne._colorsTexture,ie));let qn=ce.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ye.update(ne,ce,Fn),(On||je.receiveShadow!==ne.receiveShadow)&&(je.receiveShadow=ne.receiveShadow,Pt.setValue(B,"receiveShadow",ne.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Xn.envMap.value=Be,Xn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&ee.environment!==null&&(Xn.envMapIntensity.value=ee.environmentIntensity),On&&(Pt.setValue(B,"toneMappingExposure",v.toneMappingExposure),je.needsLights&&yi(Xn,mo),Te&&ue.fog===!0&&pe.refreshFogUniforms(Xn,Te),pe.refreshMaterialUniforms(Xn,ue,V,X,f.state.transmissionRenderTarget[D.id]),to.upload(B,wn(je),Xn,ie)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(to.upload(B,wn(je),Xn,ie),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Pt.setValue(B,"center",ne.center),Pt.setValue(B,"modelViewMatrix",ne.modelViewMatrix),Pt.setValue(B,"normalMatrix",ne.normalMatrix),Pt.setValue(B,"modelMatrix",ne.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let gn=ue.uniformsGroups;for(let An=0,Jc=gn.length;An<Jc;An++){let ws=gn[An];Je.update(ws,Fn),Je.bind(ws,Fn)}}return Fn}function yi(D,ee){D.ambientLightColor.needsUpdate=ee,D.lightProbe.needsUpdate=ee,D.directionalLights.needsUpdate=ee,D.directionalLightShadows.needsUpdate=ee,D.pointLights.needsUpdate=ee,D.pointLightShadows.needsUpdate=ee,D.spotLights.needsUpdate=ee,D.spotLightShadows.needsUpdate=ee,D.rectAreaLights.needsUpdate=ee,D.hemisphereLights.needsUpdate=ee}function Oi(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,ee,ce){let ue=L.get(D);ue.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),L.get(D.texture).__webglTexture=ee,L.get(D.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ce,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,ee){let ce=L.get(D);ce.__webglFramebuffer=ee,ce.__useDefaultFramebuffer=ee===void 0};let cs=B.createFramebuffer();this.setRenderTarget=function(D,ee=0,ce=0){C=D,b=ee,S=ce;let ue=!0,ne=null,Te=!1,Ue=!1;if(D){let Be=L.get(D);if(Be.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(B.FRAMEBUFFER,null),ue=!1;else if(Be.__webglFramebuffer===void 0)ie.setupRenderTarget(D);else if(Be.__hasExternalTextures)ie.rebindTextures(D,L.get(D.texture).__webglTexture,L.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ye=D.depthTexture;if(Be.__boundDepthTexture!==Ye){if(Ye!==null&&L.has(Ye)&&(D.width!==Ye.image.width||D.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(D)}}let Ke=D.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ue=!0);let Qe=L.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qe[ee])?ne=Qe[ee][ce]:ne=Qe[ee],Te=!0):D.samples>0&&ie.useMultisampledRTT(D)===!1?ne=L.get(D).__webglMultisampledFramebuffer:Array.isArray(Qe)?ne=Qe[ce]:ne=Qe,R.copy(D.viewport),U.copy(D.scissor),H=D.scissorTest}else R.copy(me).multiplyScalar(V).floor(),U.copy(Me).multiplyScalar(V).floor(),H=ze;if(ce!==0&&(ne=cs),Q.bindFramebuffer(B.FRAMEBUFFER,ne)&&ue&&Q.drawBuffers(D,ne),Q.viewport(R),Q.scissor(U),Q.setScissorTest(H),Te){let Be=L.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Be.__webglTexture,ce)}else if(Ue){let Be=ee;for(let Ke=0;Ke<D.textures.length;Ke++){let Qe=L.get(D.textures[Ke]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ke,Qe.__webglTexture,ce,Be)}}else if(D!==null&&ce!==0){let Be=L.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Be.__webglTexture,ce)}E=-1},this.readRenderTargetPixels=function(D,ee,ce,ue,ne,Te,Ue,Ve=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=L.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){Q.bindFramebuffer(B.FRAMEBUFFER,Be);try{let Ke=D.textures[Ve],Qe=Ke.format,Ye=Ke.type;if(!te.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=D.width-ue&&ce>=0&&ce<=D.height-ne&&(D.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ve),B.readPixels(ee,ce,ue,ne,Ne.convert(Qe),Ne.convert(Ye),Te))}finally{let Ke=C!==null?L.get(C).__webglFramebuffer:null;Q.bindFramebuffer(B.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(D,ee,ce,ue,ne,Te,Ue,Ve=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=L.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be)if(ee>=0&&ee<=D.width-ue&&ce>=0&&ce<=D.height-ne){Q.bindFramebuffer(B.FRAMEBUFFER,Be);let Ke=D.textures[Ve],Qe=Ke.format,Ye=Ke.type;if(!te.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,rt),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),D.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ve),B.readPixels(ee,ce,ue,ne,Ne.convert(Qe),Ne.convert(Ye),0);let vt=C!==null?L.get(C).__webglFramebuffer:null;Q.bindFramebuffer(B.FRAMEBUFFER,vt);let Ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await rp(B,Ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,rt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.deleteBuffer(rt),B.deleteSync(Ft),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,ee=null,ce=0){let ue=Math.pow(2,-ce),ne=Math.floor(D.image.width*ue),Te=Math.floor(D.image.height*ue),Ue=ee!==null?ee.x:0,Ve=ee!==null?ee.y:0;ie.setTexture2D(D,0),B.copyTexSubImage2D(B.TEXTURE_2D,ce,0,0,Ue,Ve,ne,Te),Q.unbindTexture()};let Ca=B.createFramebuffer(),Ct=B.createFramebuffer();this.copyTextureToTexture=function(D,ee,ce=null,ue=null,ne=0,Te=null){Te===null&&(ne!==0?(Or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=ne,ne=0):Te=0);let Ue,Ve,Be,Ke,Qe,Ye,rt,vt,Ft,wt=D.isCompressedTexture?D.mipmaps[Te]:D.image;if(ce!==null)Ue=ce.max.x-ce.min.x,Ve=ce.max.y-ce.min.y,Be=ce.isBox3?ce.max.z-ce.min.z:1,Ke=ce.min.x,Qe=ce.min.y,Ye=ce.isBox3?ce.min.z:0;else{let qn=Math.pow(2,-ne);Ue=Math.floor(wt.width*qn),Ve=Math.floor(wt.height*qn),D.isDataArrayTexture?Be=wt.depth:D.isData3DTexture?Be=Math.floor(wt.depth*qn):Be=1,Ke=0,Qe=0,Ye=0}ue!==null?(rt=ue.x,vt=ue.y,Ft=ue.z):(rt=0,vt=0,Ft=0);let St=Ne.convert(ee.format),je=Ne.convert(ee.type),It;ee.isData3DTexture?(ie.setTexture3D(ee,0),It=B.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(ie.setTexture2DArray(ee,0),It=B.TEXTURE_2D_ARRAY):(ie.setTexture2D(ee,0),It=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ee.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ee.unpackAlignment);let dt=B.getParameter(B.UNPACK_ROW_LENGTH),Fn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),dr=B.getParameter(B.UNPACK_SKIP_PIXELS),On=B.getParameter(B.UNPACK_SKIP_ROWS),mo=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,wt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ke),B.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ye);let Pt=D.isDataArrayTexture||D.isData3DTexture,Xn=ee.isDataArrayTexture||ee.isData3DTexture;if(D.isDepthTexture){let qn=L.get(D),gn=L.get(ee),An=L.get(qn.__renderTarget),Jc=L.get(gn.__renderTarget);Q.bindFramebuffer(B.READ_FRAMEBUFFER,An.__webglFramebuffer),Q.bindFramebuffer(B.DRAW_FRAMEBUFFER,Jc.__webglFramebuffer);for(let ws=0;ws<Be;ws++)Pt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,L.get(D).__webglTexture,ne,Ye+ws),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,L.get(ee).__webglTexture,Te,Ft+ws)),B.blitFramebuffer(Ke,Qe,Ue,Ve,rt,vt,Ue,Ve,B.DEPTH_BUFFER_BIT,B.NEAREST);Q.bindFramebuffer(B.READ_FRAMEBUFFER,null),Q.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ne!==0||D.isRenderTargetTexture||L.has(D)){let qn=L.get(D),gn=L.get(ee);Q.bindFramebuffer(B.READ_FRAMEBUFFER,Ca),Q.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ct);for(let An=0;An<Be;An++)Pt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qn.__webglTexture,ne,Ye+An):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qn.__webglTexture,ne),Xn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gn.__webglTexture,Te,Ft+An):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gn.__webglTexture,Te),ne!==0?B.blitFramebuffer(Ke,Qe,Ue,Ve,rt,vt,Ue,Ve,B.COLOR_BUFFER_BIT,B.NEAREST):Xn?B.copyTexSubImage3D(It,Te,rt,vt,Ft+An,Ke,Qe,Ue,Ve):B.copyTexSubImage2D(It,Te,rt,vt,Ke,Qe,Ue,Ve);Q.bindFramebuffer(B.READ_FRAMEBUFFER,null),Q.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Xn?D.isDataTexture||D.isData3DTexture?B.texSubImage3D(It,Te,rt,vt,Ft,Ue,Ve,Be,St,je,wt.data):ee.isCompressedArrayTexture?B.compressedTexSubImage3D(It,Te,rt,vt,Ft,Ue,Ve,Be,St,wt.data):B.texSubImage3D(It,Te,rt,vt,Ft,Ue,Ve,Be,St,je,wt):D.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,rt,vt,Ue,Ve,St,je,wt.data):D.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,rt,vt,wt.width,wt.height,St,wt.data):B.texSubImage2D(B.TEXTURE_2D,Te,rt,vt,Ue,Ve,St,je,wt);B.pixelStorei(B.UNPACK_ROW_LENGTH,dt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Fn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,dr),B.pixelStorei(B.UNPACK_SKIP_ROWS,On),B.pixelStorei(B.UNPACK_SKIP_IMAGES,mo),Te===0&&ee.generateMipmaps&&B.generateMipmap(It),Q.unbindTexture()},this.initRenderTarget=function(D){L.get(D).__webglFramebuffer===void 0&&ie.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ie.setTextureCube(D,0):D.isData3DTexture?ie.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ie.setTexture2DArray(D,0):ie.setTexture2D(D,0),Q.unbindTexture()},this.resetState=function(){b=0,S=0,C=null,Q.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function Rh(s,e){if(e===nh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===$r||e===ya){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===$r)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Lc=class extends Kn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Kh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Qi.extractUrlBase(e);o=Qi.resolveURL(c,this.path)}else o=Qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new bs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Yp){try{o[st.KHR_BINARY_GLTF]=new Zh(e)}catch(h){i&&i(h);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new id(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:o[h]=new Dh;break;case st.KHR_DRACO_MESH_COMPRESSION:o[h]=new Jh(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[h]=new $h;break;case st.KHR_MESH_QUANTIZATION:o[h]=new Qh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function kv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lh=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ge(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],rn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Pi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new la(u),c.distance=h;break;case"spot":c=new aa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Dh=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(e,t,n){let i=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(i)}},Nh=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Uh=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(a,a)}return Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Oh=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(a[0],a[1],a[2],rn),Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(a[0],a[1],a[2],rn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,pt)),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},qh=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Yh=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},jh=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,d,i.mode,i.filter),p})})}else return null}},Kh=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Zn.TRIANGLES&&c.mode!==Zn.TRIANGLE_STRIP&&c.mode!==Zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(let g of h){let _=new $e,m=new k,f=new ct,w=new k(1,1,1),x=new Wo(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,v),l.SCALE&&w.fromBufferAttribute(l.SCALE,v),x.setMatrixAt(v,_.compose(m,f,w));for(let v in l)if(v==="_COLOR_0"){let M=l[v];x.instanceColor=new Ms(M.array,M.itemSize,M.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);At.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),p.push(x)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Yp="glTF",va=12,Gp={JSON:1313821514,BIN:5130562},Zh=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-va,r=new DataView(e,va),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Gp.JSON){let c=new Uint8Array(e,va+o,a);this.content=n.decode(c)}else if(l===Gp.BIN){let c=va+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=td[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=td[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],p=so[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(p){for(let g in p.attributes){let _=p.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}h(p)},a,c,rn,d)})})}},$h=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Qh=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},Dc=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,d=h*h,p=d*h,g=e*c,_=g-c,m=-2*p+3*d,f=p-d,w=1-m,x=f-d+h;for(let v=0;v!==a;v++){let M=o[_+v+a],b=o[_+v+l]*u,S=o[g+v+a],C=o[g+v]*u;r[v]=w*M+x*b+m*S+f*C}return r}},zv=new ct,ed=class extends Dc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return zv.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wp={9728:sn,9729:yn,9984:Wl,9985:Yr,9986:Zs,9987:ci},Xp={33071:vi,33648:Nr,10497:ys},Ch={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},td={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hv={CUBICSPLINE:void 0,LINEAR:Os,STEP:Fs},Ih={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ki({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),s.DefaultMaterial}function nr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Wv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Xv(s){let e,t=s.extensions&&s.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ph(t.attributes):e=s.indices+":"+Ph(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ph(s.targets[n]);return e}function Ph(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function nd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Yv=new $e,id=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new kv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ra(this.options.manager):this.textureLoader=new ca(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return nr(r,a,i),Ni(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Qi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Ch[i.type],a=so[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ut(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Ch[i.type],c=so[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(p&&p!==h){let f=Math.floor(d/p),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,x=t.cache.get(w);x||(_=new c(a,f*p,i.count*p/u),x=new ks(_,p/u),t.cache.add(w,x)),m=new _s(x,l,d%p/u,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),m=new ut(_,l,g);if(i.sparse!==void 0){let f=Ch.SCALAR,w=so[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new w(o[1],x,i.sparse.count*f),b=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,C=M.length;S<C;S++){let E=M[S];if(m.setX(E,b[S*l]),l>=2&&m.setY(E,b[S*l+1]),l>=3&&m.setZ(E,b[S*l+2]),l>=4&&m.setW(E,b[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Wp[d.magFilter]||yn,u.minFilter=Wp[d.minFilter]||ci,u.wrapS=Xp[d.wrapS]||ys,u.wrapT=Xp[d.wrapT]||ys,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==sn&&u.minFilter!==yn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Jt(_);m.needsUpdate=!0,d(m)}),t.load(Qi.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Ni(h,o),h.userData.mimeType=o.mimeType||qv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new wi,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wr,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ki}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let h=i[st.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],rn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,pt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ln);let u=r.alphaMode||Ih.OPAQUE;if(u===Ih.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ih.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Mn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Mn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Mn){let h=r.emissiveFactor;a.emissive=new Ge().setRGB(h[0],h[1],h[2],rn)}return r.emissiveTexture!==void 0&&o!==Mn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,pt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ni(h,r),t.associations.set(h,{materials:e}),r.extensions&&nr(i,h,r),h})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return qp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Xv(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=qp(new Et,c,t),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Vv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let _=u[p],m=o[p],f,w=c[p];if(m.mode===Zn.TRIANGLES||m.mode===Zn.TRIANGLE_STRIP||m.mode===Zn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new Vo(_,w):new Ot(_,w),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Zn.TRIANGLE_STRIP?f.geometry=Rh(f.geometry,ya):m.mode===Zn.TRIANGLE_FAN&&(f.geometry=Rh(f.geometry,$r));else if(m.mode===Zn.LINES)f=new Xo(_,w);else if(m.mode===Zn.LINE_STRIP)f=new Hs(_,w);else if(m.mode===Zn.LINE_LOOP)f=new qo(_,w);else if(m.mode===Zn.POINTS)f=new Cn(_,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Wv(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ni(f,r),m.extensions&&nr(i,f,m),t.assignFinalMaterial(f),h.push(f)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&nr(i,h[0],r),h[0];let d=new zn;r.extensions&&nr(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(hi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new qs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new $e;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Go(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let p=i.channels[h],g=i.samplers[p.sampler],_=p.target,m=_.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,w=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",w)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],g=h[2],_=h[3],m=h[4],f=[];for(let x=0,v=d.length;x<v;x++){let M=d[x],b=p[x],S=g[x],C=_[x],E=m[x];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let y=n._createAnimationTracks(M,b,S,C,E);if(y)for(let R=0;R<y.length;R++)f.push(y[R])}let w=new Gs(r,void 0,f);return Ni(w,i),w})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Yv)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Vr:c.length>1?u=new zn:c.length===1?u=c[0]:u=new At,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ni(u,r),r.extensions&&nr(n,u,r),r.matrix!==void 0){let h=new $e;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new zn;n.name&&(r.name=i.createUniqueName(n.name)),Ni(r,n),n.extensions&&nr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,p]of i.associations)(d instanceof vn||d instanceof Jt)&&h.set(d,p);return u.traverse(d=>{let p=i.associations.get(d);p!=null&&h.set(d,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Es[r.path]===Es.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Es[r.path]){case Es.weights:c=Ri;break;case Es.rotation:c=Ci;break;case Es.translation:case Es.scale:c=Ii;break;default:switch(n.itemSize){case 1:c=Ri;break;case 2:case 3:default:c=Ii;break}break}let u=i.interpolation!==void 0?Hv[i.interpolation]:Os,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+Es[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ci?ed:Dc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function jv(s,e,t){let n=e.attributes,i=new _n;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new k(l[0],l[1],l[2]),new k(c[0],c[1],c[2])),a.normalized){let u=nd(so[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,l=new k;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let _=nd(so[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Rn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function qp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=td[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ot.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ni(s,e),jv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Gv(s,e.targets,t):s})}var on=(s,e,t)=>Math.max(e,Math.min(t,s));function Kv(s,e,t,n){let i=n[0]-t[0],r=n[1]-t[1],o=i*i+r*r,a=o?on(((s-t[0])*i+(e-t[1])*r)/o,0,1):0;return Math.hypot(s-t[0]-i*a,e-t[1]-r*a)}function ss(s,e,t,n=.35){return s.some(i=>(i.points||[]).some((r,o)=>o>0&&Kv(e,t,i.points[o-1],r)<=Math.max(.05,i.width/2-n)))}function jp(s,e,t,n,i,r=.35){let o=Math.max(1,Math.ceil(Math.abs(i)/.14)),a=0;for(let l=0;l<o;l++){let c=e+Math.sin(n)*i/o,u=t+Math.cos(n)*i/o;if(!ss(s,c,u,r))break;e=c,t=u,a+=i/o}return{x:e,n:t,moved:a}}var Zv=pt,Ma=class s extends Kn{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,n,i){let r=this,o=new bs(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(a))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this;function n($,W){if($.nodeType!==1)return;let I=v($),A=!1,K=null;switch($.nodeName){case"svg":W=g($,W);break;case"style":r($);break;case"g":W=g($,W);break;case"path":W=g($,W),$.hasAttribute("d")&&(K=i($));break;case"rect":W=g($,W),K=l($);break;case"polygon":W=g($,W),K=c($);break;case"polyline":W=g($,W),K=u($);break;case"circle":W=g($,W),K=h($);break;case"ellipse":W=g($,W),K=d($);break;case"line":W=g($,W),K=p($);break;case"defs":A=!0;break;case"use":W=g($,W);let oe=($.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),_e=$.viewportElement.getElementById(oe);_e?n(_e,W):console.warn("SVGLoader: 'use node' references non-existent node id: "+oe);break;default:}K&&(W.fill!==void 0&&W.fill!=="none"&&K.color.setStyle(W.fill,Zv),b(K,me),U.push(K),K.userData={node:$,style:W});let le=$.childNodes;for(let Z=0;Z<le.length;Z++){let oe=le[Z];A&&oe.nodeName!=="style"&&oe.nodeName!=="defs"||n(oe,W)}I&&(F.pop(),F.length>0?me.copy(F[F.length-1]):me.identity())}function i($){let W=new li,I=new fe,A=new fe,K=new fe,le=!0,Z=!1,oe=$.getAttribute("d");if(oe===""||oe==="none")return null;let _e=oe.match(/[a-df-z][^a-df-z]*/ig);for(let B=0,q=_e.length;B<q;B++){let j=_e[B],te=j.charAt(0),Q=j.slice(1).trim();le===!0&&(Z=!0,le=!1);let P;switch(te){case"M":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=2)I.x=P[L+0],I.y=P[L+1],A.x=I.x,A.y=I.y,L===0?W.moveTo(I.x,I.y):W.lineTo(I.x,I.y),L===0&&K.copy(I);break;case"H":P=m(Q);for(let L=0,ie=P.length;L<ie;L++)I.x=P[L],A.x=I.x,A.y=I.y,W.lineTo(I.x,I.y),L===0&&Z===!0&&K.copy(I);break;case"V":P=m(Q);for(let L=0,ie=P.length;L<ie;L++)I.y=P[L],A.x=I.x,A.y=I.y,W.lineTo(I.x,I.y),L===0&&Z===!0&&K.copy(I);break;case"L":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=2)I.x=P[L+0],I.y=P[L+1],A.x=I.x,A.y=I.y,W.lineTo(I.x,I.y),L===0&&Z===!0&&K.copy(I);break;case"C":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=6)W.bezierCurveTo(P[L+0],P[L+1],P[L+2],P[L+3],P[L+4],P[L+5]),A.x=P[L+2],A.y=P[L+3],I.x=P[L+4],I.y=P[L+5],L===0&&Z===!0&&K.copy(I);break;case"S":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=4)W.bezierCurveTo(_(I.x,A.x),_(I.y,A.y),P[L+0],P[L+1],P[L+2],P[L+3]),A.x=P[L+0],A.y=P[L+1],I.x=P[L+2],I.y=P[L+3],L===0&&Z===!0&&K.copy(I);break;case"Q":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=4)W.quadraticCurveTo(P[L+0],P[L+1],P[L+2],P[L+3]),A.x=P[L+0],A.y=P[L+1],I.x=P[L+2],I.y=P[L+3],L===0&&Z===!0&&K.copy(I);break;case"T":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=2){let be=_(I.x,A.x),Re=_(I.y,A.y);W.quadraticCurveTo(be,Re,P[L+0],P[L+1]),A.x=be,A.y=Re,I.x=P[L+0],I.y=P[L+1],L===0&&Z===!0&&K.copy(I)}break;case"A":P=m(Q,[3,4],7);for(let L=0,ie=P.length;L<ie;L+=7){if(P[L+5]==I.x&&P[L+6]==I.y)continue;let be=I.clone();I.x=P[L+5],I.y=P[L+6],A.x=I.x,A.y=I.y,o(W,P[L],P[L+1],P[L+2],P[L+3],P[L+4],be,I),L===0&&Z===!0&&K.copy(I)}break;case"m":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=2)I.x+=P[L+0],I.y+=P[L+1],A.x=I.x,A.y=I.y,L===0?W.moveTo(I.x,I.y):W.lineTo(I.x,I.y),L===0&&K.copy(I);break;case"h":P=m(Q);for(let L=0,ie=P.length;L<ie;L++)I.x+=P[L],A.x=I.x,A.y=I.y,W.lineTo(I.x,I.y),L===0&&Z===!0&&K.copy(I);break;case"v":P=m(Q);for(let L=0,ie=P.length;L<ie;L++)I.y+=P[L],A.x=I.x,A.y=I.y,W.lineTo(I.x,I.y),L===0&&Z===!0&&K.copy(I);break;case"l":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=2)I.x+=P[L+0],I.y+=P[L+1],A.x=I.x,A.y=I.y,W.lineTo(I.x,I.y),L===0&&Z===!0&&K.copy(I);break;case"c":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=6)W.bezierCurveTo(I.x+P[L+0],I.y+P[L+1],I.x+P[L+2],I.y+P[L+3],I.x+P[L+4],I.y+P[L+5]),A.x=I.x+P[L+2],A.y=I.y+P[L+3],I.x+=P[L+4],I.y+=P[L+5],L===0&&Z===!0&&K.copy(I);break;case"s":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=4)W.bezierCurveTo(_(I.x,A.x),_(I.y,A.y),I.x+P[L+0],I.y+P[L+1],I.x+P[L+2],I.y+P[L+3]),A.x=I.x+P[L+0],A.y=I.y+P[L+1],I.x+=P[L+2],I.y+=P[L+3],L===0&&Z===!0&&K.copy(I);break;case"q":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=4)W.quadraticCurveTo(I.x+P[L+0],I.y+P[L+1],I.x+P[L+2],I.y+P[L+3]),A.x=I.x+P[L+0],A.y=I.y+P[L+1],I.x+=P[L+2],I.y+=P[L+3],L===0&&Z===!0&&K.copy(I);break;case"t":P=m(Q);for(let L=0,ie=P.length;L<ie;L+=2){let be=_(I.x,A.x),Re=_(I.y,A.y);W.quadraticCurveTo(be,Re,I.x+P[L+0],I.y+P[L+1]),A.x=be,A.y=Re,I.x=I.x+P[L+0],I.y=I.y+P[L+1],L===0&&Z===!0&&K.copy(I)}break;case"a":P=m(Q,[3,4],7);for(let L=0,ie=P.length;L<ie;L+=7){if(P[L+5]==0&&P[L+6]==0)continue;let be=I.clone();I.x+=P[L+5],I.y+=P[L+6],A.x=I.x,A.y=I.y,o(W,P[L],P[L+1],P[L+2],P[L+3],P[L+4],be,I),L===0&&Z===!0&&K.copy(I)}break;case"Z":case"z":W.currentPath.autoClose=!0,W.currentPath.curves.length>0&&(I.copy(K),W.currentPath.currentPoint.copy(I),le=!0);break;default:console.warn(j)}Z=!1}return W}function r($){if(!(!$.sheet||!$.sheet.cssRules||!$.sheet.cssRules.length))for(let W=0;W<$.sheet.cssRules.length;W++){let I=$.sheet.cssRules[W];if(I.type!==1)continue;let A=I.selectorText.split(/,/gm).filter(Boolean).map(K=>K.trim());for(let K=0;K<A.length;K++){let le=Object.fromEntries(Object.entries(I.style).filter(([,Z])=>Z!==""));H[A[K]]=Object.assign(H[A[K]]||{},le)}}}function o($,W,I,A,K,le,Z,oe){if(W==0||I==0){$.lineTo(oe.x,oe.y);return}A=A*Math.PI/180,W=Math.abs(W),I=Math.abs(I);let _e=(Z.x-oe.x)/2,B=(Z.y-oe.y)/2,q=Math.cos(A)*_e+Math.sin(A)*B,j=-Math.sin(A)*_e+Math.cos(A)*B,te=W*W,Q=I*I,P=q*q,L=j*j,ie=P/te+L/Q;if(ie>1){let xe=Math.sqrt(ie);W=xe*W,I=xe*I,te=W*W,Q=I*I}let be=te*L+Q*P,Re=(te*Q-be)/be,O=Math.sqrt(Math.max(0,Re));K===le&&(O=-O);let T=O*W*j/I,J=-O*I*q/W,se=Math.cos(A)*T-Math.sin(A)*J+(Z.x+oe.x)/2,pe=Math.sin(A)*T+Math.cos(A)*J+(Z.y+oe.y)/2,re=a(1,0,(q-T)/W,(j-J)/I),Se=a((q-T)/W,(j-J)/I,(-q-T)/W,(-j-J)/I)%(Math.PI*2);$.currentPath.absellipse(se,pe,W,I,re,re+Se,le===0,A)}function a($,W,I,A){let K=$*I+W*A,le=Math.sqrt($*$+W*W)*Math.sqrt(I*I+A*A),Z=Math.acos(Math.max(-1,Math.min(1,K/le)));return $*A-W*I<0&&(Z=-Z),Z}function l($){let W=x($.getAttribute("x")||0),I=x($.getAttribute("y")||0),A=x($.getAttribute("rx")||$.getAttribute("ry")||0),K=x($.getAttribute("ry")||$.getAttribute("rx")||0),le=x($.getAttribute("width")),Z=x($.getAttribute("height")),oe=1-.551915024494,_e=new li;return _e.moveTo(W+A,I),_e.lineTo(W+le-A,I),(A!==0||K!==0)&&_e.bezierCurveTo(W+le-A*oe,I,W+le,I+K*oe,W+le,I+K),_e.lineTo(W+le,I+Z-K),(A!==0||K!==0)&&_e.bezierCurveTo(W+le,I+Z-K*oe,W+le-A*oe,I+Z,W+le-A,I+Z),_e.lineTo(W+A,I+Z),(A!==0||K!==0)&&_e.bezierCurveTo(W+A*oe,I+Z,W,I+Z-K*oe,W,I+Z-K),_e.lineTo(W,I+K),(A!==0||K!==0)&&_e.bezierCurveTo(W,I+K*oe,W+A*oe,I,W+A,I),_e}function c($){function W(le,Z,oe){let _e=x(Z),B=x(oe);K===0?A.moveTo(_e,B):A.lineTo(_e,B),K++}let I=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,A=new li,K=0;return $.getAttribute("points").replace(I,W),A.currentPath.autoClose=!0,A}function u($){function W(le,Z,oe){let _e=x(Z),B=x(oe);K===0?A.moveTo(_e,B):A.lineTo(_e,B),K++}let I=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,A=new li,K=0;return $.getAttribute("points").replace(I,W),A.currentPath.autoClose=!1,A}function h($){let W=x($.getAttribute("cx")||0),I=x($.getAttribute("cy")||0),A=x($.getAttribute("r")||0),K=new Ai;K.absarc(W,I,A,0,Math.PI*2);let le=new li;return le.subPaths.push(K),le}function d($){let W=x($.getAttribute("cx")||0),I=x($.getAttribute("cy")||0),A=x($.getAttribute("rx")||0),K=x($.getAttribute("ry")||0),le=new Ai;le.absellipse(W,I,A,K,0,Math.PI*2);let Z=new li;return Z.subPaths.push(le),Z}function p($){let W=x($.getAttribute("x1")||0),I=x($.getAttribute("y1")||0),A=x($.getAttribute("x2")||0),K=x($.getAttribute("y2")||0),le=new li;return le.moveTo(W,I),le.lineTo(A,K),le.currentPath.autoClose=!1,le}function g($,W){W=Object.assign({},W);let I={};if($.hasAttribute("class")){let Z=$.getAttribute("class").split(/\s/).filter(Boolean).map(oe=>oe.trim());for(let oe=0;oe<Z.length;oe++)I=Object.assign(I,H["."+Z[oe]])}$.hasAttribute("id")&&(I=Object.assign(I,H["#"+$.getAttribute("id")]));function A(Z,oe,_e){_e===void 0&&(_e=function(q){return q.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),q}),$.hasAttribute(Z)&&(W[oe]=_e($.getAttribute(Z))),I[Z]&&(W[oe]=_e(I[Z])),$.style&&$.style[Z]!==""&&(W[oe]=_e($.style[Z]))}function K(Z){return Math.max(0,Math.min(1,x(Z)))}function le(Z){return Math.max(0,x(Z))}return A("fill","fill"),A("fill-opacity","fillOpacity",K),A("fill-rule","fillRule"),A("opacity","opacity",K),A("stroke","stroke"),A("stroke-opacity","strokeOpacity",K),A("stroke-width","strokeWidth",le),A("stroke-linejoin","strokeLineJoin"),A("stroke-linecap","strokeLineCap"),A("stroke-miterlimit","strokeMiterLimit",le),A("visibility","visibility"),W}function _($,W){return $-(W-$)}function m($,W,I){if(typeof $!="string")throw new TypeError("Invalid input: "+typeof $);let A={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},K=0,le=1,Z=2,oe=3,_e=K,B=!0,q="",j="",te=[];function Q(be,Re,O){let T=new SyntaxError('Unexpected character "'+be+'" at index '+Re+".");throw T.partial=O,T}function P(){q!==""&&(j===""?te.push(Number(q)):te.push(Number(q)*Math.pow(10,Number(j)))),q="",j=""}let L,ie=$.length;for(let be=0;be<ie;be++){if(L=$[be],Array.isArray(W)&&W.includes(te.length%I)&&A.FLAGS.test(L)){_e=le,q=L,P();continue}if(_e===K){if(A.WHITESPACE.test(L))continue;if(A.DIGIT.test(L)||A.SIGN.test(L)){_e=le,q=L;continue}if(A.POINT.test(L)){_e=Z,q=L;continue}A.COMMA.test(L)&&(B&&Q(L,be,te),B=!0)}if(_e===le){if(A.DIGIT.test(L)){q+=L;continue}if(A.POINT.test(L)){q+=L,_e=Z;continue}if(A.EXP.test(L)){_e=oe;continue}A.SIGN.test(L)&&q.length===1&&A.SIGN.test(q[0])&&Q(L,be,te)}if(_e===Z){if(A.DIGIT.test(L)){q+=L;continue}if(A.EXP.test(L)){_e=oe;continue}A.POINT.test(L)&&q[q.length-1]==="."&&Q(L,be,te)}if(_e===oe){if(A.DIGIT.test(L)){j+=L;continue}if(A.SIGN.test(L)){if(j===""){j+=L;continue}j.length===1&&A.SIGN.test(j)&&Q(L,be,te)}}A.WHITESPACE.test(L)?(P(),_e=K,B=!1):A.COMMA.test(L)?(P(),_e=K,B=!0):A.SIGN.test(L)?(P(),_e=le,q=L):A.POINT.test(L)?(P(),_e=Z,q=L):Q(L,be,te)}return P(),te}let f=["mm","cm","in","pt","pc","px"],w={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function x($){let W="px";if(typeof $=="string"||$ instanceof String)for(let A=0,K=f.length;A<K;A++){let le=f[A];if($.endsWith(le)){W=le,$=$.substring(0,$.length-le.length);break}}let I;return W==="px"&&t.defaultUnit!=="px"?I=w.in[t.defaultUnit]/t.defaultDPI:(I=w[W][t.defaultUnit],I<0&&(I=w[W].in*t.defaultDPI)),I*parseFloat($)}function v($){if(!($.hasAttribute("transform")||$.nodeName==="use"&&($.hasAttribute("x")||$.hasAttribute("y"))))return null;let W=M($);return F.length>0&&W.premultiply(F[F.length-1]),me.copy(W),F.push(W),W}function M($){let W=new Ze,I=z;if($.nodeName==="use"&&($.hasAttribute("x")||$.hasAttribute("y"))){let A=x($.getAttribute("x")),K=x($.getAttribute("y"));W.translate(A,K)}if($.hasAttribute("transform")){let A=$.getAttribute("transform").split(")");for(let K=A.length-1;K>=0;K--){let le=A[K].trim();if(le==="")continue;let Z=le.indexOf("("),oe=le.length;if(Z>0&&Z<oe){let _e=le.slice(0,Z),B=m(le.slice(Z+1));switch(I.identity(),_e){case"translate":if(B.length>=1){let q=B[0],j=0;B.length>=2&&(j=B[1]),I.translate(q,j)}break;case"rotate":if(B.length>=1){let q=0,j=0,te=0;q=B[0]*Math.PI/180,B.length>=3&&(j=B[1],te=B[2]),G.makeTranslation(-j,-te),X.makeRotation(q),V.multiplyMatrices(X,G),G.makeTranslation(j,te),I.multiplyMatrices(G,V)}break;case"scale":if(B.length>=1){let q=B[0],j=q;B.length>=2&&(j=B[1]),I.scale(q,j)}break;case"skewX":B.length===1&&I.set(1,Math.tan(B[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":B.length===1&&I.set(1,0,0,Math.tan(B[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":B.length===6&&I.set(B[0],B[2],B[4],B[1],B[3],B[5],0,0,1);break}}W.premultiply(I)}}return W}function b($,W){function I(Z){he.set(Z.x,Z.y,1).applyMatrix3(W),Z.set(he.x,he.y)}function A(Z){let oe=Z.xRadius,_e=Z.yRadius,B=Math.cos(Z.aRotation),q=Math.sin(Z.aRotation),j=new k(oe*B,oe*q,0),te=new k(-_e*q,_e*B,0),Q=j.applyMatrix3(W),P=te.applyMatrix3(W),L=z.set(Q.x,P.x,0,Q.y,P.y,0,0,0,1),ie=G.copy(L).invert(),O=X.copy(ie).transpose().multiply(ie).elements,T=R(O[0],O[1],O[4]),J=Math.sqrt(T.rt1),se=Math.sqrt(T.rt2);if(Z.xRadius=1/J,Z.yRadius=1/se,Z.aRotation=Math.atan2(T.sn,T.cs),!((Z.aEndAngle-Z.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let re=G.set(J,0,0,0,se,0,0,0,1),Se=X.set(T.cs,T.sn,0,-T.sn,T.cs,0,0,0,1),xe=re.multiply(Se).multiply(L),Pe=we=>{let{x:ye,y:Ae}=new k(Math.cos(we),Math.sin(we),0).applyMatrix3(xe);return Math.atan2(Ae,ye)};Z.aStartAngle=Pe(Z.aStartAngle),Z.aEndAngle=Pe(Z.aEndAngle),S(W)&&(Z.aClockwise=!Z.aClockwise)}}function K(Z){let oe=E(W),_e=y(W);Z.xRadius*=oe,Z.yRadius*=_e;let B=oe>Number.EPSILON?Math.atan2(W.elements[1],W.elements[0]):Math.atan2(-W.elements[3],W.elements[4]);Z.aRotation+=B,S(W)&&(Z.aStartAngle*=-1,Z.aEndAngle*=-1,Z.aClockwise=!Z.aClockwise)}let le=$.subPaths;for(let Z=0,oe=le.length;Z<oe;Z++){let B=le[Z].curves;for(let q=0;q<B.length;q++){let j=B[q];j.isLineCurve?(I(j.v1),I(j.v2)):j.isCubicBezierCurve?(I(j.v0),I(j.v1),I(j.v2),I(j.v3)):j.isQuadraticBezierCurve?(I(j.v0),I(j.v1),I(j.v2)):j.isEllipseCurve&&(ae.set(j.aX,j.aY),I(ae),j.aX=ae.x,j.aY=ae.y,C(W)?A(j):K(j))}}}function S($){let W=$.elements;return W[0]*W[4]-W[1]*W[3]<0}function C($){let W=$.elements,I=W[0]*W[3]+W[1]*W[4];if(I===0)return!1;let A=E($),K=y($);return Math.abs(I/(A*K))>Number.EPSILON}function E($){let W=$.elements;return Math.sqrt(W[0]*W[0]+W[1]*W[1])}function y($){let W=$.elements;return Math.sqrt(W[3]*W[3]+W[4]*W[4])}function R($,W,I){let A,K,le,Z,oe,_e=$+I,B=$-I,q=Math.sqrt(B*B+4*W*W);return _e>0?(A=.5*(_e+q),oe=1/A,K=$*oe*I-W*oe*W):_e<0?K=.5*(_e-q):(A=.5*q,K=-.5*q),B>0?le=B+q:le=B-q,Math.abs(le)>2*Math.abs(W)?(oe=-2*W/le,Z=1/Math.sqrt(1+oe*oe),le=oe*Z):Math.abs(W)===0?(le=1,Z=0):(oe=-.5*le/W,le=1/Math.sqrt(1+oe*oe),Z=oe*le),B>0&&(oe=le,le=-Z,Z=oe),{rt1:A,rt2:K,cs:le,sn:Z}}let U=[],H={},F=[],z=new Ze,G=new Ze,X=new Ze,V=new Ze,ae=new fe,he=new k,me=new Ze,Me=new DOMParser().parseFromString(e,"image/svg+xml");return n(Me.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:U,xml:Me.documentElement}}static createShapes(e){let n={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},i={loc:n.ORIGIN,t:0};function r(_,m,f,w){let x=_.x,v=m.x,M=f.x,b=w.x,S=_.y,C=m.y,E=f.y,y=w.y,R=(b-M)*(S-E)-(y-E)*(x-M),U=(v-x)*(S-E)-(C-S)*(x-M),H=(y-E)*(v-x)-(b-M)*(C-S),F=R/H,z=U/H;if(H===0&&R!==0||F<=0||F>=1||z<0||z>1)return null;if(R===0&&H===0){for(let G=0;G<2;G++)if(o(G===0?f:w,_,m),i.loc==n.ORIGIN){let X=G===0?f:w;return{x:X.x,y:X.y,t:i.t}}else if(i.loc==n.BETWEEN){let X=+(x+i.t*(v-x)).toPrecision(10),V=+(S+i.t*(C-S)).toPrecision(10);return{x:X,y:V,t:i.t}}return null}else{for(let V=0;V<2;V++)if(o(V===0?f:w,_,m),i.loc==n.ORIGIN){let ae=V===0?f:w;return{x:ae.x,y:ae.y,t:i.t}}let G=+(x+F*(v-x)).toPrecision(10),X=+(S+F*(C-S)).toPrecision(10);return{x:G,y:X,t:F}}}function o(_,m,f){let w=f.x-m.x,x=f.y-m.y,v=_.x-m.x,M=_.y-m.y,b=w*M-v*x;if(_.x===m.x&&_.y===m.y){i.loc=n.ORIGIN,i.t=0;return}if(_.x===f.x&&_.y===f.y){i.loc=n.DESTINATION,i.t=1;return}if(b<-Number.EPSILON){i.loc=n.LEFT;return}if(b>Number.EPSILON){i.loc=n.RIGHT;return}if(w*v<0||x*M<0){i.loc=n.BEHIND;return}if(Math.sqrt(w*w+x*x)<Math.sqrt(v*v+M*M)){i.loc=n.BEYOND;return}let S;w!==0?S=v/w:S=M/x,i.loc=n.BETWEEN,i.t=S}function a(_,m){let f=[],w=[];for(let x=1;x<_.length;x++){let v=_[x-1],M=_[x];for(let b=1;b<m.length;b++){let S=m[b-1],C=m[b],E=r(v,M,S,C);E!==null&&f.find(y=>y.t<=E.t+Number.EPSILON&&y.t>=E.t-Number.EPSILON)===void 0&&(f.push(E),w.push(new fe(E.x,E.y)))}}return w}function l(_,m,f){let w=new fe;m.getCenter(w);let x=[];return f.forEach(v=>{v.boundingBox.containsPoint(w)&&a(_,v.points).forEach(b=>{x.push({identifier:v.identifier,isCW:v.isCW,point:b})})}),x.sort((v,M)=>v.point.x-M.point.x),x}function c(_,m,f,w,x){(x==null||x==="")&&(x="nonzero");let v=new fe;_.boundingBox.getCenter(v);let M=[new fe(f,v.y),new fe(w,v.y)],b=l(M,_.boundingBox,m);b.sort((U,H)=>U.point.x-H.point.x);let S=[],C=[];b.forEach(U=>{U.identifier===_.identifier?S.push(U):C.push(U)});let E=S[0].point.x,y=[],R=0;for(;R<C.length&&C[R].point.x<E;)y.length>0&&y[y.length-1]===C[R].identifier?y.pop():y.push(C[R].identifier),R++;if(y.push(_.identifier),x==="evenodd"){let U=y.length%2===0,H=y[y.length-2];return{identifier:_.identifier,isHole:U,for:H}}else if(x==="nonzero"){let U=!0,H=null,F=null;for(let z=0;z<y.length;z++){let G=y[z];U?(F=m[G].isCW,U=!1,H=G):F!==m[G].isCW&&(F=m[G].isCW,U=!0)}return{identifier:_.identifier,isHole:U,for:H}}else console.warn('fill-rule: "'+x+'" is currently not implemented.')}let u=999999999,h=-999999999,d=e.subPaths.map(_=>{let m=_.getPoints(),f=-999999999,w=999999999,x=-999999999,v=999999999;for(let M=0;M<m.length;M++){let b=m[M];b.y>f&&(f=b.y),b.y<w&&(w=b.y),b.x>x&&(x=b.x),b.x<v&&(v=b.x)}return h<=x&&(h=x+1),u>=v&&(u=v-1),{curves:_.curves,points:m,isCW:Mi.isClockWise(m),identifier:-1,boundingBox:new da(new fe(v,w),new fe(x,f))}});d=d.filter(_=>_.points.length>1);for(let _=0;_<d.length;_++)d[_].identifier=_;let p=d.map(_=>c(_,d,u,h,e.userData?e.userData.style.fillRule:void 0)),g=[];return d.forEach(_=>{if(!p[_.identifier].isHole){let f=new qi;f.curves=_.curves,p.filter(x=>x.isHole&&x.for===_.identifier).forEach(x=>{let v=d[x.identifier],M=new Ai;M.curves=v.curves,f.holes.push(M)}),g.push(f)}}),g}static getStrokeStyle(e,t,n,i,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",n=n!==void 0?n:"miter",i=i!==void 0?i:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:i,strokeMiterLimit:r}}static pointsToStroke(e,t,n,i){let r=[],o=[],a=[];if(s.pointsToStrokeWithBuffers(e,t,n,i,r,o,a)===0)return null;let l=new Et;return l.setAttribute("position",new Zt(r,3)),l.setAttribute("normal",new Zt(o,3)),l.setAttribute("uv",new Zt(a,2)),l}static pointsToStrokeWithBuffers(e,t,n,i,r,o,a,l){let c=new fe,u=new fe,h=new fe,d=new fe,p=new fe,g=new fe,_=new fe,m=new fe,f=new fe,w=new fe,x=new fe,v=new fe,M=new fe,b=new fe,S=new fe,C=new fe,E=new fe;n=n!==void 0?n:12,i=i!==void 0?i:.001,l=l!==void 0?l:0,e=B(e);let y=e.length;if(y<2)return 0;let R=e[0].equals(e[y-1]),U,H=e[0],F,z=t.strokeWidth/2,G=1/(y-1),X=0,V,ae,he,me,Me=!1,ze=0,$=l*3,W=l*2;I(e[0],e[1],c).multiplyScalar(z),m.copy(e[0]).sub(c),f.copy(e[0]).add(c),w.copy(m),x.copy(f);for(let q=1;q<y;q++){U=e[q],q===y-1?R?F=e[1]:F=void 0:F=e[q+1];let j=c;if(I(H,U,j),h.copy(j).multiplyScalar(z),v.copy(U).sub(h),M.copy(U).add(h),V=X+G,ae=!1,F!==void 0){I(U,F,u),h.copy(u).multiplyScalar(z),b.copy(U).sub(h),S.copy(U).add(h),he=!0,h.subVectors(F,H),j.dot(h)<0&&(he=!1),q===1&&(Me=he),h.subVectors(F,U),h.normalize();let te=Math.abs(j.dot(h));if(te>Number.EPSILON){let Q=z/te;h.multiplyScalar(-Q),d.subVectors(U,H),p.copy(d).setLength(Q).add(h),C.copy(p).negate();let P=p.length(),L=d.length();d.divideScalar(L),g.subVectors(F,U);let ie=g.length();switch(g.divideScalar(ie),d.dot(C)<L&&g.dot(C)<ie&&(ae=!0),E.copy(p).add(U),C.add(U),me=!1,ae?he?(S.copy(C),M.copy(C)):(b.copy(C),v.copy(C)):le(),t.strokeLineJoin){case"bevel":Z(he,ae,V);break;case"round":oe(he,ae),he?K(U,v,b,V,0):K(U,S,M,V,1);break;case"miter":case"miter-clip":default:let be=z*t.strokeMiterLimit/P;if(be<1)if(t.strokeLineJoin!=="miter-clip"){Z(he,ae,V);break}else oe(he,ae),he?(g.subVectors(E,v).multiplyScalar(be).add(v),_.subVectors(E,b).multiplyScalar(be).add(b),A(v,V,0),A(g,V,0),A(U,V,.5),A(U,V,.5),A(g,V,0),A(_,V,0),A(U,V,.5),A(_,V,0),A(b,V,0)):(g.subVectors(E,M).multiplyScalar(be).add(M),_.subVectors(E,S).multiplyScalar(be).add(S),A(M,V,1),A(g,V,1),A(U,V,.5),A(U,V,.5),A(g,V,1),A(_,V,1),A(U,V,.5),A(_,V,1),A(S,V,1));else ae?(he?(A(f,X,1),A(m,X,0),A(E,V,0),A(f,X,1),A(E,V,0),A(C,V,1)):(A(f,X,1),A(m,X,0),A(E,V,1),A(m,X,0),A(C,V,0),A(E,V,1)),he?b.copy(E):S.copy(E)):he?(A(v,V,0),A(E,V,0),A(U,V,.5),A(U,V,.5),A(E,V,0),A(b,V,0)):(A(M,V,1),A(E,V,1),A(U,V,.5),A(U,V,.5),A(E,V,1),A(S,V,1)),me=!0;break}}else le()}else le();!R&&q===y-1&&_e(e[0],w,x,he,!0,X),X=V,H=U,m.copy(b),f.copy(S)}if(!R)_e(U,v,M,he,!1,V);else if(ae&&r){let q=E,j=C;Me!==he&&(q=C,j=E),he?(me||Me)&&(j.toArray(r,0),j.toArray(r,9),me&&q.toArray(r,3)):(me||!Me)&&(j.toArray(r,3),j.toArray(r,9),me&&q.toArray(r,0))}return ze;function I(q,j,te){return te.subVectors(j,q),te.set(-te.y,te.x).normalize()}function A(q,j,te){r&&(r[$]=q.x,r[$+1]=q.y,r[$+2]=0,o&&(o[$]=0,o[$+1]=0,o[$+2]=1),$+=3,a&&(a[W]=j,a[W+1]=te,W+=2)),ze+=3}function K(q,j,te,Q,P){c.copy(j).sub(q).normalize(),u.copy(te).sub(q).normalize();let L=Math.PI,ie=c.dot(u);Math.abs(ie)<1&&(L=Math.abs(Math.acos(ie))),L/=n,h.copy(j);for(let be=0,Re=n-1;be<Re;be++)d.copy(h).rotateAround(q,L),A(h,Q,P),A(d,Q,P),A(q,Q,.5),h.copy(d);A(d,Q,P),A(te,Q,P),A(q,Q,.5)}function le(){A(f,X,1),A(m,X,0),A(v,V,0),A(f,X,1),A(v,V,0),A(M,V,1)}function Z(q,j,te){j?q?(A(f,X,1),A(m,X,0),A(v,V,0),A(f,X,1),A(v,V,0),A(C,V,1),A(v,te,0),A(b,te,0),A(C,te,.5)):(A(f,X,1),A(m,X,0),A(M,V,1),A(m,X,0),A(C,V,0),A(M,V,1),A(M,te,1),A(C,te,0),A(S,te,1)):q?(A(v,te,0),A(b,te,0),A(U,te,.5)):(A(M,te,1),A(S,te,0),A(U,te,.5))}function oe(q,j){j&&(q?(A(f,X,1),A(m,X,0),A(v,V,0),A(f,X,1),A(v,V,0),A(C,V,1),A(v,X,0),A(U,V,.5),A(C,V,1),A(U,V,.5),A(b,X,0),A(C,V,1)):(A(f,X,1),A(m,X,0),A(M,V,1),A(m,X,0),A(C,V,0),A(M,V,1),A(M,X,1),A(C,V,0),A(U,V,.5),A(U,V,.5),A(C,V,0),A(S,X,1)))}function _e(q,j,te,Q,P,L){switch(t.strokeLineCap){case"round":P?K(q,te,j,L,.5):K(q,j,te,L,.5);break;case"square":if(P)c.subVectors(j,q),u.set(c.y,-c.x),h.addVectors(c,u).add(q),d.subVectors(u,c).add(q),Q?(h.toArray(r,3),d.toArray(r,0),d.toArray(r,9)):(h.toArray(r,3),a[7]===1?d.toArray(r,9):h.toArray(r,9),d.toArray(r,0));else{c.subVectors(te,q),u.set(c.y,-c.x),h.addVectors(c,u).add(q),d.subVectors(u,c).add(q);let ie=r.length;Q?(h.toArray(r,ie-3),d.toArray(r,ie-6),d.toArray(r,ie-12)):(d.toArray(r,ie-6),h.toArray(r,ie-3),d.toArray(r,ie-12))}break;case"butt":default:break}}function B(q){let j=!1;for(let Q=1,P=q.length-1;Q<P;Q++)if(q[Q].distanceTo(q[Q+1])<i){j=!0;break}if(!j)return q;let te=[];te.push(q[0]);for(let Q=1,P=q.length-1;Q<P;Q++)q[Q].distanceTo(q[Q+1])>=i&&te.push(q[Q]);return te.push(q[q.length-1]),te}}};function ir({size:s=.035,opacity:e=.9,vertexColors:t=!1,color:n=15181611}={}){let i=new wi({color:n,vertexColors:t,size:s,opacity:e,transparent:!0,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1});return i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_particle_fragment>",`
   float dustRadius = length(gl_PointCoord - vec2(0.5)) * 2.0;
   if(dustRadius >= 1.0) discard;
   float dustAlpha = (1.0 - smoothstep(0.12, 0.96, dustRadius));
   diffuseColor.a *= dustAlpha;
   diffuseColor.rgb *= mix(0.72, 1.0, 1.0 - smoothstep(0.15, 0.95, dustRadius));
   if(diffuseColor.a < 0.012) discard;
  `)},i.customProgramCacheKey=()=>"visdar-gold-circular-dust-v1",i.name="Golden radial dust (no square alpha)",i}function Kp(s,e,t,n){let i={ear:t.getObjectByName("Glyph_Ear"),ke:t.getObjectByName("Glyph_Ke")};if(!i.ear||!i.ke)throw new Error("Missing basket glyph geometry");let r=e.getObjectByName("COLLECTOR_Root");r&&(r.visible=!1);let o=new zn;o.name="Collected sinograms in woven basket",e.add(o),e.updateMatrixWorld(!0);let a=null;e.traverse(y=>{/^STEER_Pivot/i.test(y.name)&&(a=y)}),a&&a.attach(o);let l=new Map,c=[],u=[],h=matchMedia("(prefers-reduced-motion: reduce)").matches,d=new k,p=new k,g=new k,_=new k,m=[[-.06,.747,-.704,.035],[.06,.747,-.704,-.035],[0,.768,-.675,.04]];function f(y){let R=y%6,U=m[R%3];return new k(U[0],U[1]+.026+(R>=3?.06:0),U[2])}function w(y){if(y.part?.path)try{let U=new Ma().parse('<svg xmlns="http://www.w3.org/2000/svg"><path d="'+y.part.path+'"/></svg>').paths.flatMap(H=>Ma.createShapes(H));if(U.length){let H=new na(U,{depth:60,bevelEnabled:!1,curveSegments:4});H.computeBoundingBox();let F=H.boundingBox.getCenter(new k),z=H.boundingBox.getSize(new k),G=.09/Math.max(z.x,z.y);H.translate(-F.x,-F.y,-F.z),H.scale(G,G,G);let X=new Ki({color:15055444,metalness:.78,roughness:.36,emissive:6042628,emissiveIntensity:.22});return new Ot(H,X)}}catch(R){console.warn("Contextual basket geometry fallback",R)}return new Ot(new ji(.09,.09),new Mn({map:y.texture,transparent:!0,depthWrite:!1,side:Ln}))}function x(y){if(y.mesh)return;let R=y.id.startsWith("radical:")||y.value==="\u53EF"?i[y.value==="\u53EF"?"ke":"ear"].clone(!0):w(y),U=y.slot%6,H=m[U%3];R.position.set(H[0],H[1]+(U>=3?.06:0),H[2]),R.rotation.set(y.texture&&!(y.id.startsWith("radical:")||y.value==="\u53EF")?-.68:0,H[3],0);for(let F of l.values())F.mesh&&F.slot%6===U&&F.slot<y.slot&&(F.mesh.visible=!1);R.name="Collected "+y.id,o.add(R),y.mesh=R,y.landed=!0,u.push({id:y.id,time:performance.now(),point:o.localToWorld(f(y.slot)).toArray()})}function v(y){s.remove(y.cloud),y.geom.dispose(),y.mat.dispose()}function M(y,R,U,H=!1,F=null){if(l.has(R))return;let z=document.createElement("canvas"),G=y.material.map.image;z.width=G.width,z.height=G.height,z.getContext("2d").drawImage(G,0,0);let X=new ai(z);X.colorSpace=pt;let V={id:R,value:U,slot:l.size,landed:!1,mesh:null,texture:X,part:F};if(l.set(R,V),h||H){x(V);return}n.updateMatrixWorld(!0),e.updateMatrixWorld(!0),p.set(1,0,0).applyQuaternion(n.quaternion),g.set(0,1,0).applyQuaternion(n.quaternion);let ae=y.material.map.image,he=ae.getContext("2d"),me=he.getImageData(0,0,ae.width,ae.height).data,Me=[];for(let oe=2;oe<ae.height;oe+=4)for(let _e=2;_e<ae.width;_e+=4)me[(oe*ae.width+_e)*4+3]>158&&Me.push([_e,oe]);let ze=Math.min(135,Math.max(50,Me.length)),$=new Float32Array(ze*3),W=new Float32Array(ze*3),I=[],A=["#f5ba31","#ffd467","#d68f1f","#efbd4a","#f7a930"].map(oe=>new Ge(oe));for(let oe=0;oe<ze;oe++){let _e=Me[Math.floor(oe*Me.length/ze)]||[ae.width/2,ae.height/2],B=y.position.clone().addScaledVector(p,(_e[0]/ae.width-.5)*y.scale.x).addScaledVector(g,(.5-_e[1]/ae.height)*y.scale.y);I.push({start:B,delay:oe%11*.006,phase:oe*2.39996,spread:.12+oe%7*.026}),B.toArray($,oe*3),A[oe%A.length].toArray(W,oe*3)}let K=new Et;K.setAttribute("position",new ut($,3).setUsage(is)),K.setAttribute("color",new ut(W,3));let le=ir({size:.034,color:16777215,vertexColors:!0,opacity:.91}),Z=new Cn(K,le);Z.name="Golden dust heading into bicycle basket",Z.frustumCulled=!1,s.add(Z),c.push({cloud:Z,geom:K,mat:le,coords:$,puffs:I,item:V,start:performance.now(),duration:820})}function b(y){if(c.length){e.updateMatrixWorld(!0);for(let R=c.length-1;R>=0;R--){let U=c[R],H=Math.max(0,(y-U.start)/U.duration);if(_.copy(o.localToWorld(f(U.item.slot))),H>1.1){x(U.item),v(U),c.splice(R,1);continue}for(let F=0;F<U.puffs.length;F++){let z=U.puffs[F],G=hi.clamp((H-z.delay)/.96,0,1),X=G*G*(3-2*G),V=Math.sin(Math.PI*G);d.copy(z.start).lerp(_,X),d.y+=V*(.3+.24*z.spread),d.x+=Math.cos(z.phase+G*5)*V*z.spread,d.z+=Math.sin(z.phase+G*5)*V*z.spread,d.toArray(U.coords,F*3)}U.geom.attributes.position.needsUpdate=!0,U.mat.size=.018+.016*(1-Math.min(H,1)),U.mat.opacity=H>.82?Math.max(.15,1-(H-.82)/.32):.98}}}function S(){for(let y of c)v(y);c.length=0;for(let y of l.values())y.mesh&&(o.remove(y.mesh),y.mesh.isMesh&&!y.id.startsWith("radical:")&&y.value!=="\u53EF"&&(y.mesh.geometry.dispose(),y.mesh.material.dispose()));for(let y of l.values())y.texture?.dispose();l.clear(),u.length=0}function C(){S()}function E(){return{oldBoxHidden:r?!r.visible:!0,items:[...l.values()].map(y=>({id:y.id,value:y.value,landed:y.landed,position:y.mesh?.position.toArray()||null})),active:c.length,dustCount:c.reduce((y,R)=>y+R.puffs.length,0),target:o.localToWorld(f(Math.min(l.size,2))).toArray(),arrivals:[...u]}}return{collect:M,tick:b,clear:S,dispose:C,snapshot:E,has:y=>l.has(y),isAnimating:()=>c.length>0}}var sr=hi.clamp,Zp=s=>Math.atan2(Math.sin(s),Math.cos(s));function Jp(s,e,t){let n=e.getObjectByName("Head"),i=e.getObjectByName("Neck"),r=e.getObjectByName("RIDER_EyeCenter"),o=e.getObjectByName("RIDER_EyeForward");if(!n||!i||!r||!o)throw Error("Missing anatomical eye anchors");let a=n.quaternion.clone(),l=i.quaternion.clone(),c=new ct,u=new ct,h=new ct,d=new ct,p=new k,g=new k,_=new k,m=new k,f=new k,w={value:.14},x=new Set;for(let G of t)G.traverse(X=>{if(!X.isMesh||!X.material)return;let ae=(Array.isArray(X.material)?X.material:[X.material]).map(he=>{let me=he.clone();return/FP collar cap/i.test(me.name)?(me.visible=!1,me):(me.isMeshStandardMaterial&&(me.onBeforeCompile=Me=>{Me.uniforms.selfEyeClip=w,Me.fragmentShader=`uniform float selfEyeClip;
`+Me.fragmentShader,Me.fragmentShader=Me.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
       // The unavoidable near-camera part of one's own shoulder/collar is
       // not visible from a real pupil. Keep hands, torso and shoes beyond it.
       if(length(vViewPosition) < selfEyeClip) discard;
     `)},me.customProgramCacheKey=()=>"nanjing-eye-self-clip-v1",x.add(me)),me)});X.material=Array.isArray(X.material)?ae:ae[0]});function v(){a.copy(n.quaternion),l.copy(i.quaternion)}function M(){n.quaternion.copy(a),i.quaternion.copy(l)}function b(){s.updateMatrixWorld(!0)}function S(G,X){G.parent.getWorldQuaternion(u),G.quaternion.copy(u.invert().multiply(X)),G.updateMatrixWorld(!0)}function C(G,X,V){G.getWorldQuaternion(h),d.setFromAxisAngle(X,V),S(G,d.multiply(h))}function E(){return r.getWorldPosition(p),o.getWorldPosition(g),s.getWorldQuaternion(c),_.copy(g).sub(p).normalize().applyQuaternion(c.clone().invert())}let y=0,R=.46,U=0,H=.5,F=new k;function z(G,X){i.quaternion.copy(l),n.quaternion.copy(a),b(),y=sr(Zp(G),-2.04,2.04),R=X;let V=Math.abs(y);U=Math.sign(y)*Math.min(V,1.52),H=sr(X,-.25,1.03);let ae=E(),he=Math.atan2(ae.x,-ae.z),me=Math.asin(sr(-ae.y,-1,1));s.getWorldQuaternion(c);let Me=sr(Zp(U-he)*.3,-.37,.37),ze=sr((H-me)*.27,-.18,.18);f.set(0,1,0).applyQuaternion(c),C(i,f,-Me),f.set(Math.cos(he+Me),0,Math.sin(he+Me)).applyQuaternion(c),C(i,f,-ze),b(),r.getWorldPosition(p),o.getWorldPosition(g),_.copy(g).sub(p).normalize(),m.set(Math.sin(U)*Math.cos(H),-Math.sin(H),-Math.cos(U)*Math.cos(H)).applyQuaternion(c).normalize();let $=new ct().setFromUnitVectors(_,m),W=2*Math.acos(sr($.w,-1,1));return W>1.08&&$.slerp(new ct,1-1.08/W),n.getWorldQuaternion(h),S(n,$.multiply(h)),b(),r.getWorldPosition(F),w.value=.135+.035*sr((Math.abs(y)-.7)/1.34,0,1),F}return{capture:v,resetToBase:M,pose:z,snapshot:()=>({eye:F.toArray(),yaw:y,boneYaw:U,pitch:R,bonePitch:H,clip:w.value,anchor:r.name,headParent:r.parent?.name})}}function $p(s,e){let t=e.scene;t.name="Player female cyclist rig";let n=e.animations.find(P=>P.name==="PedalCycle_1s")||e.animations[0];if(!n||n.duration<.5)throw new Error("Cycling animation not found");let i=["RIDER_ConnectedFP","RIDER_WaistLiner"].map(P=>t.getObjectByName(P));if(i.some(P=>!P))throw Error("Missing first person parts");let r=t.getObjectByName("RIDER_FullBody");r&&(r.visible=!1),i.forEach(P=>{P.visible=!0,P.frustumCulled=!1}),s.add(t);let o=Jp(s,t,i),a=[],l=[],c=null;s.traverse(P=>{let L=P.name;if(/^Leather_saddle|^Saddle_rail|^Leather saddle|^Saddle rail/i.test(L)&&(P.visible=!0,l.push(P)),/^STEER_Pivot/i.test(L)&&(c=P),/^(CRANK_Pivot|PEDAL_Left|PEDAL_Right|WHEEL_Front|WHEEL_Rear)/i.test(L)){let ie=L.startsWith("CRANK")?"crank":L.startsWith("PEDAL")?"pedal":"wheel";a.push({o:P,base:P.quaternion.clone(),kind:ie})}});let u=c?.quaternion.clone(),h=["Left","Right"].map(P=>({upper:t.getObjectByName(P+"_UpperArm"),lower:t.getObjectByName(P+"_LowerArm"),hand:t.getObjectByName(P+"_Hand")})).filter(P=>P.upper&&P.lower&&P.hand),d=["Left","Right"].map(P=>({side:P,upper:t.getObjectByName(P+"_UpperLeg"),lower:t.getObjectByName(P+"_LowerLeg"),hand:t.getObjectByName(P+"_Foot"),toe:t.getObjectByName(P+"_Toes")})).filter(P=>P.upper&&P.lower&&P.hand),p=t.position.clone(),g=[],_=[];t.traverse(P=>{P.isBone&&_.push({b:P,p:P.position.clone(),q:P.quaternion.clone(),s:P.scale.clone()})});function m(){for(let P of _)P.b.position.copy(P.p),P.b.quaternion.copy(P.q),P.b.scale.copy(P.s)}function f(){for(let P of _)P.p.copy(P.b.position),P.q.copy(P.b.quaternion),P.s.copy(P.b.scale)}i[0].traverse(P=>{if(!P.isSkinnedMesh)return;let L=P.geometry.attributes.skinIndex,ie=P.geometry.attributes.skinWeight;if(!L||!ie)return;let be=new Set(P.skeleton.bones.map((O,T)=>/^Left_(Foot|Toes)/.test(O.name)?T:-1).filter(O=>O>=0)),Re=[];for(let O=0;O<L.count;O++){let T=0;for(let J=0;J<4;J++)be.has(L.array[O*4+J])&&(T+=ie.array[O*4+J]);T>.8&&Re.push(O)}Re.length&&g.push({m:P,ids:Re})});let w=new ua(t),x=w.clipAction(n);x.play(),x.paused=!0,x.enabled=!0;let v=0,M=0,b=0,S=0,C=0,E=0,y="riding",R=0,U=0,H=0,F=0,z=0,G=0,X=0,V=P=>(P=hi.clamp(P,0,1),P*P*(3-2*P)),ae=.74,he=(P,L)=>(P-L+.5+1)%1-.5,me=new ct,Me=new k(1,0,0),ze=new k;function $(){let P=1/0;for(let{m:L,ids:ie}of g)for(let be of ie)L.getVertexPosition(be,ze),L.localToWorld(ze),P=Math.min(P,ze.y);return P}function W(P,{forward:L=0,turn:ie=0,speed:be=0}={}){return Math.abs(L)>.035||Math.abs(ie)>.035?(R=0,(y==="parked"||y==="settling")&&(y="starting",H=0),y==="starting"?(H+=P,U=Math.max(0,U-P/.46),H>.55&&U<.001&&(y="riding"),{drive:V((H-.12)/.4),turn:V((H-.16)/.4)}):{drive:1,turn:1}):(y==="starting"&&U<.01&&(y="riding"),Math.abs(be)<.065?(R+=P,R>.19&&y!=="parked"&&(y="settling"),y==="settling"&&(U=Math.min(1,U+P/.68),U>=1&&(y="parked"))):(R=0,y!=="starting"&&(y="riding")),{drive:1,turn:1,stop:Math.abs(be)<.065})}let I=new k(0,0,1),A=new k(0,1,0),K=new ct,le=new ct,Z=new ct,oe=new ct;function _e(P,L){P.parent.getWorldQuaternion(Z),P.quaternion.copy(Z.invert().multiply(L)),P.updateMatrixWorld(!0)}function B(P,L,ie){P.getWorldQuaternion(le),oe.setFromUnitVectors(L.normalize(),ie.normalize()),_e(P,oe.multiply(le))}function q(P,L,ie,be=null){let Re=P.upper.getWorldPosition(new k),O=P.lower.getWorldPosition(new k),T=P.hand.getWorldPosition(new k),J=Re.distanceTo(O),se=O.distanceTo(T),pe=L.clone().sub(Re),re=pe.length();if(re<1e-6||J<1e-5||se<1e-5)return;pe.divideScalar(re);let Se=hi.clamp(re,Math.abs(J-se)+1e-5,J+se-1e-5),xe=(J*J-se*se+Se*Se)/(2*Se),Pe=Math.sqrt(Math.max(0,J*J-xe*xe)),we=be?be.clone():O.clone().sub(Re);we.addScaledVector(pe,-we.dot(pe)),we.lengthSq()<1e-8&&we.set(0,-1,0),we.addScaledVector(pe,-we.dot(pe)).normalize();let ye=Re.clone().addScaledVector(pe,xe).addScaledVector(we,Pe),Ae=Re.clone().addScaledVector(pe,Se);B(P.upper,O.clone().sub(Re),ye.clone().sub(Re)),P.lower.updateMatrixWorld(!0);let He=P.lower.getWorldPosition(new k),Ne=P.hand.getWorldPosition(new k);return B(P.lower,Ne.sub(He),Ae.sub(He)),_e(P.hand,ie),P.hand.getWorldPosition(new k).distanceTo(L)}function j(P,{dt:L=0,turn:ie=0,speed:be=0}={}){if(v=(v+P*.245+1)%1,y==="settling"||y==="parked"){let Se=he(ae,v);v=(v+Math.sign(Se)*Math.min(Math.abs(Se),L*.9)+1)%1}M=(M+P/.33)%(Math.PI*2);let Re=L>0?1-Math.exp(-L*9):1;E+=(be-E)*Re,b+=(-ie*.16-b)*Re;let O=V(U),T=.29*O,J=-ie*.065*Math.min(1,E/2.5);S+=(T+J*(1-O)-S)*(L>0?1-Math.exp(-L*8):1),s.rotation.z=S,t.position.copy(p),m(),o.resetToBase(),x.time=v*n.duration,w.update(0),f(),o.capture();for(let Se of a){let xe=Se.kind==="wheel"?-M:Se.kind==="crank"?-v*2*Math.PI:v*2*Math.PI;Se.o.quaternion.copy(Se.base).multiply(K.setFromAxisAngle(I,xe))}c&&c.quaternion.copy(u),s.updateMatrixWorld(!0);let se=c?.getWorldQuaternion(new ct),pe=c?h.map(Se=>({a:Se,local:c.worldToLocal(Se.hand.getWorldPosition(new k)),q:Se.hand.getWorldQuaternion(new ct)})):[],re=d.map(Se=>({a:Se,p:Se.hand.getWorldPosition(new k),q:Se.hand.getWorldQuaternion(new ct)}));if(O>0){t.position.x-=.115*O,t.position.y-=.015*O,s.updateMatrixWorld(!0),me.setFromAxisAngle(A,s.rotation.y);let Se=s.getWorldPosition(new k),xe=Se.y;for(let Pe of re){if(Pe.a.side==="Right"){X=q(Pe.a,Pe.p,Pe.q)||0;continue}let we=new k(-.12,0,-1).applyQuaternion(me),ye=new k(-.285,.19,-.015).applyQuaternion(me).add(Se),Ae=Pe.q.clone(),He=new ct().setFromAxisAngle(Me.clone().applyQuaternion(me),-.5).multiply(Ae),Ne=Pe.p.clone().lerp(ye,O);Ne.y+=.045*Math.sin(O*Math.PI);let Ce=Ae.clone().slerp(He,O);if(z=q(Pe.a,Ne,Ce,we)||0,s.updateMatrixWorld(!0),O>.8&&g.length)for(let Je=0;Je<2;Je++){let Y=$(),Ee=(xe+.004-Y)*V((O-.8)/.2);Ne.y+=hi.clamp(Ee,-.12,.12),z=q(Pe.a,Ne,Ce,we)||0,s.updateMatrixWorld(!0)}F=$()-xe,G=Pe.a.hand.getWorldPosition(new k).distanceTo(Pe.p)}}else z=0,G=0,X=0,F=$()-s.getWorldPosition(new k).y;if(c){c.quaternion.copy(u).multiply(K.setFromAxisAngle(A,b)),s.updateMatrixWorld(!0);let Se=c.getWorldQuaternion(new ct).multiply(se.invert());C=0;for(let xe of pe)C=Math.max(C,q(xe.a,c.localToWorld(xe.local),Se.clone().multiply(xe.q))||0)}return{lean:S,cycles:v}}function te(){v=M=b=S=E=R=U=H=0,y="riding",j(0)}j(0);function Q(){let P=[];return s.updateMatrixWorld(!0),i[0].traverse(L=>{if(!L.isSkinnedMesh)return;let ie=L.geometry.attributes.position,be=L.geometry.index,Re=[];for(let O=0;O<ie.count;O++)L.getVertexPosition(O,ze),s.worldToLocal(L.localToWorld(ze)),Re.push([ze.x,ze.y,ze.z]);P.push({name:L.name,verts:Re,indices:be?Array.from(be.array):Array.from({length:ie.count},(O,T)=>T)})}),P}return{advance:j,driveInput:W,qaMesh:Q,qaFull:P=>{r&&(r.visible=P);for(let L of i)L.visible=!P},eyePose:(P,L)=>{for(let ie of l)ie.visible=!0;return o.pose(P,L)},setSteepLook:()=>{},reset:te,snapshot:()=>({eye:o.snapshot(),cycles:v,roll:M,state:y,plant:U,groundFootY:F,footError:z,leftPedalError:G,rightPedalError:X,shoeSamples:g.reduce((P,L)=>P+L.ids.length,0),legs:d.map(P=>({side:P.side,hip:P.upper.getWorldPosition(new k).toArray(),knee:P.lower.getWorldPosition(new k).toArray(),ankle:P.hand.getWorldPosition(new k).toArray(),toe:P.toe?.getWorldPosition(new k).toArray()})),steer:b,lean:S,handError:C,arms:h.length,steerNode:c?.name,body:t.name,clip:n.name,duration:n.duration,visible:i.map(P=>P.visible),joints:a.map(P=>({name:P.o.name,kind:P.kind,rotation:P.o.quaternion.toArray()}))})}}function Qp(s,e,{touch:t=!1,ground:n=.12}={}){let i=document.createElement("canvas");i.width=768,i.height=384;let r=i.getContext("2d"),o=r.createImageData(768,384),a=[214,225,230],l=[104,156,194],c=[174,178,171],u=new k(-65,75,52).normalize();for(let R=0;R<384;R++)for(let U=0;U<768;U++){let H=(R+.5)*Math.PI/384,F=(U+.5)*2*Math.PI/768,z=Math.cos(H),G=Math.pow(Math.max(0,z),.63),X=-Math.sin(H)*Math.cos(F),V=Math.sin(H)*Math.sin(F),ae=z<0?a.map((A,K)=>A+(c[K]-A)*Math.min(1,-z*2)):a.map((A,K)=>A+(l[K]-A)*G),he=F,me=z,Me=.47*Math.sin(3*he+9*me+.7)+.27*Math.sin(7*he-19*me+2)+.18*Math.cos(12*he+29*me+.6)+.08*Math.sin(18*he-47*me),ze=Math.exp(-Math.pow((z-.44)/.28,2)),$=Math.min(.62,Math.max(0,(Me-.16)*1.5))*ze*(z>0?1:0),W=.11*Math.pow(Math.max(0,X*u.x+z*u.y+V*u.z),7);ae=ae.map((A,K)=>A*(1-$)+[243,240,226][K]*$+[18,11,0][K]*W);let I=(R*768+U)*4;for(let A=0;A<3;A++)o.data[I+A]=Math.min(255,Math.round(ae[A]));o.data[I+3]=255}r.putImageData(o,0,0);let h=new ai(i);h.mapping=Ks,h.colorSpace=pt,e.background=h,e.fog&&(e.fog.color.setRGB(214/255,225/255,230/255,pt),e.fog.density=.0055);let d=256,p=128,g=new Float32Array(d*p*4),_=new k(-65,75,52).normalize(),m=new k;for(let R=0;R<p;R++)for(let U=0;U<d;U++){let H=(R+.5)*Math.PI/p,F=(U+.5)*2*Math.PI/d;m.set(-Math.sin(H)*Math.cos(F),Math.cos(H),Math.sin(H)*Math.sin(F));let z=m.y,G,X,V;z>=0?(G=.92-.48*z,X=1.03-.4*z,V=1.17-.1*z):(G=.38-.12*-z,X=.35-.1*-z,V=.28-.08*-z);let ae=Math.max(0,m.dot(_)),he=.85*Math.pow(ae,17)+4.2*Math.pow(ae,260),me=(R*d+U)*4;g[me]=G+he,g[me+1]=X+he*.85,g[me+2]=V+he*.64,g[me+3]=1}let f=new zs(g,d,p,Sn,Dn);f.mapping=Ks,f.needsUpdate=!0;let w=new no(s),x=w.fromEquirectangular(f);f.dispose(),w.dispose(),e.environment=x.texture,e.environmentIntensity=.65,s.shadowMap.enabled=!0,s.shadowMap.type=Nl,s.shadowMap.autoUpdate=!1;let v=new Xs(16774625,8884378,1.54);e.add(v);let M=new Pi(16769461,1.92);M.position.set(-65,75,52),M.castShadow=!0,M.shadow.mapSize.set(t?1024:2048,t?1024:2048),Object.assign(M.shadow.camera,{left:-114,right:114,top:108,bottom:-108,near:.5,far:240}),M.shadow.camera.updateProjectionMatrix(),M.shadow.bias=-15e-5,M.shadow.normalBias=.08,M.shadow.radius=3,e.add(M);let b=document.createElement("canvas");b.width=b.height=64;let S=b.getContext("2d"),C=S.createRadialGradient(32,32,1,32,32,31);C.addColorStop(0,"rgba(22,25,16,.34)"),C.addColorStop(.4,"rgba(22,25,16,.24)"),C.addColorStop(1,"rgba(22,25,16,0)"),S.fillStyle=C,S.fillRect(0,0,64,64);let E=new ai(b),y=new Ot(new ji(1.05,2.4),new Mn({map:E,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return y.name="Moving soft bicycle ground contact",y.rotation.x=-Math.PI/2,y.position.y=n+.008,e.add(y),{static(R){R.traverse(U=>{if(!U.isMesh)return;U.receiveShadow=!0;let H=U.material?.name||"",F=U.name||"";U.castShadow=U.isInstancedMesh||!/ground|road|water|leaf|低反差暖白路标|首件提示/.test(F)&&!/草地|水面|路标|骑行路|leaf/.test(H)}),s.shadowMap.needsUpdate=!0},actor(R){R.traverse(U=>{if(!U.isMesh)return;U.receiveShadow=!0;let H=Array.isArray(U.material)?U.material:[U.material];for(let F of H){if(!F?.isMeshStandardMaterial)continue;let z=F.name||"";/stainless/i.test(z)&&(F.roughness=.15,F.metalness=.94,F.envMapIntensity=1.25),/enamel/i.test(z)&&(F.roughness=.18,F.metalness=.45,F.envMapIntensity=1.05),/headlight/i.test(z)&&(F.roughness=.1,F.envMapIntensity=1.15),/brass/i.test(z)&&(F.roughness=.2,F.envMapIntensity=1.15)}})},follow(R){y.position.x=R.x,y.position.z=-R.n,y.rotation.z=R.h},dispose(){h.dispose(),x.dispose(),E.dispose(),y.geometry.dispose(),y.material.dispose(),M.shadow.map?.dispose()}}}var em={fr:{gate:"Tiens, deux cl\xE9s dor\xE9es\u202F! Une seule suffit pour commencer.",firstLeft:"Et voil\xE0\u202F! Il me reste la cl\xE9 de droite \xE0 ramasser.",firstRight:"Et voil\xE0\u202F! Il me reste la cl\xE9 de gauche \xE0 ramasser.",basket:"Mes cl\xE9s restent dans le panier. Un clic ou un contact \xE0 v\xE9lo permet de composer un sinogramme sur place.",near:"Tiens, un composant dor\xE9\u202F! Un clic ou un contact \xE0 v\xE9lo pourrait r\xE9v\xE9ler un sinogramme.",collected:"Un nouveau sinogramme se forme devant moi\u202F!",built:"\xC7a y est, un sinogramme compos\xE9\u202F! Il reste ici.",rank:"Un nouveau niveau, de nouvelles trouvailles\u202F! Les sinogrammes d\xE9j\xE0 compos\xE9s restent \xE0 leur place.",blocked:"Oups\u202F! Je peux tourner ou reculer un peu.",tooFar:"Je dois me rapprocher un peu de ce composant.",missingLeft:"Il me manque la cl\xE9 de gauche, celle des collines.",missingRight:"Il me manque la cl\xE9 de droite, celle des cit\xE9s.",resume:"Je garde mes cl\xE9s et je cherche les autres composants."},en:{gate:"Oh, two golden radicals! I only need one to start.",firstLeft:"One down! I still need to collect the radical on the right.",firstRight:"One down! I still need to collect the radical on the left.",basket:"My radicals stay in the basket. I can tap a component or ride into it to form a character right there.",near:"Oh, a golden component! Tapping or riding into it could reveal a character.",collected:"A new character is forming right here!",built:"I did it! The character stays here.",rank:"A new level, new discoveries! Completed characters stay in place.",blocked:"Oops! I can turn or back up a little.",tooFar:"I should get a little closer to that component.",missingLeft:"I still need the left hill radical.",missingRight:"I still need the right city radical.",resume:"I\u2019ll keep my radicals and look for more components."}};function tm({progress:s,guide:e,hint:t,starterHelp:n}){let a=!1,l="",c=0,u=null,h=!1,d="",p=!1,g="",_=n.querySelector(".thought-text")||n.appendChild(document.createElement("span"));_.classList.add("thought-text");let m=window.matchMedia("(prefers-reduced-motion: reduce)");function f(G){G.classList.remove("thought-reveal"),!m.matches&&(G.offsetWidth,G.classList.add("thought-reveal"))}let w=null,x=!1,v=0,M=new Map,b=!1,S=-1/0,C="visdar-nanjing-basket-seen-v1";function E(){c=s.seed,a=!1;try{a=Number(localStorage.getItem(C))===c}catch{}u=null,l="",d="",p=!1,g="",h=!1,w=null,x=!1,v=0,M.clear(),b=!1,S=-1/0}E();function y(G){u={key:G,until:0}}function R(){h=!a,a=!0;try{localStorage.setItem(C,String(c))}catch{}u=null}function U(){y("built")}function H(){h&&u?.key!=="built"&&y("resume"),h=!1}function F(){E()}function z({lang:G,ready:X,gate:V,starterLeft:ae,starterRight:he,busy:me,dialog:Me,rankOpen:ze,blocked:$,nearId:W}){let I=em[G]||em.en,A=performance.now(),K=ae?"firstLeft":he?"firstRight":"gate";(n.dataset.thought!==G+K||_.textContent!==I[K])&&(n.dataset.thought=G+K,_.textContent=I[K]),n.style.visibility=me?"hidden":"visible";let le=X&&!V&&!me;if(le&&(!p||g!==K)&&(f(n),g=K),p=le,W!==w&&(w=W||null,v=0,x=!!W&&A-(M.get(W)??-1/0)>=8500),$&&!b&&A-S>=6500&&(S=A,y("blocked")),b=$,u?.until&&A>=u.until&&(u=null),!X||!V||me||Me||ze){e.hidden=!0,d="";return}let oe=null;if(u&&["tooFar","blocked","missingLeft","missingRight"].includes(u.key))u.until||(u.until=A+3100),oe=u.key;else if(a)u?(u.until||(u.until=A+3100),oe=u.key):w&&(x||A<v)&&(x&&(x=!1,v=A+3100,M.set(w,A)),oe="near");else{a=!0;try{localStorage.setItem(C,String(c))}catch{}y("basket"),u.until=A+4800,oe="basket"}if(!oe){e.hidden=!0,l="",d="",t.dataset.thought="";return}let _e=e.hidden||d!==oe;e.hidden=!1,(l!==G+oe||t.textContent!==I[oe])&&(l=G+oe,t.textContent=I[oe],t.dataset.thought=oe),_e&&(f(e),d=oe)}return{update:z,say:y,onOpen:R,onBuilt:U,onClose:H,reset:F}}var Jv=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e));function Nc(s,e,t,n,i=.34){let r=Math.sin(n),o=Math.cos(n),a=null;for(let l of s)for(let c=1;c<l.points.length;c++){let u=l.points[c-1],h=l.points[c],d=h[0]-u[0],p=h[1]-u[1],g=Math.hypot(d,p);if(g<.015)continue;let _=d/g,m=p/g,f=on(((e-u[0])*_+(t-u[1])*m)/g,0,1),w=u[0]+f*d,x=u[1]+f*p,v=Math.hypot(e-w,t-x),M=_*r+m*o,b=Math.abs(M);if(v>l.width*.5+i+1)continue;let S=v+(1-b)*2.1;if(a&&S>=a.score)continue;let C=M>=0?1:-1,E=C*m,y=-C*_,R=on(l.width*.23,.9,Math.max(.92,l.width*.5-i-.55));a={id:l.id,cx:w,cn:x,rx:E,rn:y,alignment:b,score:S,distance:v,offset:(e-w)*E+(t-x)*y,target:R,width:l.width,tangent:Math.atan2(C*_,C*m)}}return a}function nm(s,e,t=.34){let n=Nc(s,e.x,e.n,e.h,t);if(!n||n.alignment<.68)return{...e};let i=n.cx+n.rx*n.target,r=n.cn+n.rn*n.target;return ss(s,i,r,t)?{...e,x:i,n:r}:{...e}}function im(s,e,{radius:t=.34,dt:n=.016,turn:i=0,forward:r=0,speed:o=0}={}){if(Math.abs(i)>.035||r<=0||o<.27||n<=0)return e.h;let a=Nc(s,e.x,e.n,e.h,t);if(!a||a.alignment<.72)return e.h;let l=a.target-a.offset,c=on(Math.atan2(l,4.2),-.48,.48),u=a.tangent+c,h=Jv(u,e.h),d=.85*n;return e.h+on(h*(1-Math.exp(-n*2.8)),-d,d)}function sm(s){s.updateMatrixWorld(!0);let e=null;if(s.traverse(a=>{/woven[_ ]front[_ ]basket[_ ]geometry/i.test(a.name)&&(e=a)}),!e)throw Error("Visible woven front basket not found");let t=new _n().makeEmpty(),n=new k;if(e.traverse(a=>{if(!a.isMesh||!a.geometry)return;a.geometry.computeBoundingBox();let l=a.geometry.boundingBox;if(l)for(let c=0;c<8;c++)n.set(c&1?l.max.x:l.min.x,c&2?l.max.y:l.min.y,c&4?l.max.z:l.min.z),t.expandByPoint(e.worldToLocal(a.localToWorld(n)))}),t.isEmpty())throw Error("Woven basket bounds empty");t.expandByScalar(.009);let i=new $e,r=new Ti,o=new k;return{distance(a){return s.updateMatrixWorld(!0),i.copy(e.matrixWorld).invert(),r.copy(a).applyMatrix4(i),r.intersectBox(t,o)?e.localToWorld(o).distanceTo(a.origin):1/0},project(a){s.updateMatrixWorld(!0),a.updateMatrixWorld(!0);let l=e.localToWorld(t.getCenter(new k)).project(a);return{x:(l.x+1)*innerWidth/2,y:(1-l.y)*innerHeight/2,z:l.z,bounds:[t.min.toArray(),t.max.toArray()]}}}}var $v=[[-.2,.2,.68,.96,-.9,-.46],[-.28,.28,.91,1.08,-.52,-.3],[-.075,.075,.05,.67,-.94,-.32],[-.09,.09,.04,.68,.23,.9],[-.18,.18,.23,1.05,-.32,.42],[-.23,.23,.98,1.48,-.29,.34]],rm=["#efb12c","#ffc748","#d88d18","#f6cc66","#e9a225"].map(s=>new Ge(s)),sd=(s,e,t)=>s<e?e-s:s>t?s-t:0;function Uc(s){return!!s?.sprite?.visible&&!s.collected&&!s.assembling&&(!s.impactState||s.impactState==="visible")}function om(s,e,t){let n=new $e,i=new k,r=new k,o=new k,a=new k,l=new k,c=[],u=matchMedia("(prefers-reduced-motion: reduce)").matches,h=new Set,d=w=>{i.copy(w.sprite.position).applyMatrix4(n);let x=w.sprite.scale.x*.19,v=w.sprite.scale.y*.31;return $v.some(M=>{let b=sd(i.x,M[0],M[1])/x,S=sd(i.y,M[2],M[3])/v,C=sd(i.z,M[4],M[5])/x;return b*b+S*S+C*C<=1})};function p(w){let x=w.sprite.material.map?.image,v=null;try{v=x.getContext("2d").getImageData(0,0,x.width,x.height).data}catch{}let M=[];if(v)for(let b=2;b<x.height;b+=4)for(let S=2;S<x.width;S+=4)v[(b*x.width+S)*4+3]>158&&M.push([S/x.width-.5,.5-b/x.height]);return M.length||M.push([0,0]),M}function g(w,x,v,M){let b=w.sprite.position.clone(),S=p(w),C=Math.min(104,Math.max(52,S.length)),E=new Float32Array(C*3),y=new Float32Array(C*3),R=[];o.set(1,0,0).applyQuaternion(e.quaternion),a.set(0,1,0).applyQuaternion(e.quaternion),l.set(w.x-M.x,0,-w.n+M.n),l.lengthSq()<.001&&l.set(0,0,-1),l.normalize();for(let z=0;z<C;z++){let G=S[Math.floor(z*S.length/C)]||[0,0],X=z*2.399963,V=.23+z%9*.071,ae=o.clone().multiplyScalar(G[0]*w.sprite.scale.x).addScaledVector(a,G[1]*w.sprite.scale.y),he=o.clone().multiplyScalar(Math.cos(X)*V).addScaledVector(a,Math.sin(X)*V+.13).addScaledVector(l,.12+z%4*.06);R.push({ink:ae,drift:he}),b.clone().add(ae).addScaledVector(he,x?1:0).toArray(E,z*3),rm[z%rm.length].toArray(y,z*3)}let U=new Et;U.setAttribute("position",new ut(E,3).setUsage(is)),U.setAttribute("color",new ut(y,3));let H=ir({size:.035,color:16777215,vertexColors:!0,opacity:.94}),F=new Cn(U,H);F.name=x?"Impact dust reforms in its original place":"Contact scatters golden dust (not collection)",F.frustumCulled=!1,s.add(F),c.push({token:w,born:x,start:v,duration:u?320:640,center:b,geo:U,mat:H,cloud:F,xyz:E,offsets:R})}function _(w){s.remove(w.cloud),w.geo.dispose(),w.mat.dispose()}function m(w,x,v,{moved:M=0,turned:b=0,enabled:S=!0,onContact:C=()=>!1}={}){if(!S)return;t.updateMatrixWorld(!0),n.copy(t.matrixWorld).invert();for(let y=c.length-1;y>=0;y--){let R=c[y],U=Math.min(1,Math.max(0,(v-R.start)/R.duration)),H=U*U*(3-2*U),F=R.born?1-H:H;for(let z=0;z<R.offsets.length;z++){let G=R.offsets[z];r.copy(R.center).addScaledVector(G.ink,1+F*.16).addScaledVector(G.drift,F),r.y+=Math.sin(Math.PI*F)*.13,r.toArray(R.xyz,z*3)}if(R.geo.attributes.position.needsUpdate=!0,R.mat.opacity=R.born?.28+.67*H:.95*(1-H*.87),R.mat.size=.028+.012*(1-F),U>=1){if(_(R),c.splice(y,1),!w.includes(R.token)||R.token.collected)continue;R.born&&!d(R.token)?(R.token.impactState="visible",R.token.sprite.visible=!0,R.token.impactCooldown=v+400,h.delete(R.token)):R.token.impactState="dispersed"}}let E=Math.abs(M)>.002||Math.abs(b)>.003;for(let y of w){if(y.collected)continue;let R=Math.hypot(x.x-y.x,x.n-y.n);if(y.impactState==="dispersed"){R>=2.45&&v>=(y.impactRestUntil||0)&&(y.impactState="reforming",g(y,!0,v,x));continue}!E||R>1.45||!Uc(y)||v<(y.impactCooldown||0)||!d(y)||C(y)||(y.impactState="scattering",y.impactRestUntil=v+1050,y.sprite.visible=!1,h.add(y),g(y,!1,v,x))}}function f(){c.forEach(_),c.length=0,h.clear()}return{update:m,clear:f,dispose:f,isAnimating:()=>c.length>0,snapshot:()=>({active:c.map(w=>({id:w.token.id,born:w.born})),states:[...h].map(w=>({id:w.id,state:w.impactState,x:w.x,n:w.n,visible:w.sprite.visible}))})}}var fi=s=>s>>>0;function rd(){let s=new Uint32Array(1);return globalThis.crypto?.getRandomValues?(crypto.getRandomValues(s),s[0]||1):fi(Math.random()*4294967296)||1}function Qv(s,e){let t=fi(s)^fi(e);return t=Math.imul(t^t>>>16,569420461),t=Math.imul(t^t>>>15,1935289751),fi(t^t>>>15)}function eM(s){let e=fi(s)||1;return()=>{e=fi(e+1831565813);let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),fi(t^t>>>14)/4294967296}}var ba=s=>"radical:"+s;function tM(s){if(!s||s.schema!==1||!Array.isArray(s.levels)||!Array.isArray(s.starters))throw Error("Invalid curriculum");let e=new Map,t=new Map,n=new Map(s.starters.map(r=>[ba(r.id),{...r,id:ba(r.id),kind:"radical",graphicOnly:!1}])),i=new Map;for(let r of s.levels){if(r.zh.length!==r.pinyin.length||r.count!==r.targets.length)throw Error("Invalid level");i.set(r.id,r);for(let o of r.targets){if(e.has(o.id)||!n.has(ba(o.radicalId))||!o.part?.id||!o.part.path)throw Error("Invalid target "+o.id);e.set(o.id,{...o,level:r.id,required:[ba(o.radicalId),o.part.id]}),t.has(o.part.id)||t.set(o.part.id,{...o.part,kind:"part",target:o.id})}}if(e.size!==s.totalTargets)throw Error("Curriculum total mismatch");return{data:s,levels:i,targets:e,parts:t,starters:n,inventory:new Map([...n,...t])}}function am(s,{storage:e=null,namespace:t="visdar-levels:"+s.city+":v1",seed:n=null}={}){let i=tM(s),r;if(!e&&typeof window<"u")try{e=window.localStorage}catch{}let o=s.levels[0].id,a=()=>({version:1,city:s.city,seed:n===null?rd():fi(n)||1,level:o,owned:[],built:[]});function l(x){if(!x||x.version!==1||x.city!==s.city)return a();let v=[...new Set((Array.isArray(x.owned)?x.owned:[]).filter(M=>i.inventory.has(M)))];return{version:1,city:s.city,seed:fi(x.seed)||rd(),level:i.levels.has(x.level)?x.level:o,owned:v,built:[...new Set((Array.isArray(x.built)?x.built:[]).filter(M=>i.targets.get(M)?.required.every(b=>v.includes(b))))]}}try{r=l(JSON.parse(e?.getItem(t)||"null"))}catch{r=a()}let c=()=>{try{e?.setItem(t,JSON.stringify(r))}catch{}},u=()=>({...r,owned:[...r.owned],built:[...r.built]});function h(x){return i.levels.has(x)?(r.level=x,c(),!0):!1}function d(x){return r.owned.includes(x)}function p(x){return!i.inventory.has(x)||d(x)?!1:(r.owned.push(x),c(),!0)}function g(x){let v=i.targets.get(x);return!v||!d(v.required[0])||r.built.includes(x)?!1:(d(v.required[1])||r.owned.push(v.required[1]),r.built.push(x),c(),!0)}function _(x=null){let v=r.seed;return r=a(),r.seed=x===null?rd():fi(x)||1,r.seed===v&&(r.seed=fi(v+1)||1),c(),u()}function m(x){return r=l(x),c(),u()}function f({level:x=r.level,includeOwned:v=!1}={}){let M=i.levels.get(x);if(!M)return[];let b=new Map;for(let S of M.targets){let C=S.part.id;!b.has(C)&&(v||!d(C))&&b.set(C,{...S.part,kind:"part",target:S.id,needs:ba(S.radicalId)})}return[...b.values()]}function w(x,v,{level:M=r.level,requireOwned:b=!0}={}){return b&&(!d(x)||!d(v))?[]:(M===null?[...i.targets.values()]:(i.levels.get(M)?.targets||[]).map(C=>i.targets.get(C.id))).filter(C=>C.required[0]===x&&C.required[1]===v||C.required[1]===x&&C.required[0]===v)}return{curriculum:i,getState:u,get level(){return r.level},get seed(){return r.seed},setLevel:h,has:d,collect:p,markBuilt:g,restart:_,restore:m,save:c,gateUnlocked:()=>[...i.starters.keys()].some(d),owned:()=>r.owned.map(x=>i.inventory.get(x)),levelParts:f,matches:w}}var lm=(s,e,t)=>Math.max(e,Math.min(t,s));function ro(s,e,t,n){let i=n[0]-t[0],r=n[1]-t[1],o=i*i+r*r,a=o?lm(((s-t[0])*i+(e-t[1])*r)/o,0,1):0;return Math.hypot(s-t[0]-a*i,e-t[1]-a*r)}function nM(s,e,t,n=.35){return s.some(i=>i.points.some((r,o)=>o&&ro(e,t,i.points[o-1],r)<=Math.max(.05,i.width*.5-n)))}function Fc(s,e,t){return(e[0]-s[0])*(t[1]-s[1])-(e[1]-s[1])*(t[0]-s[0])}function iM(s,e,t,n){let i=(r,o,a,l)=>Math.max(Math.min(r,o),Math.min(a,l))<=Math.min(Math.max(r,o),Math.max(a,l))+1e-8;return i(s[0],e[0],t[0],n[0])&&i(s[1],e[1],t[1],n[1])&&Fc(s,e,t)*Fc(s,e,n)<=0&&Fc(t,n,s)*Fc(t,n,e)<=0?0:Math.min(ro(...s,t,n),ro(...e,t,n),ro(...t,s,e),ro(...n,s,e))}function sM(s,e){let t=[];for(let r of s.paths||[])for(let o=1;o<r.points.length;o++){let a=r.points[o-1],l=r.points[o],c=Math.hypot(l[0]-a[0],l[1]-a[1]),u=r.width/2-e;c>.01&&u>.035&&t.push({id:r.id,a,b:l,len:c,half:u})}let n=new Set(t.filter(r=>ro(...s.spawn,r.a,r.b)<=r.half+.01)),i=!0;for(;i;){i=!1;for(let r of t)!n.has(r)&&[...n].some(o=>iM(r.a,r.b,o.a,o.b)<=r.half+o.half-.02)&&(n.add(r),i=!0)}return[...n]}function cm(s,e,{seed:t=1,level:n=1,radius:i=.35,minDistance:r=2.2,spawnClear:o=5,canPlace:a=()=>!0}={}){let l=sM(s,i);if(!l.length)throw Error("No reachable path segments");let c=eM(Qv(t,n*2654435761)),u=l.reduce((_,m)=>_+m.len,0),h=[],d=()=>{let _=c()*u;for(let m of l)if(_-=m.len,_<=0)return m;return l.at(-1)},p=(_,m,f)=>Math.hypot(_-s.spawn[0],m-s.spawn[1])>=o&&nM(s.paths,_,m,i)&&h.every(w=>Math.hypot(_-w.x,m-w.n)>=f)&&a(_,m),g=[...new Map(e.map(_=>[_.id,_])).values()];for(let _ of g){let m=null;for(let f of[r,r*.7,r*.4]){for(let w=0;w<1200;w++){let x=d(),v=.04+c()*.92,M=(c()<.5?-1:1)*lm((x.half+i)*.46,.9,Math.max(.92,x.half-.55)),b=(x.b[0]-x.a[0])/x.len,S=(x.b[1]-x.a[1])/x.len,C=x.a[0]+v*(x.b[0]-x.a[0])-S*M,E=x.a[1]+v*(x.b[1]-x.a[1])+b*M;if(p(C,E,f)){m={id:_.id,x:C,n:E,heightOffset:[.86,1.04,1.16,1.29][Math.floor(c()*4)],pathId:x.id};break}}if(m)break}if(!m)throw Error("Cannot place "+_.id+" safely");h.push({..._,...m})}return h}function Oc(s,e,t=document){let n=t.createElement("span");return n.className="level-zh",Array.from(s).forEach((i,r)=>{let o=t.createElement("span"),a=t.createElement("span"),l=t.createElement("span");o.className="level-unit",a.className="level-pinyin",l.className="level-hanzi",a.textContent=(Array.isArray(e)?e[r]:e)||"",l.textContent=i,o.append(a,l),n.append(o)}),n}function um(s,e=document){if(!s?.path)return Oc(s.glyph||"",s.pinyin||"",e);let t="http://www.w3.org/2000/svg",n=e.createElementNS(t,"svg"),i=e.createElementNS(t,"path");return n.setAttribute("viewBox",s.viewBox),n.setAttribute("role","img"),n.classList.add("level-component-graphic"),i.setAttribute("d",s.path),i.setAttribute("transform","scale(1 -1)"),i.setAttribute("fill","currentColor"),i.setAttribute("fill-rule","nonzero"),n.append(i),n}function hm(s,e=document){let t="http://www.w3.org/2000/svg",n=e.createElementNS(t,"svg");n.setAttribute("viewBox",s.diagram.viewBox),n.setAttribute("role","img"),n.setAttribute("aria-label",s.glyph),n.classList.add("level-assembly-diagram");for(let[i,r]of[[s.diagram.remainderPath,"currentColor"],[s.diagram.radicalPath,"#d59d39"]]){let o=e.createElementNS(t,"path");o.setAttribute("d",i),o.setAttribute("fill",r),o.setAttribute("transform","scale(1 -1)"),n.append(o)}return n}function dm({mount:s,progress:e,language:t="fr",onSelect:n=()=>{},onOpen:i=()=>{},onClose:r=()=>{}}){let o=s.ownerDocument,a=o.createElement("button"),l=o.createElement("div"),c=t,u=!1;a.type="button",a.className="level-select",a.setAttribute("aria-haspopup","dialog"),a.setAttribute("aria-expanded","false"),l.className="level-panel",l.setAttribute("role","dialog"),l.hidden=!0,l.setAttribute("aria-modal","false");let h="city-level-menu-"+e.curriculum.data.city;l.id=h,a.setAttribute("aria-controls",h);function d(){let x=a.getBoundingClientRect(),v=Math.min(340,innerWidth-16);l.style.width=v+"px",l.style.left=Math.max(8,Math.min(innerWidth-v-8,x.left))+"px",l.style.top=Math.max(6,Math.min(innerHeight-l.offsetHeight-8,x.bottom+6))+"px"}function p(x){let v=o.createElement("span");return v.className="level-foreign",v.textContent=x[c]||x.fr,[Oc(x.zh,x.pinyin,o),v]}function g(){let x=e.curriculum.levels.get(e.level);a.replaceChildren(...p(x));let v=o.createElement("span");v.className="level-arrow",v.textContent="\u2304",a.append(v),a.setAttribute("aria-label",(c==="fr"?"Niveau\u202F: ":"Level: ")+x[c]),l.setAttribute("aria-label",c==="fr"?"Choisir le niveau":"Choose level"),l.replaceChildren();for(let M of e.curriculum.data.levels){let b=o.createElement("button");b.type="button",b.className="level-option",b.setAttribute("aria-pressed",String(M.id===e.level)),b.append(...p(M)),b.addEventListener("click",()=>{let S=e.level;e.setLevel(M.id)&&(_(),g(),S!==M.id&&n(M.id,S))}),l.append(b)}u&&d()}function _(){u&&(u=!1,l.hidden=!0,a.setAttribute("aria-expanded","false"),r())}function m(){u||(u=!0,l.hidden=!1,a.setAttribute("aria-expanded","true"),d(),i())}function f(x){u&&!l.contains(x.target)&&!a.contains(x.target)&&_()}function w(x){x.key==="Escape"&&u&&(x.stopPropagation(),_(),a.focus())}return a.addEventListener("click",()=>u?_():m()),o.addEventListener("pointerdown",f),o.addEventListener("keydown",w,!0),window.addEventListener("resize",d),s.append(a),o.body.append(l),g(),{button:a,panel:l,refresh:g,close:_,isOpen:()=>u,setLanguage(x){c=x,g()},destroy(){_(),a.remove(),l.remove(),o.removeEventListener("pointerdown",f),o.removeEventListener("keydown",w,!0),window.removeEventListener("resize",d)}}}function fm(s,e,t,n,i,{stroke:r=!1}={}){s.save();try{if(e.path&&e.viewBox&&typeof Path2D<"u"){let[o,a,l,c]=e.viewBox.split(/\s+/).map(Number);if(!(l>0&&c>0))return!1;let u=i/Math.max(l,c);s.translate(t-(o+l/2)*u,n-(a+c/2)*u),s.scale(u,-u);let h=new Path2D(e.path);return r&&(s.lineWidth/=u,s.stroke(h)),s.fill(h),!0}return e.glyph?(s.font=i+'px "CityLevelsKai","CityKai",KaiTi,serif',s.textAlign="center",s.textBaseline="middle",r&&s.strokeText(e.glyph,t,n),s.fillText(e.glyph,t,n),!0):!1}finally{s.restore()}}function pm(s,e="fr"){return s.graphicOnly?e==="fr"?"\u27E8composant graphique\u27E9":"\u27E8graphic component\u27E9":s[e]||""}function mm(s,{onPause:e=()=>{},onResume:t=()=>{},onOpened:n=()=>{},onBuilt:i=()=>{}}={}){let r="fr",o=document.createElement("section");o.id="nanjingBag",o.hidden=!0,o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),document.body.append(o);function a(d,p){let g=document.createElement("button");return g.type="button",g.textContent=d,g.onclick=p,g}let l=(d,p)=>r==="fr"?d:p;function c(){if(o.hidden)return;o.replaceChildren();let d=document.createElement("header"),p=document.createElement("h2"),g=s.owned().filter(f=>f.kind==="radical");p.textContent=l(g.length>1?"Cl\xE9s disponibles":"Cl\xE9 disponible",g.length>1?"Available radicals":"Available radical"),d.append(p,a(l("Fermer","Close"),h)),o.append(d),o.setAttribute("aria-label",p.textContent);let _=document.createElement("div");_.className="bag-grid";for(let f of g){let w=document.createElement("div");w.className="bag-part",w.append(Oc(f.glyph,f.id.endsWith("left")?"f\xF9":"y\xEC"));let x=document.createElement("span");x.textContent=f[r],w.append(x),_.append(w)}o.append(_);let m=document.createElement("p");m.textContent=l("Ces cl\xE9s restent dans mon panier. Elles me permettent de composer les sinogrammes sur place.","These radicals stay in my basket and let me build characters right where I find them."),o.append(m)}function u(){!s.gateUnlocked()||!o.hidden||(o.hidden=!1,e(),n(),c())}function h(){o.hidden||(o.hidden=!0,t())}return document.addEventListener("keydown",d=>{d.key==="Escape"&&h(),d.key.toLowerCase()==="o"&&!d.repeat&&(o.hidden?u:h)()}),{refresh:c,open:u,close:h,setLanguage(d){r=d,c()},reset(){h()},isOpen:()=>!o.hidden,guide:()=>l("Un clic ou un contact \xE0 v\xE9lo compose un sinogramme sur place.","Tap or ride into a component to build the character in place.")}}function gm(s,e,{finish:t,draw:n}){let i=new Map,r=matchMedia("(prefers-reduced-motion: reduce)").matches,o=[16773538,16432178,14258205,16766071,16770734].map(h=>new Ge(h));function a(h,d){if(i.has(h))return;h.assembling=!0;let p=112,g=new Float32Array(p*3),_=new Float32Array(p*3);for(let M=0;M<p;M++)o[M%o.length].toArray(_,M*3);let m=new Et;m.setAttribute("position",new ut(g,3).setUsage(is)),m.setAttribute("color",new ut(_,3));let f=ir({size:.043,color:16777215,vertexColors:!0,opacity:.96}),w=new Cn(m,f);w.frustumCulled=!1,w.name="Radical dust rises from basket and spirals into character",s.add(w);let x=h.sprite.position.clone(),v=new k(...e?.snapshot().target||x.toArray());for(let M=0;M<p;M++)v.toArray(g,M*3);i.set(h,{target:d,geom:m,mat:f,cloud:w,xyz:g,center:x,source:v,born:performance.now(),duration:r?320:1060,frame:-1})}function l(h){s.remove(h.cloud),h.geom.dispose(),h.mat.dispose()}function c(h){for(let[d,p]of i){let g=Math.max(0,Math.min(1,(h-p.born)/p.duration)),_=d.sprite.position,m=Math.max(0,(g-.43)/.57),f=Math.min(12,Math.floor(m*12));f!==p.frame&&(p.frame=f,n(d,p.target,f/12));for(let w=0;w<p.xyz.length/3;w++){let x=w*2.399963,v=w%9*.012,M=Math.max(0,Math.min(1,(g-v)/.92)),b=Math.min(1,M/.36),S=b*b*(3-2*b),C=Math.max(0,(M-.36)/.64),E=C*2*Math.PI*1.35+x,y=(.36+w%7*.024)*(1-C)+.025,R=p.source.x+(_.x-p.source.x)*S+Math.cos(E)*y*S,U=p.source.y+(_.y-.3-p.source.y)*S+Math.sin(Math.PI*b)*.33+C*.65+w%5*.021,H=p.source.z+(_.z-p.source.z)*S+Math.sin(E)*y*S;p.xyz.set([R,U,H],w*3)}p.geom.attributes.position.needsUpdate=!0,p.mat.opacity=.96*(1-Math.max(0,(g-.84)/.16)),g>=1&&(l(p),i.delete(d),t(d,p.target))}}function u(){for(let[h,d]of i)l(d),h.assembling=!1;i.clear()}return{begin:a,tick:c,clear:u,isAnimating:()=>i.size>0}}var We=(s,e,t,n)=>({zh:s,pinyin:e,fr:t,en:n}),mt=(s,e,t,n)=>({art:s,fr:e,en:t,examples:n}),od={\u90FD:mt("capital","D\u016B d\xE9signe une capitale ou une grande ville. D\u014Du marque la totalit\xE9. \u961D \xE0 droite \xE9voque un lieu habit\xE9 et \u8005 est un ancien indice phon\xE9tique, sans proximit\xE9 \xE9vidente aujourd\u2019hui.","D\u016B denotes a capital or major city. D\u014Du marks inclusion of everyone or everything. Right \u961D evokes a settlement; \u8005 is a historical sound clue, not an obvious one today.",[We("\u9996\u90FD","sh\u01D2u d\u016B","capitale","capital city"),We("\u5168\u90FD","qu\xE1n d\u014Du","tous sans exception","all without exception")]),\u90A3:mt("distant","N\xE0 indique une personne, un objet ou un lieu \xE9loign\xE9 du locuteur. Le \u961D droit et le trac\xE9 gauche aident \xE0 reconna\xEEtre la forme, sans expliquer directement ce sens moderne.","N\xE0 points to a person, object or place away from the speaker. Right \u961D and the left-hand strokes help identify the shape but do not directly explain its modern meaning.",[We("\u90A3\u91CC","n\xE0 li","l\xE0-bas","over there"),We("\u90A3\u4E9B","n\xE0 xi\u0113","ces\u2026 l\xE0","those")]),\u9662:mt("courtyard","Une cour d\xE9limit\xE9e, puis un \xE9tablissement. \u961D \xE0 gauche rappelle un lieu ou un relief, et \u5B8C fournit un indice phon\xE9tique ancien plut\xF4t que son sens \xAB terminer \xBB.","An enclosed courtyard, and by extension an institution. Left \u961D recalls a place or terrain; \u5B8C gives a historical sound clue rather than its meaning of finishing.",[We("\u9662\u5B50","yu\xE0n zi","cour int\xE9rieure","courtyard"),We("\u533B\u9662","y\u012B yu\xE0n","h\xF4pital","hospital")]),\u9634:mt("shade","Ombre, obscurit\xE9 ou principe yin. Dans la forme simplifi\xE9e, \u6708 et \u961D \xE0 gauche permettent de retenir le c\xF4t\xE9 ombrag\xE9 d\u2019un relief. Ce rapprochement visuel est un moyen mn\xE9motechnique, non l\u2019\xE9tymologie compl\xE8te.","Shade, darkness or the yin principle. In the simplified form, \u6708 and left \u961D can recall the shaded side of terrain. This is a visual memory aid rather than the full etymology.",[We("\u9634\u5929","y\u012Bn ti\u0101n","temps couvert","overcast day"),We("\u9634\u5F71","y\u012Bn y\u01D0ng","ombre","shadow")]),\u963F:mt("aunt","\u0100 sert de pr\xE9fixe familier devant certains noms et appellations. \u53EF est un ancien indice phon\xE9tique et \u961D \xE0 gauche n\u2019exprime pas directement cet usage moderne.","\u0100 is a familiar prefix in some names and forms of address. \u53EF is a historical sound clue; left \u961D does not directly express this modern usage.",[We("\u963F\u59E8","\u0101 y\xED","tante, appellation famili\xE8re","aunt, familiar form of address"),We("\u963F\u5988","\u0101 m\u0101","maman","mum")]),\u9664:mt("remove","Ch\xFA signifie enlever ou \xE9carter, et peut introduire une exception. \u4F59 fournit un ancien indice phon\xE9tique. Son sens \xAB reste \xBB ne s\u2019ajoute pas litt\xE9ralement \xE0 celui de \u961D.","Ch\xFA means to remove or exclude and can introduce an exception. \u4F59 is a historical sound clue. Its meaning of remainder does not literally combine with \u961D.",[We("\u5220\u9664","sh\u0101n ch\xFA","effacer","delete"),We("\u9664\u4E86","ch\xFA le","hormis, en plus de","except for, besides")]),\u9644:mt("attach","F\xF9 exprime la proximit\xE9 ou l\u2019action d\u2019attacher et d\u2019ajouter. \u4ED8 donne un indice sonore tr\xE8s clair, f\xF9. Le sens de \u4ED8 pris seul n\u2019est pas celui de \u9644.","F\xF9 expresses being near or attaching and adding. \u4ED8 gives a clear f\xF9 sound clue. The standalone meaning of \u4ED8 is not the meaning of \u9644.",[We("\u9644\u8FD1","f\xF9 j\xECn","tout pr\xE8s","nearby"),We("\u9644\u4EF6","f\xF9 ji\xE0n","pi\xE8ce jointe","attachment")]),\u90BB:mt("neighbours","L\xEDn qualifie des personnes ou des lieux voisins. \u961D \xE0 droite \xE9voque les lieux habit\xE9s. \u4EE4 est le trac\xE9 de la forme simplifi\xE9e, dont la prononciation n\u2019est pas identique \xE0 l\xEDn.","L\xEDn describes neighbouring people or places. Right \u961D evokes settlements. \u4EE4 is part of the simplified shape, but its pronunciation is not identical to l\xEDn.",[We("\u90BB\u5C45","l\xEDn j\u016B","voisin","neighbour"),We("\u90BB\u56FD","l\xEDn gu\xF3","pays voisin","neighbouring country")]),\u9633:mt("sunshine","Soleil, lumi\xE8re ou principe yang. Dans la forme simplifi\xE9e, \u65E5 et \u961D \xE0 gauche aident \xE0 retenir l\u2019id\xE9e d\u2019un versant ensoleill\xE9. C\u2019est un rep\xE8re visuel, non l\u2019\xE9tymologie compl\xE8te.","Sun, sunlight or the yang principle. In the simplified form, \u65E5 and left \u961D can recall a sunny slope. This is a visual cue rather than the full etymology.",[We("\u9633\u5149","y\xE1ng gu\u0101ng","lumi\xE8re du soleil","sunlight"),We("\u592A\u9633","t\xE0i yang","soleil","sun")]),\u90AE:mt("mail","Y\xF3u se rapporte au courrier et aux services postaux. Le \u961D droit est li\xE9 aux lieux habit\xE9s. \u7531, \xE9galement prononc\xE9 y\xF3u, est un indice sonore dans la forme simplifi\xE9e.","Y\xF3u relates to mail and postal services. Right \u961D relates to inhabited places. \u7531, also pronounced y\xF3u, is a sound clue in the simplified form.",[We("\u90AE\u7968","y\xF3u pi\xE0o","timbre postal","postage stamp"),We("\u90AE\u5C40","y\xF3u j\xFA","bureau de poste","post office")]),\u90E8:mt("division","B\xF9 d\xE9signe une partie, une section ou un d\xE9partement. Le \u961D droit a trait aux lieux habit\xE9s; le trac\xE9 gauche sert ici de rep\xE8re de forme et n\u2019a pas \xE0 \xEAtre lu isol\xE9ment.","B\xF9 denotes a part, section or department. Right \u961D relates to settlements; the left-hand shape is a visual cue here and need not be read in isolation.",[We("\u90E8\u5206","b\xF9 fen","partie","part"),We("\u90E8\u95E8","b\xF9 m\xE9n","service, d\xE9partement","department")]),\u961F:mt("queue","Du\xEC d\xE9signe une file ou une \xE9quipe. Le \u4EBA de la forme simplifi\xE9e \xE9voque facilement un groupe de personnes, mais ce lien visuel ne constitue pas l\u2019\xE9tymologie compl\xE8te de \u961F.","Du\xEC denotes a queue or a team. \u4EBA in the simplified form readily suggests a group of people, but this visual association is not the full etymology of \u961F.",[We("\u6392\u961F","p\xE1i du\xEC","faire la queue","stand in line"),We("\u7403\u961F","qi\xFA du\xEC","\xE9quipe sportive","sports team")]),\u9645:mt("horizon","J\xEC d\xE9signe une limite, un espace entre des lieux ou un rapport. \u961D rappelle un lieu. \u793A appartient au trac\xE9 simplifi\xE9; il ne faut pas interpr\xE9ter \u9645 comme \xAB montrer une colline \xBB.","J\xEC refers to a boundary, a space between places or a relationship. \u961D recalls a place. \u793A belongs to the simplified shape; \u9645 does not mean showing a hill.",[We("\u56FD\u9645","gu\xF3 j\xEC","international","international"),We("\u5929\u9645","ti\u0101n j\xEC","horizon","horizon")]),\u964D:mt("descent","Ji\xE0ng exprime une descente ou une diminution. Xi\xE1ng signifie se rendre ou soumettre. Le \u961D gauche \xE9voque un relief; le trac\xE9 droit est reconnu ici sans lecture autonome.","Ji\xE0ng expresses descent or reduction. Xi\xE1ng means to surrender or subdue. Left \u961D evokes terrain; the right-hand shape is recognised here without an independent reading.",[We("\u4E0B\u964D","xi\xE0 ji\xE0ng","baisser, descendre","go down, decrease"),We("\u6295\u964D","t\xF3u xi\xE1ng","se rendre","surrender")]),\u90CA:mt("suburb","Ji\u0101o d\xE9signe les alentours d\u2019une ville, \xE0 la transition entre ville et campagne. \u961D \xE0 droite \xE9voque un lieu habit\xE9, tandis que \u4EA4 donne la m\xEAme prononciation ji\u0101o.","Ji\u0101o denotes the outskirts of a city, where town meets countryside. Right \u961D evokes a settlement, while \u4EA4 gives the same pronunciation ji\u0101o.",[We("\u90CA\u533A","ji\u0101o q\u016B","zone p\xE9riurbaine","suburban area"),We("\u90CA\u6E38","ji\u0101o y\xF3u","excursion \xE0 la campagne","outing to the countryside")]),\u966A:mt("company","P\xE9i signifie accompagner quelqu\u2019un ou lui tenir compagnie. Le \u961D gauche et le trac\xE9 droit sont des rep\xE8res graphiques; il n\u2019est pas n\xE9cessaire de lire le trac\xE9 seul.","P\xE9i means to accompany someone or keep them company. Left \u961D and the right-hand strokes are shape cues; the remainder need not be read independently.",[We("\u966A\u4F34","p\xE9i b\xE0n","tenir compagnie","keep someone company"),We("\u966A\u540C","p\xE9i t\xF3ng","accompagner","accompany")]),\u968F:mt("follow","Su\xED signifie suivre, accompagner un mouvement ou agir selon une situation. \u961D \xE0 gauche et le trac\xE9 simplifi\xE9 \xE0 droite servent \xE0 reconna\xEEtre le sinogramme, sans addition litt\xE9rale de significations.","Su\xED means to follow, accompany a movement or act according to circumstances. Left \u961D and the simplified right-hand strokes identify the character, without literally adding up their meanings.",[We("\u8DDF\u968F","g\u0113n su\xED","suivre","follow"),We("\u968F\u65F6","su\xED sh\xED","\xE0 tout moment","at any time")]),\u9669:mt("cliff","Xi\u01CEn d\xE9signe un danger ou ce qui pr\xE9sente un risque. Le \u961D gauche rappelle notamment les terrains difficiles. Le trac\xE9 droit simplifi\xE9 est un composant graphique \xE0 reconna\xEEtre.","Xi\u01CEn denotes danger or something risky. Left \u961D recalls such things as difficult terrain. The simplified right-hand shape is a graphic component to recognise.",[We("\u5371\u9669","w\u0113i xi\u01CEn","danger, dangereux","danger, dangerous"),We("\u5192\u9669","m\xE0o xi\u01CEn","prendre un risque","take a risk")]),\u9632:mt("shield","F\xE1ng signifie prot\xE9ger, pr\xE9venir ou se d\xE9fendre. Le \u961D gauche rappelle notamment une lev\xE9e de terre protectrice. \u65B9 est un indice de son proche: f\u0101ng et f\xE1ng partagent la syllabe.","F\xE1ng means to protect, prevent or defend. Left \u961D recalls such things as a protective earthwork. \u65B9 is a close sound clue: f\u0101ng and f\xE1ng share the same syllable.",[We("\u9884\u9632","y\xF9 f\xE1ng","pr\xE9venir","prevent"),We("\u9632\u62A4","f\xE1ng h\xF9","prot\xE9ger","protect")]),\u9694:mt("wall","G\xE9 signifie s\xE9parer deux lieux ou objets, puis s\xE9parer dans le temps. \u961D rappelle un relief ou une s\xE9paration physique. Le composant droit est ici un rep\xE8re de forme sans lecture autonome.","G\xE9 means to separate places or objects, and by extension to separate them in time. \u961D recalls terrain or a physical division. The right-hand component is a shape cue here without an independent reading.",[We("\u9694\u5F00","g\xE9 k\u0101i","s\xE9parer","separate"),We("\u9694\u58C1","g\xE9 b\xEC","\xE0 c\xF4t\xE9, voisin","next door")]),\u9636:mt("stairs","Ji\u0113 d\xE9signe une marche, un \xE9chelon ou une \xE9tape. \u961D \xE0 gauche rappelle un changement de niveau. \u4ECB donne un indice phon\xE9tique dans la forme simplifi\xE9e, sans \xEAtre lu ji\u0113 ici.","Ji\u0113 denotes a step, rank or stage. Left \u961D recalls a change in elevation. \u4ECB is a sound clue in the simplified form, but is not read ji\u0113 on its own.",[We("\u53F0\u9636","t\xE1i ji\u0113","marche d\u2019escalier","step"),We("\u9636\u6BB5","ji\u0113 du\xE0n","\xE9tape, phase","stage, phase")]),\u90CE:mt("groom","L\xE1ng d\xE9signe notamment un jeune homme dans certains mots et appellations. \u826F offre un indice de son ancien et encore proche. Le \u961D droit ne signifie pas que ce mot d\xE9signe une ville.","L\xE1ng denotes a young man in certain words and forms of address. \u826F provides a historical and still similar sound clue. Right \u961D does not mean this word denotes a city.",[We("\u65B0\u90CE","x\u012Bn l\xE1ng","jeune mari\xE9","bridegroom"),We("\u5973\u90CE","n\u01DA l\xE1ng","jeune femme","young woman")]),\u9646:mt("land","L\xF9 d\xE9signe la terre ferme par opposition \xE0 l\u2019eau. Le \u961D gauche rappelle le terrain. \u51FB fait partie de la forme simplifi\xE9e; son sens \xAB frapper \xBB n\u2019explique pas \u9646.","L\xF9 denotes dry land as opposed to water. Left \u961D recalls terrain. \u51FB belongs to the simplified shape; its meaning of striking does not explain \u9646.",[We("\u9646\u5730","l\xF9 d\xEC","terre ferme","dry land"),We("\u5927\u9646","d\xE0 l\xF9","continent","continent, mainland")]),\u964C:mt("stranger","M\xF2 d\xE9signait notamment un chemin entre les champs. Dans des mots courants, il exprime ce qui est inconnu ou \xE9tranger. \u767E est un ancien indice de son, pas le nombre cent dans ce contexte.","M\xF2 historically referred to a path between fields. In familiar words it expresses things or people that are unknown. \u767E is an old sound clue, not the number one hundred in this context.",[We("\u964C\u751F","m\xF2 sh\u0113ng","inconnu","unfamiliar"),We("\u964C\u751F\u4EBA","m\xF2 sh\u0113ng r\xE9n","personne inconnue","stranger")]),\u9650:mt("limit","Xi\xE0n signifie une limite ou le fait de restreindre. \u961D indique notamment une s\xE9paration du terrain. \u826E est un indice phon\xE9tique ancien, m\xEAme si sa prononciation actuelle diff\xE8re.","Xi\xE0n means a limit or the act of restricting. \u961D can evoke a division in terrain. \u826E is a historical sound clue, although its modern pronunciation differs.",[We("\u9650\u5236","xi\xE0n zh\xEC","limiter, restriction","restrict, restriction"),We("\u754C\u9650","ji\xE8 xi\xE0n","limite, fronti\xE8re","boundary")]),\u9635:mt("gust","Zh\xE8n d\xE9signe une formation organis\xE9e, mais aussi une rafale ou un \xE9pisode bref. Le \u961D gauche et \u8F66 composent la forme actuelle; \u8F66 ne veut pas dire que \u9635 se rapporte toujours \xE0 un v\xE9hicule.","Zh\xE8n denotes an organised formation, and also a gust or brief spell. Left \u961D and \u8F66 form the current shape; \u8F66 does not mean \u9635 always relates to a vehicle.",[We("\u9635\u5730","zh\xE8n d\xEC","position, terrain tenu","position"),We("\u4E00\u9635","y\u012B zh\xE8n","une bouff\xE9e, un bref \xE9pisode","a gust, a short spell")]),\u963B:mt("block","Z\u01D4 signifie bloquer, emp\xEAcher ou g\xEAner le passage. Le \u961D gauche rappelle un obstacle du terrain. \u4E14 est un ancien indice phon\xE9tique; son sens courant n\u2019explique pas \u963B.","Z\u01D4 means to block, prevent or obstruct passage. Left \u961D recalls an obstacle in terrain. \u4E14 is a historical sound clue; its everyday meaning does not explain \u963B.",[We("\u963B\u6B62","z\u01D4 zh\u01D0","emp\xEAcher","prevent"),We("\u963B\u788D","z\u01D4 \xE0i","entraver, entrave","hinder, obstacle")]),\u9677:mt("pit","Xi\xE0n signifie tomber ou s\u2019enfoncer dans un creux, puis se trouver pris dans une situation. \u961D \xE0 gauche rappelle le terrain. Le trac\xE9 droit \xE9voque historiquement un creux et reste graphique dans ce jeu.","Xi\xE0n means to fall or sink into a hollow, and by extension to be caught in a situation. Left \u961D recalls terrain. The right-hand shape historically evokes a hollow and is treated as graphic in this game.",[We("\u9677\u5165","xi\xE0n r\xF9","tomber dans","fall into"),We("\u9677\u9631","xi\xE0n j\u01D0ng","pi\xE8ge","trap")]),\u9690:mt("hidden","Y\u01D0n exprime le fait d\u2019\xEAtre cach\xE9 ou de dissimuler. Le \u961D gauche rappelle notamment un relief derri\xE8re lequel on peut se cacher. \u6025 appartient au trac\xE9 simplifi\xE9; son sens \xAB urgent \xBB n\u2019explique pas \u9690.","Y\u01D0n expresses being hidden or concealing. Left \u961D may recall terrain behind which one can hide. \u6025 is part of the simplified graphic form; its meaning of urgency does not explain \u9690.",[We("\u9690\u85CF","y\u01D0n c\xE1ng","cacher","hide"),We("\u9690\u5F62","y\u01D0n x\xEDng","invisible","invisible")]),\u969C:mt("screen","Zh\xE0ng d\xE9signe une barri\xE8re ou un obstacle et entre aussi dans des verbes de protection. \u961D peut rappeler un relief qui fait \xE9cran. \u7AE0 donne un indice sonore proche: zh\u0101ng et zh\xE0ng.","Zh\xE0ng denotes a barrier or obstacle and also appears in expressions of protection. \u961D can recall sheltering terrain. \u7AE0 gives a close sound clue: zh\u0101ng and zh\xE0ng.",[We("\u969C\u788D","zh\xE0ng \xE0i","obstacle","obstacle"),We("\u5C4F\u969C","p\xEDng zh\xE0ng","\xE9cran protecteur","protective barrier")])};var N={ink:"#273d3d",dark:"#294f50",teal:"#387d79",mint:"#71a99a",pale:"#abd4bb",water:"#4b8797",water2:"#7cc1cb",foam:"#c3e6dc",gold:"#b77e38",amber:"#d4a84e",light:"#f5d686",cream:"#fff0c1",soil:"#8e6650",stone:"#7e8782",stone2:"#aeb5a6",stone3:"#d4d7b8",shadow:"#455d55",gravel:"#b7ae88",brick:"#a0554b",red:"#c3634c",rust:"#713f3b",leaves:"#557968",leaf:"#87a45c",leaf2:"#c2be69",pink:"#e9ae98",skin:"#ddad82",skin2:"#f3cf9b",blue:"#697c9e",purple:"#8175a0",white:"#f0ead4"},rs=Math.round;function rM(s){let e=(M,b,S,C,E)=>{S<=0||C<=0||(s.fillStyle=E,s.fillRect(rs(M),rs(b),rs(S),rs(C)))},t=(M,b,S)=>e(M,b,1,1,S);function n(M,b,S,C,E,y=1){M=rs(M),b=rs(b),S=rs(S),C=rs(C);let R=Math.abs(S-M),U=M<S?1:-1,H=-Math.abs(C-b),F=b<C?1:-1,z=R+H;for(let G=0;G<256&&(e(M,b,y,y,E),!(M===S&&b===C));G++){let X=2*z;X>=H&&(z+=H,M+=U),X<=R&&(z+=R,b+=F)}}function i(M,b){let S=Math.max(0,Math.floor(Math.min(...M.map(E=>E[1])))),C=Math.min(48,Math.ceil(Math.max(...M.map(E=>E[1]))));for(let E=S;E<C;E++){let y=[];for(let R=0;R<M.length;R++){let[U,H]=M[R],[F,z]=M[(R+1)%M.length],G=E+.5;(H<=G&&z>G||z<=G&&H>G)&&y.push(U+(G-H)*(F-U)/(z-H))}y.sort((R,U)=>R-U);for(let R=0;R+1<y.length;R+=2){let U=Math.ceil(y[R]-.5),H=Math.floor(y[R+1]-.5);e(U,E,H-U+1,1,b)}}}function r(M,b,S,C,E){for(let y=-C;y<=C;y++){let R=Math.floor(S*Math.sqrt(Math.max(0,1-(y/C)**2)));e(M-R,b+y,R*2+1,1,E)}}function o(M,b,S,C,E=N.ink){e(M,b,S,1,E),e(M,b+C-1,S,1,E),e(M,b,1,C,E),e(M+S-1,b,1,C,E)}let a=(M=32,b=42,S=26)=>{s.save(),s.globalAlpha=.22,r(M,b,S,3,N.dark),s.restore()};function l(M,b,S=N.light){t(M,b-2,S),t(M-2,b,S),e(M-1,b,3,1,S),e(M,b-1,1,3,S),t(M+2,b,S),t(M,b+2,S)}function c(M,b,S=6,C=!0){if(r(M,b,S,S,N.gold),r(M,b,Math.max(1,S-1),Math.max(1,S-1),N.light),e(M-S+3,b-S+2,S,1,N.cream),t(M-S+2,b-S+3,N.cream),C)for(let E=0;E<8;E++){let y=E*Math.PI/4;n(M+Math.cos(y)*(S+2),b+Math.sin(y)*(S+2),M+Math.cos(y)*(S+4),b+Math.sin(y)*(S+4),N.amber)}}function u(M,b,S=N.stone3){e(M,b+3,18,3,S),e(M+3,b+1,12,5,S),e(M+6,b,6,6,S),e(M+3,b+5,12,1,N.stone2)}function h(M,b,S,C,E=N.teal,y=N.dark){i([[M,b+C],[M+Math.floor(S*.32),b+2],[M+Math.floor(S*.45),b],[M+Math.floor(S*.63),b+Math.floor(C*.3)],[M+S,b+C]],E),i([[M+Math.floor(S*.45),b],[M+Math.floor(S*.63),b+Math.floor(C*.3)],[M+S,b+C],[M+Math.floor(S*.56),b+C]],y)}function d(M,b,S=20,C=!1){let E=C?N.amber:N.leaf,y=C?N.light:N.leaf2;e(M+Math.floor(S*.36),b+7,3,S-7,N.soil),e(M+Math.floor(S*.36)+1,b+9,1,S-9,N.gold),n(M+Math.floor(S*.4),b+Math.floor(S*.55),M+3,b+6,N.soil),n(M+Math.floor(S*.4),b+Math.floor(S*.48),M+S-3,b+6,N.soil),r(M+Math.floor(S*.38),b+Math.floor(S*.32),Math.floor(S*.42),Math.floor(S*.33),N.leaves),r(M+Math.floor(S*.35),b+Math.floor(S*.29),Math.floor(S*.36),Math.floor(S*.28),E),e(M+Math.floor(S*.12),b+Math.floor(S*.15),Math.floor(S*.3),2,y),e(M+Math.floor(S*.25),b+Math.floor(S*.07),Math.floor(S*.27),2,y),t(M+Math.floor(S*.6),b+Math.floor(S*.35),y)}function p(M,b,S=20,C=19,E=N.dark,y=N.white){e(M+2,b+7,S-4,C-7,N.ink),e(M+3,b+8,S-6,C-9,y),e(M+S-6,b+9,3,C-10,N.stone2),i([[M,b+8],[M+1,b+5],[M+Math.floor(S/2),b],[M+S-1,b+5],[M+S,b+8]],E),n(M+2,b+5,M+Math.floor(S/2),b+1,N.stone),n(M+1,b+8,M+S-1,b+8,N.ink);for(let R=5;R<S-3;R+=4)n(M+R,b+5,M+R-2,b+7,N.mint);e(M+Math.floor(S/2)-2,b+C-8,5,7,N.rust),e(M+Math.floor(S/2)-1,b+C-7,3,5,N.soil),e(M+4,b+C-10,4,4,N.dark),e(M+5,b+C-9,2,2,N.light),e(M+S-8,b+C-10,4,4,N.dark),e(M+S-7,b+C-9,2,2,N.light),t(M+Math.floor(S/2)+1,b+C-4,N.light)}function g(M,b,{shirt:S=N.teal,legs:C=N.dark,hair:E=N.ink,child:y=!1,direction:R=1,walk:U=0,arm:H=0,hat:F=!1}={}){let z=y?3:4,G=y?5:7;e(M-2,b,5,1,E),e(M-3,b+1,7,z,E),e(M-2,b+2,5,z,N.skin),e(M-2,b+2,2,1,N.skin2),t(M+R,b+3,N.ink),F&&(e(M-3,b-1,7,2,N.dark),e(M-4,b+1,9,1,N.ink));let X=b+z+2;e(M-3,X,7,G,S),e(M-2,X,2,G,N.mint),n(M-3,X+1,M-5,X+G-1-H,N.skin),n(M+3,X+1,M+5,X+G-1+H,N.skin),n(M-2,X+G,M-2-U,X+G+5,C,2),n(M+1,X+G,M+1+U,X+G+5,C,2),e(M-3-U,X+G+5,3,1,N.ink),e(M+1+U,X+G+5,3,1,N.ink)}function _(M,b,S,C){e(M,b,S,C,N.rust),e(M+1,b+1,S-2,C-2,N.brick);for(let E=b+2;E<b+C-2;E+=4){e(M+1,E,S-2,1,N.red);for(let y=M+2+((E-b)%8?4:0);y<M+S-2;y+=8)e(y,E,1,4,N.rust)}e(M-1,b,S+2,2,N.stone),e(M-1,b,S+2,1,N.stone3),e(M+S-2,b+2,1,C-2,N.rust)}function m(M,b,S,C,E=N.amber){n(M,b,M+S,b+C,E,2);let y=Math.atan2(C,S),R=M+S,U=b+C;n(R,U,R-5*Math.cos(y-.68),U-5*Math.sin(y-.68),E,2),n(R,U,R-5*Math.cos(y+.68),U-5*Math.sin(y+.68),E,2)}function f(M,b,S=22,C=14){e(M,b,S,C,N.soil),e(M+1,b+1,S-2,C-2,N.white),n(M+1,b+1,M+S/2,b+C/2,N.gold),n(M+S-2,b+1,M+S/2,b+C/2,N.gold),n(M+1,b+C-2,M+S/2-3,b+C/2+1,N.gravel),n(M+S-2,b+C-2,M+S/2+4,b+C/2+1,N.gravel),e(M+2,b+2,S-4,1,N.cream)}function w(M,b,S,C=0){for(let E=0;E<S;E+=3){let y=b-(E+C)%3;n(M+E,b,M+E+((E+C)%2?1:-1),y-1,N.leaf),t(M+E,b,N.leaves)}}function x(M,b,S,C,E=0){e(M,b,S,C,N.water);for(let y=0;y<4;y++){let R=M+2+(y*11+E)%Math.max(1,S-9);e(R,b+2+y*3%Math.max(2,C-2),Math.min(S-R+M,6),1,N.water2)}}function v(M,b,S=1,C=N.amber){e(M,b,3,2,C),e(M+S,b-1,2,1,N.light),t(M-S,b+2,N.gold)}return{r:e,dot:t,line:n,poly:i,disc:r,frame:o,shadow:a,star:l,sun:c,cloud:u,hill:h,tree:d,house:p,person:g,wall:_,arrow:m,envelope:f,grass:w,water:x,leaf:v}}function ad(s,e,t=0){s.width!==64&&(s.width=64),s.height!==48&&(s.height=48);let n=s.getContext("2d",{alpha:!0});n.imageSmoothingEnabled=!1,n.clearRect(0,0,64,48);let{r:i,dot:r,line:o,poly:a,disc:l,frame:c,shadow:u,star:h,sun:d,cloud:p,hill:g,tree:_,house:m,person:f,wall:w,arrow:x,envelope:v,grass:M,water:b,leaf:S}=rM(n),C=Math.max(0,Number.isFinite(t)?t:0),E=C%4800/4800,y=Math.sin(E*Math.PI*2),R=rs(y*1.6),U=Math.floor(E*4),H=U===1?1:U===3?-1:0;switch(e){case"capital":{u(),g(1,10,26,24,N.mint,N.teal),g(37,13,24,21,N.mint,N.teal),d(47,10,5,!1),w(5,24,54,16),i(26,27,13,13,N.ink),i(28,27,9,12,N.soil),i(29,29,7,10,N.rust),m(17,7,30,22,N.ink,N.white),a([[14,23],[16,20],[32,15],[48,20],[50,23]],N.dark),i(13,23,38,2,N.ink),i(18,25,28,2,N.gold),i(20,25,1,5,N.rust),i(43,25,1,5,N.rust),l(20,32,2,3,N.red),l(43,32,2,3,N.red),r(20,31,N.light),r(43,31,N.light),U%2===0&&h(51,17,N.cream);break}case"distant":{u(),g(28,6,34,25,N.mint,N.teal),g(4,11,34,23,N.pale,N.mint),a([[5,40],[25,32],[44,28],[53,25],[57,27],[39,34],[26,41]],N.gravel),m(43,14,15,15),f(12,21,{direction:1,shirt:N.teal,arm:-1}),o(17,29,23,24,N.skin,2),o(22,24,28,22,N.amber),x(28,21,10,-3,N.gold),h(51,10-R,N.light);break}case"courtyard":{u(),a([[6,25],[35,13],[60,26],[31,41]],N.gravel),w(5,17,54,8),m(18,4,28,19),w(5,23,8,15),w(51,23,8,15),a([[13,27],[31,20],[51,27],[31,38]],N.stone3),o(17,27,32,34,N.stone),o(27,23,43,30,N.gravel),i(14,32,8,5,N.soil),i(15,32,6,1,N.amber),_(9,15,16,!0),_(37,17,14),i(41,32,7,5,N.soil),i(42,32,5,1,N.gold),S(30+R,31+U*2,1,N.amber);break}case"shade":{u(),g(2,9,37,30,N.teal,N.dark),g(23,16,36,23,N.mint,N.teal),l(47,10,8,8,N.cream),n.save(),n.globalCompositeOperation="destination-out",l(50,7,7,7,N.white),n.restore(),p(10+R,11,N.stone3),a([[25,32],[32,20],[41,33],[59,39],[25,39]],N.dark),h(55,7,N.light),r(41,5,N.cream);break}case"aunt":{u(32,42,19),f(22,11,{shirt:N.red,arm:-1,direction:1}),f(42,19,{shirt:N.teal,child:!0,direction:-1,arm:1}),o(25,21,31,16+R,N.skin,2),i(31,16+R,2,2,N.skin2),a([[33,11],[35,9],[37,11],[39,9],[41,11],[37,15]],N.red),r(35,10,N.pink);break}case"remove":{u(),i(8,38,47,2,N.gravel);for(let z=0;z<8;z++)r(10+z*3,35+z%3,N.soil),r(12+z*3,37-z%3,N.amber);let F=29+R;o(F+5,9,F-3,30,N.soil,3),o(F+6,10,F-2,30,N.gold),a([[F-8,28],[F+2,29],[F+8,37],[F-11,37]],N.gold);for(let z=-9;z<7;z+=3)o(F-4+z*.3,30,F+z,36,N.light);i(F-8,29,12,2,N.rust);for(let z=0;z<4;z++)r(15+z*3-U,32-z%2,N.cream);break}case"attach":{u(),i(9,11,27,29,N.soil),i(10,12,25,27,N.white);for(let z=16;z<34;z+=4)i(14,z,17,1,N.gravel);v(27,24,27,15);let F=37+R;o(F,7,F+7,7,N.stone,2),o(F+7,7,F+7,20,N.stone,2),o(F+7,20,F+2,20,N.stone,2),o(F+2,20,F+2,11,N.stone,2),o(F+1,7,F+7,7,N.cream),o(F+7,8,F+7,19,N.stone2);break}case"neighbours":{u(),_(1,12,18,!0),m(5,13,24,27,N.dark),m(35,13,24,27,N.rust),i(29,32,6,2,N.gravel),o(28,41,35,41,N.gravel),o(30,34,34,34,N.gold),o(29,38,35,38,N.gold),i(6,40,52,1,N.stone2),U%2===0?h(32,21,N.light):r(32,21,N.amber);break}case"sunshine":{u(),g(2,18,38,21,N.leaf,N.teal),g(22,20,39,19,N.mint,N.teal),d(35,12+R,8,!0),a([[30,27],[34,23],[40,26],[49,39],[21,39]],N.leaf2),M(8,38,43,U);break}case"mail":{u(32,43,20),i(39,31,5,11,N.dark),i(34,40,15,2,N.ink);let F=30,z=13;i(F,z+4,25,19,N.rust),i(F+1,z+3,23,18,N.red),i(F+5,z,17,4,N.red),i(F+7,z,13,1,N.pink),i(F+3,z+8,17,4,N.ink),i(F+3,z+7,17,1,N.pink),i(F+21,z+5,3,12,N.brick),v(6+U*2,19+R,19,12),x(25,25,4,0,N.amber);break}case"division":{u(31,42,24);let F=2+Math.abs(R),z=7,G=16,X=15,V=23;for(let ae=0;ae<3;ae++){let he=z+ae*(X+F),me=[N.teal,N.red,N.amber][ae];i(he,G,X,V,N.ink),i(he+1,G+1,X-2,V-2,me),i(he+2,G+2,X-4,3,[N.mint,N.pink,N.light][ae]),i(he+X-3,G+5,2,V-7,N.shadow),i(he+4,G+10,X-8,6,N.white),i(he+5,G+11,X-10,1,N.stone2)}break}case"queue":{u(),i(5,40,54,2,N.gravel);for(let F=0;F<4;F++)f(10+F*14,15+F%2,{shirt:[N.red,N.teal,N.blue,N.amber][F],direction:1,walk:F===0?H:0});x(47,8,9,0,N.amber);break}case"horizon":{u(),d(43,18+R,7,!1),g(2,15,31,14,N.mint,N.teal),g(28,17,34,12,N.pale,N.mint),b(3,29,58,12,U*4),o(3,29,60,29,N.gold),i(38+R,31,10,1,N.cream),i(41+R,34,5,1,N.light);break}case"descent":{u(),g(4,12,51,28,N.mint,N.teal),a([[8,21],[14,20],[23,28],[29,27],[38,34],[47,34],[55,38],[55,41],[45,39],[35,39],[25,32],[20,33],[10,25],[8,25]],N.gravel),x(14,11,31,23,N.cream),f(19+U*5,18+U*3,{shirt:N.red,child:!0,direction:1,walk:H});break}case"suburb":{u(),i(5,21,26,17,N.stone2);for(let F=0;F<4;F++){let z=6+F*7,G=9+F%2*6;i(z,G,6,29-G+9,N.dark),i(z+1,G+1,4,28-G+9,N.stone2);for(let X=G+3;X<35;X+=5)i(z+2,X,2,2,N.light)}a([[2,39],[35,31],[61,37],[61,42],[2,42]],N.leaf),_(44,14,22,!0),m(28,23,22,18,N.rust),M(5,41,47,U),p(30+R,8,N.stone3);break}case"company":{u(33,42,19),i(10,40,45,2,N.gravel),f(24,12,{shirt:N.red,direction:1,walk:H,arm:0}),f(39,12,{shirt:N.teal,direction:1,walk:-H,arm:0}),o(29,25,34,25,N.skin,2);for(let F=0;F<3;F++)S(7+F*19,7+F%2+R,1,F%2?N.leaf:N.amber);break}case"follow":{u(),a([[4,40],[60,40],[52,27],[34,23],[23,25],[8,31]],N.gravel);for(let F=0;F<5;F++){let z=10+F*8,G=36-F*2;i(z,G,2,3,U===F%4?N.gold:N.soil),r(z+3,G-1,N.soil)}f(18+R,17,{shirt:N.blue,walk:H,direction:1}),f(43+R,11,{shirt:N.teal,walk:H,direction:1}),x(27,13,9,-2,N.amber);break}case"cliff":{u(),a([[2,18],[17,14],[24,18],[21,40],[4,40]],N.stone),a([[17,14],[24,18],[21,41],[14,41]],N.dark),a([[39,19],[58,13],[61,20],[61,41],[41,41]],N.stone),a([[39,19],[49,16],[47,40],[42,41]],N.shadow),a([[22,36],[40,36],[48,42],[18,42]],N.water),o(26,40,36,40,N.water2),M(6,16,10),M(48,16,10),a([[32,4],[22,20],[42,20]],N.gold),a([[32,7],[25,18],[39,18]],N.light),i(31,10,2,5,N.ink),r(31,16,N.ink),r(29,24+U*3,N.stone3);break}case"shield":{u(32,42,19);for(let F=0;F<6;F++)o(6+F*9,8+(F+U*2)%6,4+F*9,12+(F+U*2)%6,N.water2);a([[17,11],[32,6],[47,11],[45,28],[41,34],[32,41],[23,34],[19,28]],N.ink),a([[19,12],[32,8],[45,12],[43,28],[39,33],[32,38],[25,33],[21,27]],N.gold),a([[22,14],[32,10],[42,14],[40,27],[37,31],[32,35],[27,31],[24,27]],N.teal),o(25,15,32,12,N.mint),o(28,25,31,28,N.cream,2),o(31,28,37,19,N.cream,2);break}case"wall":{u(),m(3,18,25,21,N.dark),_(41,18,20,!0),w(28,8,8,33),i(27,8,10,3,N.stone3),x(4,8,15,0,N.amber),x(59,8,-15,0,N.amber),S(51,11+R,-1,N.amber);break}case"stairs":{u();let F=[6,12,18,24];for(let z=0;z<4;z++){let G=5+z*12,X=F[z],V=41-X;i(G,V,12,X,N.stone),a([[G,V],[G+4,V-4],[G+16,V-4],[G+12,V]],N.stone3),i(G+1,V+1,10,2,N.stone2),i(G+11,V+2,1,X-2,N.dark)}x(9,18,35,-12,N.amber),h(51,9+R,N.light);break}case"groom":{u(32,44,12),i(26,5,12,2,N.ink),i(24,7,16,10,N.ink),i(26,9,12,11,N.skin),i(27,10,3,3,N.skin2),r(28,13,N.ink),r(35,13,N.ink),i(29,17,6,1,N.soil),i(29,19,6,3,N.skin),a([[18,25],[28,21],[36,21],[46,25],[48,41],[16,41]],N.dark),a([[27,21],[37,21],[32,37]],N.white),a([[28,23],[32,26],[36,23],[36,28],[32,26],[28,28]],N.rust),o(26,22,32,38,N.stone),o(38,23,32,38,N.stone),r(34,39,N.gold),i(37,31,6,2,N.red),l(40,29,2,2,N.pink),r(41,28,N.cream),o(40,31,39,34,N.leaf),U===1&&h(48,17,N.light);break}case"land":{u(),b(4,20,56,22,U*5),a([[4,10],[31,10],[40,19],[36,24],[25,30],[28,37],[17,42],[4,42]],N.gravel),a([[4,10],[30,11],[36,18],[32,23],[21,27],[24,35],[14,38],[4,38]],N.leaf),_(9,11,18,!0),o(30,30,37,28,N.foam),o(30,38,40,35,N.foam),i(44+R,24,11,1,N.water2);break}case"stranger":{u(32,42,25),f(17,13,{shirt:N.teal,direction:1}),f(47,13,{shirt:N.blue,direction:-1,hat:!0});for(let F=0;F<3;F++)l(29+F*4,15,1,1,F===U%3?N.light:N.amber);break}case"limit":{u(),a([[7,40],[16,24],[48,24],[57,40]],N.gravel),M(8,40,48,U);for(let F of[16,45])i(F,18,4,21,N.dark),i(F+1,18,2,20,N.stone2),i(F-1,16,6,3,N.gold),i(F,16,4,1,N.light);for(let F=20;F<44;F+=5)i(F,24,3,2,N.amber);i(29,19,7,8,N.ink),i(30,20,5,6,N.red),i(31,23,3,1,N.white);break}case"gust":{u(),_(4,9,29,!0);for(let F=0;F<4;F++){let z=25+(F*9+U*3)%31,G=8+F*7+R;S(z,G,-1,F%2?N.amber:N.leaf)}o(28,16,55,16,N.water2),o(36,21,60,21,N.mint),o(31,33,56,33,N.water2),o(56,16,59,13,N.water2),o(56,16,59,18,N.water2);break}case"block":{u(),a([[6,42],[24,19],[40,19],[58,42]],N.gravel),i(31,34,2,5,N.cream),i(31,22,2,4,N.cream);for(let F of[17,43])i(F,21,4,21,N.ink),i(F+1,22,2,19,N.stone2),i(F-2,40,8,2,N.dark);i(15,21,34,10,N.ink),i(16,22,32,8,N.cream);for(let F=16;F<45;F+=9)a([[F,22],[F+4,22],[F+8,30],[F+4,30]],N.red);U%2===0?l(18,19,2,2,N.light):l(18,19,2,2,N.amber);break}case"pit":{u(),a([[4,19],[24,12],[58,19],[60,28],[51,40],[15,40],[4,30]],N.soil),a([[10,21],[26,16],[51,22],[52,30],[44,37],[21,37],[12,30]],N.gold),a([[15,24],[28,20],[47,25],[44,34],[22,34]],N.ink),a([[19,25],[28,23],[44,27],[41,32],[24,32]],N.dark),r(29,32,N.stone2),l(29,11+U*3,3,3,N.stone2),r(28,10+U*3,N.cream),x(46,8,0,10,N.amber);break}case"hidden":{u(),f(30,16,{shirt:N.blue,direction:1}),_(2,10,29),_(31,8,31,!0),w(16,26,30,13),i(27+R,20,4,2,N.skin),r(30+R,20,N.ink),S(39,7+R,1,N.amber);break}case"screen":{u(),a([[13,11],[24,8],[24,36],[13,40]],N.ink),a([[14,12],[23,10],[23,35],[14,38]],N.teal),a([[24,8],[37,13],[37,40],[24,36]],N.ink),a([[25,10],[36,15],[36,38],[25,35]],N.white),a([[37,13],[49,8],[49,36],[37,40]],N.ink),a([[38,15],[48,10],[48,35],[38,38]],N.teal),g(26,18,10,15,N.mint,N.dark),d(33,17,2,!1),o(39,17,46,15,N.mint),o(40,26,47,23,N.mint),o(4,15+R,10,15+R,N.water2),o(4,21+R,10,21+R,N.water2),o(52,19,58,19,N.amber),h(55,12,N.light);break}default:u(32,42,15),l(32,23,12,12,N.gold),l(32,23,10,10,N.light),h(32,23,N.cream)}}var oM='<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9h4l5-4v14l-5-4H3z"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg>',Dt=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n};function aM(s){if(document.documentElement.dataset.uMuted==="true"||!window.speechSynthesis)return;let e=new SpeechSynthesisUtterance(s);e.lang="zh-CN",e.rate=.83,speechSynthesis.cancel(),speechSynthesis.speak(e)}function xm(s,e){let t=Dt("button","nj-voice sound-button");return t.type="button",t.innerHTML=oM,t.setAttribute("aria-label",e),t.onclick=()=>aM(s),t}function ym({camera:s,player:e,blocked:t=()=>!1}){let n=null,i=null,r="fr",o=null,a=-1,l=null,c=new k,u=Dt("section","nj-learning-card");u.id="nanjingLearning",u.hidden=!0,u.setAttribute("role","region"),u.setAttribute("aria-live","polite"),document.body.append(u);function h(m,f){return r==="fr"?m:f}function d(){if(!i)return;let m=od[i.glyph],f=i.radicalId==="left"?{name:"\u961D",pinyin:"f\xF9",fr:"relief, colline (\u961C)",en:"terrain, hill (\u961C)"}:{name:"\u961D",pinyin:"y\xEC",fr:"cit\xE9, agglom\xE9ration (\u9091)",en:"city, settlement (\u9091)"};u.replaceChildren();let w=Dt("div","nj-cardhead"),x=Dt("div","nj-title",h("Sinogramme d\xE9couvert","Discovered character")),v=Dt("button","nj-close","\xD7");v.type="button",v.setAttribute("aria-label",h("Fermer","Close")),v.onclick=g,w.append(x,v),u.append(w);function M(H,F,z,G){let X=Dt("div","nj-cell"),V=Dt("div","nj-pinyin",F||"");return G&&F&&V.append(xm(G,h("\xC9couter ","Listen to ")+F)),X.append(V,H,Dt("div","nj-gloss",z||"")),X}let b=Dt("div","nj-formula"),S=M(Dt("span","nj-radical-glyph",f.name),f.pinyin,f[r],i.radicalId==="left"?"\u961C":"\u9091"),C=M(um(i.part),i.part.pinyin,pm(i.part,r),i.part.glyph),E=i.readings||[i],y=M(hm(i),E.map(H=>H.pinyin).join("\u3001"),E.map(H=>H[r]).join(" ; "),E.length===1?i.glyph:null);i.radicalId==="left"?b.append(S,Dt("span","nj-op","+"),C):b.append(C,Dt("span","nj-op","+"),S),b.append(Dt("span","nj-op","="),y),u.append(b);let R=Dt("div","nj-cardbody");o=Dt("canvas","nj-pixel"),o.width=64,o.height=48,o.setAttribute("aria-hidden","true"),m?.art&&(R.append(o),ad(o,m.art,0));let U=Dt("div","nj-detail");U.append(Dt("p","nj-note",m?.[r]||i[r]));for(let H of m?.examples||[]){let F=Dt("div","nj-example");F.append(xm(H.zh,h("\xC9couter ","Listen to ")+H.zh));let z=Dt("div","nj-example-text"),G=Dt("small","nj-example-pinyin",Array.isArray(H.pinyin)?H.pinyin.join(" "):H.pinyin),X=Dt("span","nj-example-hanzi");for(let V of H.zh){let ae=Dt("span",V===i.glyph?"nj-highlight":"",V);X.append(ae)}z.append(G,X,Dt("span","nj-example-gloss",H[r])),F.append(z),U.append(F)}R.append(U),u.append(R),u.setAttribute("aria-label",i.glyph+" "+h("Explication","Explanation")),a=-1}function p(m){n=m,i=m.targetData,l=null,d(),u.hidden=!1,u.classList.remove("nj-reveal"),u.offsetWidth,u.classList.add("nj-reveal"),_(performance.now())}function g(){u.hidden=!0,n=null,i=null,o=null,l=null}function _(m){if(!n||!i)return;let f=e();if(Math.hypot(f.x-n.x,f.n-n.n)>5.8||t()){g();return}c.copy(n.sprite.position).project(s());let x=(c.x+1)*innerWidth/2,v=(1-c.y)*innerHeight/2,M=c.z>=-1&&c.z<=1&&x>=0&&x<=innerWidth&&v>=0&&v<=innerHeight;if(!l||l.w!==innerWidth||l.h!==innerHeight){let b=Math.max(9,Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u-safe-top"))||65),S=u.offsetWidth,C=u.offsetHeight;if(!S||!C)return;let E=M?x+S+34<innerWidth?x+26:x-S-26:(innerWidth-S)*.5,y=M?v-C/2:innerHeight-C-20;E=Math.max(8,Math.min(innerWidth-S-8,E)),y=Math.max(Math.min(b,innerHeight-C-8),Math.min(innerHeight-C-8,y)),u.style.left=Math.round(E)+"px",u.style.top=Math.round(y)+"px",l={w:innerWidth,h:innerHeight}}o&&Math.floor(m/180)!==a&&(a=Math.floor(m/180),ad(o,od[i.glyph].art,matchMedia("(prefers-reduced-motion: reduce)").matches?0:m))}return{show:p,hide:g,update:_,setLanguage(m){r=m,i&&(l=null,d())},isOpen:()=>!u.hidden}}function _m(s,e){let t=null,n=null,i=null,r=null,o=!1,a=!1,l=matchMedia("(prefers-reduced-motion: reduce)").matches;function c(){if(!o){o=!0;try{t=new(window.AudioContext||window.webkitAudioContext);let v=t.sampleRate*5,M=t.createBuffer(1,v,t.sampleRate),b=M.getChannelData(0),S=0,C=0;for(let H=0;H<v;H++)S=.98*S+.02*(Math.random()*2-1),C=.65*C+.35*(Math.random()*2-1),b[H]=.6*S+.4*C;let E=t.createBufferSource(),y=t.createBufferSource();E.buffer=y.buffer=M,E.loop=y.loop=!0;let R=t.createBiquadFilter();R.type="lowpass",R.frequency.value=570,R.Q.value=.4;let U=t.createBiquadFilter();U.type="bandpass",U.frequency.value=1800,U.Q.value=.8,n=t.createGain(),n.gain.value=0,i=t.createGain(),r=t.createGain(),i.gain.value=.1,r.gain.value=.05,E.connect(R).connect(i).connect(n),y.connect(U).connect(r).connect(n),n.connect(t.destination),E.start(),y.start(.2),t.resume().catch(()=>{})}catch{}}}window.addEventListener("pointerdown",c,{once:!0,capture:!0}),window.addEventListener("keydown",c,{once:!0,capture:!0});let u=l?0:60,h=new Float32Array(u*3),d=new Float32Array(u*3),p=[];for(let v=0;v<u;v++)new Ge(v%5===0?13281896:12760475).toArray(d,v*3),p.push([Math.random(),Math.random(),Math.random(),Math.random()]);let g=null,_=null,m=null;u&&(_=new Et,_.setAttribute("position",new ut(h,3).setUsage(is)),_.setAttribute("color",new ut(d,3)),m=new wi({vertexColors:!0,size:.025,transparent:!0,opacity:.26,depthWrite:!1,alphaTest:.025,sizeAttenuation:!0}),m.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <map_particle_fragment>","float radius=length(gl_PointCoord-vec2(.5))*2.; if(radius>1.) discard; diffuseColor.a*=1.-smoothstep(.2,1.,radius);")},m.customProgramCacheKey=()=>"nanjing-faint-air",g=new Cn(_,m),g.frustumCulled=!1,g.name="Subtle roadside dust in sunlight",s.add(g));let f=0;function w(v,M,b){if(t&&v-f>80){f=v,a=document.documentElement.dataset.uMuted==="true";let S=Math.min(1,b/4.7),C=.3+.7*S,E=.74+.26*Math.sin(v*65e-5);n.gain.setTargetAtTime(a||document.hidden?0:.19,t.currentTime,.25),i.gain.setTargetAtTime(C*E*.34,t.currentTime,.22),r.gain.setTargetAtTime((.08+.035*Math.sin(v*.0016))*E,t.currentTime,.35)}if(g){for(let S=0;S<u;S++){let C=p[S],E=((C[0]+v*38e-6*(.6+C[3]))%1-.5)*16,y=((C[1]+v*18e-6)%1-.5)*16;h[3*S]=M.x+E,h[3*S+1]=e+.04+C[2]*.75+.04*Math.sin(v*.002+S),h[3*S+2]=-M.n+y}_.attributes.position.needsUpdate=!0}}function x(){g&&(s.remove(g),_.dispose(),m.dispose()),t?.close().catch(()=>{})}return{update:w,dispose:x}}var Ta=null,uo=null,Vc=null,Kc=0,Em=0,hd=0,oo={id:null,count:0,at:0},dd=0;function Ts(){oo={id:null,count:0,at:0}}var pi=null,wa=null,ur=null,Fi=null,gd=null,Tt=null,ls=null,Tn=null,zc=[],lo=()=>{En.clear(),po(),Vn=0},Fe=s=>document.querySelector(s),ar=document.body,tt=ar.dataset.city,rr="/jeux/"+tt+"/",ld=tt==="nanjing"?"?v=trees-rider-v6-20261230":"",Jn=Fe("#world"),j1=Fe("#loading"),ho=Fe("#joystick"),Tm=Fe("#thumb"),or=Fe("#map"),Sa=Fe("#mapbox"),xd=Fe("#hint"),lM={fr:{prototype:"Prototype d\u2019exploration",gallery:"Galerie",map:"Carte",hideMap:"Masquer la carte",showMap:"Afficher la carte",view:"Recentrer",restart:"Recommencer",controls:"Le joystick me permet de rouler et de tourner. Je peux faire glisser le paysage pour regarder autour de moi.",desktop:"Les fl\xE8ches ou WASD me permettent de rouler. Un glissement me permet de regarder autour de moi.",loading:"Chargement du d\xE9cor 3D\u2026",sceneError:"Le d\xE9cor 3D ne peut pas \xEAtre charg\xE9. Voici son rendu Blender. Un rechargement de la page permet de r\xE9essayer.",walk:"Exploration \xE0 pied",actor:"D\xE9placement du mod\xE8le",static:"Aper\xE7u statique du mouvement, sans animation de marche ou de conduite.",example:"Exemple de composition",collect:"Collecter",near:"Un clic ou un contact \xE0 v\xE9lo compose un sinogramme sur place.",first:"Composants collect\xE9s",compose:"Composer le sinogramme",exampleDone:"Exemple assembl\xE9",reset:"Recommencer l\u2019exemple",close:"Fermer",mapLabel:"Carte et position du joueur",touch:"Joystick de d\xE9placement",camera:"Vue 3D interactive",turn:"Je pourrais tourner ou reculer pour rester sur le chemin.",helpshort:"Un glissement me permet de regarder autour de moi.",notFinal:"Version de d\xE9couverte. Les animations, les effets et le parcours p\xE9dagogique complet sont encore en d\xE9veloppement.",left:"\xE0 gauche",speech:"\xC9couter",starterTitle:"Mes deux cl\xE9s pour le d\xE9part",starterIntro:"\xC0 v\xE9lo, entre les platanes, le Qinhuai et la boucle en c\u0153ur, je compose des sinogrammes.",starterHelp:"Une cl\xE9 suffit pour partir. L\u2019autre reste pr\xE8s du d\xE9part.",starterCollected:"Ramass\xE9e",starterCount:"Cl\xE9s ramass\xE9es",starterLocked:"D\xE9placement verrouill\xE9",starterUnlock:"Je peux partir\u202F!",starterButton:"Ramasser",starterMouth:"Cl\xE9 de la bouche",starterWater:"Cl\xE9 de l\u2019eau",starterIce:"Cl\xE9 de la glace",starterMeaningNote:"Le sens associ\xE9 \xE0 cette cl\xE9 ne constitue pas une traduction de mot.",starterLeft:"Cl\xE9 de la colline, \xE0 gauche",starterRight:"Cl\xE9 de la ville, \xE0 droite",starterDistinct:"M\xEAme forme, origines et positions diff\xE9rentes."},en:{prototype:"Exploration prototype",gallery:"Game gallery",map:"Map",hideMap:"Hide map",showMap:"Show map",view:"Recenter view",restart:"Restart game",controls:"The joystick lets me ride and turn. I can drag the scene to look around.",desktop:"Arrow keys or WASD let me ride. I can drag to look around.",loading:"Loading the 3D scene\u2026",sceneError:"The 3D scene could not load. The Blender render is shown instead. Reloading the page may help.",walk:"Walking exploration",actor:"Model movement",static:"Static movement preview without walking or riding animation.",example:"Character composition example",collect:"Collect",near:"Tapping or riding into a component builds a character in place.",first:"Collected components",compose:"Compose the character",exampleDone:"Example completed",reset:"Restart the example",close:"Close",mapLabel:"Map and player position",touch:"Movement joystick",camera:"Interactive 3D view",turn:"I could turn or back up to stay on the path.",helpshort:"I can drag to look around.",notFinal:"Early exploration preview. Animations, effects and the complete learning experience are still in development.",left:"on the left",speech:"Listen",starterTitle:"My two starting radicals",starterIntro:"I cycle along plane-tree avenues and the Qinhuai, follow a heart-shaped loop and build Chinese characters.",starterHelp:"One radical is enough to start. The other stays near the starting point.",starterCollected:"Collected",starterCount:"Radicals collected",starterLocked:"Movement locked",starterUnlock:"I can set off now!",starterButton:"Collect",starterMouth:"Mouth radical",starterWater:"Water radical",starterIce:"Ice radical",starterMeaningNote:"A radical\u2019s associated meaning is not a standalone vocabulary translation.",starterLeft:"Hill radical, left",starterRight:"City radical, right",starterDistinct:"Same shape, different origins and positions."}},Kt=document.cookie.match(/(?:^|;\s*)visdar-language=(fr|en)(?:;|$)/)?.[1]||(/^fr(?:-|$)/i.test(navigator.language||"")?"fr":"en"),xt=null,Bc=null,Gn=[],qe={x:0,n:0,h:0},Gt={x:0,n:0,h:0},xi=.1,Ui=.36,Nt=!1,Rt,gt,dn,Nn,Ea,wm,Hc,Am=!1,Bt=!1,Rm=0,fn=null,Wt=null,mi=0,as=0,Vn=0,an={x:0,y:0,id:null},En=new Set,jt=null,cd=0,Gc=0,gi=new Set,Xt=[],os=!1,nn=null,ao=!1,Ut=[],at=!1,Wc=0,cM={chengdu:[{id:"mouth",value:"\u53E3",label:"starterMouth"}],eerduosi:[{id:"water",value:"\u6C35",label:"starterWater"},{id:"ice",value:"\u51AB",label:"starterIce"}],nanjing:[{id:"left",value:"\u961D",caption:"\u5DE6\u961C",label:"starterLeft"},{id:"right",value:"\u961D",caption:"\u53F3\u9091",label:"starterRight"}]},it=s=>lM[Kt][s]||s,vm=0,Mm="",co=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,uM=s=>s?.charAt(0).toUpperCase()+s?.slice(1),hM={chengdu:["Ch\xE9ng","d\u016B"],nanjing:["N\xE1n","j\u012Bng"],eerduosi:["\xC8","\u011Br","du\u014D","s\u012B"]};function Xc(){let s=Fe("#topbar").getBoundingClientRect().bottom+7,e=document.documentElement.style;if(e.setProperty("--hudtop",s+"px"),tt==="nanjing"){let t=Fe("#langs").getBoundingClientRect(),n=Fe("#heading").getBoundingClientRect();if(e.setProperty("--nanjingMapTop",t.bottom+7+"px"),e.setProperty("--nanjingMapRight",Math.max(7,innerWidth-t.right)+"px"),e.setProperty("--nanjingMapGap","0px"),!Sa.hidden&&Sa.getBoundingClientRect().width>0){let i=Sa.getBoundingClientRect();i.left<n.right+6&&i.top<n.bottom+6&&e.setProperty("--nanjingMapGap",Math.max(0,n.bottom+6-i.top)+"px")}}}function qc(s){Kt=s,document.documentElement.lang=s,document.body.dataset.lang=s;for(let e of document.querySelectorAll("[data-i18n]"))e.textContent=it(e.dataset.i18n);if(Fe("#fr").setAttribute("aria-pressed",String(s==="fr")),Fe("#en").setAttribute("aria-pressed",String(s==="en")),xt){let e=xt[s==="fr"?"cityFr":"cityEn"]||uM(tt);Fe("#citylatin").textContent=e,Fe("#subtitle").textContent=xt[s]||e;let t=Fe("#zh");t.replaceChildren(),Fe("#pinyin").hidden=!0;let n=hM[xt.city]||[];Array.from(xt.zh||"").forEach((i,r)=>{let o=document.createElement("span"),a=document.createElement("span"),l=document.createElement("span");o.className="title-unit",a.className="title-pinyin",l.className="title-char",a.textContent=n[r]||"",l.textContent=i,o.append(a,l),t.append(o)}),t.setAttribute("aria-label",(xt.zh||"")+" "+(xt.pinyin||"")),document.title=e+"  Visd AR"}Fe("#mode").textContent=Bt?at?Wt?Kt==="fr"?"\xC0 v\xE9lo":"Cycling":it(Nt?"actor":"walk"):it("starterLocked"):"",Fe("#disclaimer").hidden=!0,Fe("#starterIntro").textContent=it("starterIntro")+" "+(co?Kt==="fr"?"Un glissement du doigt permet d\u2019avancer, deux doigts de regarder.":"Swipe to ride, and use two fingers to look.":Kt==="fr"?"Les fl\xE8ches du clavier permettent de rouler, la souris de regarder.":"The arrow keys let me ride, and the mouse lets me look around."),Fe("#collectGuide").textContent=it("near"),Fe("#maptoggle").setAttribute("aria-label",it(ao?"showMap":"hideMap")),Fe("#joystick").setAttribute("aria-label",it("touch")),Jn.setAttribute("aria-label",it("camera")),or.setAttribute("aria-label",it("mapLabel")),Fe("#gallery").setAttribute("aria-label",it("gallery")),Fe("#gallery").title=it("gallery"),Fe("#maptoggle").textContent=it("map"),Fe("#status").textContent=Bt?Nt&&!Wt?it("static"):"":it("loading"),ar.classList.contains("error")&&(Fe("#status").textContent=it("sceneError")),ls?.setLanguage(Kt),Tn?.setLanguage(Kt),Fi?.setLanguage(Kt),Ra(),jc(),lr(),Xc()}function lr(){if(pi){pi.update({lang:Kt,ready:Bt,gate:at,starterLeft:!!Tt?.has("radical:left"),starterRight:!!Tt?.has("radical:right"),busy:!!fn?.isAnimating()||zc.length>0||!!uo?.isAnimating()||!!ur?.isAnimating()||!!Fi?.isOpen(),dialog:!!Tn?.isOpen(),rankOpen:!!ls?.isOpen(),blocked:performance.now()<Gc,nearId:nn?nn.id||nn.value:null});return}let s=Bt?at?performance.now()<Wc?Tn?.guide()||it("starterUnlock"):performance.now()<Gc?it("turn"):it(co?"controls":"desktop"):it("starterLocked"):it("loading");Mm!==s&&(Mm=s,xd.textContent=s)}function Cm(s){document.cookie="visdar-language="+s+"; Path=/; Max-Age=31536000; SameSite=Lax",qc(s)}Fe("#fr").onclick=()=>Cm("fr");Fe("#en").onclick=()=>Cm("en");Fe("#maptoggle").onclick=()=>{ao=!ao,Sa.hidden=ao,Fe("#maptoggle").setAttribute("aria-expanded",String(!ao)),Fe("#maptoggle").setAttribute("aria-label",it(ao?"showMap":"hideMap")),Xc()};function Im(){mi=0,as=0,Bt&&yd(!0)}function fd(){qe={...Gt},Vn=0,Kc=Em=hd=0,En.clear(),po(),Gc=0,Im(),Bt&&(Yc(),cr())}function Pm(){os=!1,gi.clear(),nn=null,tt==="nanjing"&&fn&&at?(gi.add(0),fn.has("part:\u53EF")&&gi.add(1),Xt.forEach(s=>{s.collected=gi.has(s.i),s.sprite.visible=!s.collected})):Xt.forEach(s=>{s.collected=!1,s.sprite.visible=at}),Fe("#pickup").hidden=!0,Ra()}function dM(){if(Bt){if(Tt){Tt.restart(),ur?.clear(),Fi?.hide(),Ts(),dd=0,pi?.reset(),fn?.clear(),Wt?.reset(),at=!1;for(let s of Ut)s.collected=!1,s.sprite.visible=!0;Tn.reset(),ls.refresh(),_d(!1),fd(),jc(),lr();return}fn?.clear(),Wt?.reset(),at=!1,Wc=0,Ut.forEach(s=>{s.collected=!1,s.sprite.visible=!0}),Pm(),fd(),jc(),lr()}}Fe("#recenter").onclick=Im;Fe("#restart").onclick=dM;function fM(s){return s&&Array.isArray(s.spawn)&&s.spawn.every(Number.isFinite)&&Array.isArray(s.heading)&&s.heading.every(Number.isFinite)&&Array.isArray(s.groundSize)&&Array.isArray(s.paths)&&s.paths.length&&s.paths.every(e=>Number.isFinite(e.width)&&e.width>0&&Array.isArray(e.points)&&e.points.length>=2&&e.points.every(t=>t.length===2&&t.every(Number.isFinite)))}async function ud(s){let e=await fetch(s);if(!e.ok)throw Error("HTTP "+e.status+" "+s);return e.json()}async function kc(s,e){return await new Promise((t,n)=>wm.load(s,t,e,n))}function pM(s){if(!s)return;let e=new Set,t=new Set,n=new Set;s.traverse(i=>{if(i.geometry&&e.add(i.geometry),i.material){for(let r of Array.isArray(i.material)?i.material:[i.material])if(r){t.add(r);for(let o of Object.values(r))o?.isTexture&&n.add(o)}}}),e.forEach(i=>i.dispose()),n.forEach(i=>i.dispose()),t.forEach(i=>i.dispose())}function Lm(s){console.warn("Preview unavailable",s),ar.classList.add("error"),ar.classList.remove("loading","ready"),Fe("#status").textContent=it("sceneError"),Fe("#loadingtext").textContent=it("sceneError"),xd.textContent="",dn&&dn.dispose()}function pd(){if(!dn||!gt)return;let s=Jn.clientWidth,e=Jn.clientHeight;!s||!e||(dn.setSize(s,e,!1),gt.aspect=s/e,Nt&&(tt==="nanjing"||tt==="chengdu")&&(gt.fov=tt==="nanjing"?s<e?Math.min(98,Math.max(74,2*Math.atan(Math.tan(28*Math.PI/180)/gt.aspect)*180/Math.PI)):78:s<e?Math.min(83,Math.max(69,2*Math.atan(Math.tan(24*Math.PI/180)/gt.aspect)*180/Math.PI)):65),gt.updateProjectionMatrix(),cr())}function mM(){if(dn=new Ic({canvas:Jn,antialias:!0,alpha:!1,powerPreference:"high-performance"}),dn.setPixelRatio(Math.min(window.devicePixelRatio||1,co?1.35:1.75)),dn.outputColorSpace=pt,dn.toneMapping=Vl,dn.toneMappingExposure=1.05,Rt=new Ho,Rt.background=new Ge(tt==="eerduosi"?11192282:tt==="nanjing"?14016486:12438994),Rt.fog=new zo(Rt.background,.0045),gt=new Vt(co?61:54,1,.035,350),tt==="nanjing")wa=Qp(dn,Rt,{touch:co,ground:xi});else{Rt.add(new Xs(16774882,6975872,2.1));let s=new Pi(16770758,2.3);s.position.set(-20,36,24),Rt.add(s);let e=new Pi(12048895,.5);e.position.set(20,9,-30),Rt.add(e)}wm=new Lc,Hc=new ResizeObserver(()=>{pd(),Xc()}),Hc.observe(Jn),Hc.observe(Fe("#topbar")),pd(),Xc(),Jn.addEventListener("webglcontextlost",s=>{s.preventDefault(),Bt=!1,Lm("WebGL context lost")},{once:!0})}function Yc(){Nn&&(Nn.position.set(qe.x,xi,-qe.n),Nn.rotation.set(0,-qe.h,Kc,"YXZ"),wa?.follow(qe))}function yd(s=!1,e=.016){let t=Nt&&tt==="nanjing"?Wt?{back:-.13,eye:1.48,down:.5}:{back:.31,eye:1.55,down:.25}:Nt&&tt==="chengdu"?{back:.09,eye:1.38,down:.14}:null;if(t){tt==="nanjing"&&Wt&&(mi=on(mi,-2.04,2.04));let c=qe.h+mi,u=on(t.down-as,-.3,tt==="nanjing"?1.52:.65),h=tt==="nanjing"&&Wt?t.back-.07*on((u-.9)/.55,0,1):t.back;if(Wt?.setSteepLook(u>1.15),gt.up.set(0,1,0),tt==="nanjing"&&Wt){gt.position.copy(Wt.eyePose(mi,u));let p=new k(Math.cos(qe.h),0,Math.sin(qe.h));gt.up.addScaledVector(p,-Kc*.08).normalize()}else gt.position.set(qe.x-Math.sin(qe.h)*h,xi+t.eye,-qe.n+Math.cos(qe.h)*h);let d=new k(gt.position.x+Math.sin(c)*Math.cos(u)*8,gt.position.y-Math.sin(u)*8,gt.position.z-Math.cos(c)*Math.cos(u)*8);gt.lookAt(d);return}let n=qe.h+mi,i=Nt?tt==="eerduosi"?4.7:tt==="chengdu"?5:3.7:.25,r=xi+(Nt?tt==="eerduosi"?3:2.6:1.66)+as*(Nt?1.8:0),o=new k(qe.x-Math.sin(n)*i,r,-qe.n+Math.cos(n)*i),a=Nt?4.7:8,l=new k(qe.x+Math.sin(n)*a,xi+(Nt?1.3:1.6)+as*4.2,-qe.n-Math.cos(n)*a);s?gt.position.copy(o):gt.position.lerp(o,1-Math.exp(-e*12)),gt.lookAt(l)}function gM(){if(Ta?.isOpen())return[0,0];if(!at||Tn?.isOpen()||ls?.isOpen())return[0,0];let s=(En.has("ArrowUp")||En.has("w")?1:0)-(En.has("ArrowDown")||En.has("s")?1:0),e=(En.has("ArrowRight")||En.has("d")?1:0)-(En.has("ArrowLeft")||En.has("a")?1:0);return[on(e+an.x,-1,1),on(s-an.y,-1,1)]}function Dm(s){if(!Bt||Am)return;Rm=requestAnimationFrame(Dm);let e=cd?Math.min((s-cd)/1e3,.05):0;cd=s;let[t,n]=gM(),i=qe.x,r=qe.n,o=qe.h,a=0;at||(Vn=0);let l=Wt?.driveInput(e,{forward:n,turn:t,speed:Math.abs(Vn)})||{drive:1,turn:1};l.stop&&!n&&(Vn=0),qe.h+=t*e*(Nt?1.65:2.2)*l.turn;let u=n*(Nt?tt==="chengdu"?5:tt==="nanjing"?4.8:4.2:4)*l.drive;if(Vn+=(u-Vn)*(1-Math.exp(-e*8)),Math.abs(Vn)>.005){tt==="nanjing"&&Nt&&(qe.h=im(Gn,qe,{radius:Ui,dt:e,turn:t,forward:n,speed:Math.abs(Vn)}));let h=jp(Gn,qe.x,qe.n,qe.h,Vn*e,Ui);qe.x=h.x,qe.n=h.n,a=h.moved,Math.abs(h.moved)+1e-4<Math.abs(Vn*e)&&(Vn=0,Gc=s+750)}if(Wt){Yc();let h=e>0?on((qe.h-o)/(e*1.65),-1,1):0,d=e>0?Math.abs(a)/e:0,p=Wt.advance(a,{dt:e,turn:h,speed:d});Kc=p.lean,Em=p.cycles,hd=d}Yc(),yd(!1,e),s-vm>75&&(cr(),vm=s),lr(),_M(s),bM(s,a,qe.h-o),vM(s),fn?.tick(s),ur?.tick(s),Fi?.update(s),gd?.update(s,qe,hd),dn.render(Rt,gt)}function Nm(s){let e=ho.getBoundingClientRect(),t=s.clientX-e.left-e.width/2,n=s.clientY-e.top-e.height/2,i=e.width*.34,r=Math.max(i,Math.hypot(t,n));an.x=t/r,an.y=n/r,Tm.style.transform="translate("+an.x*i+"px,"+an.y*i+"px)"}ho.addEventListener("pointerdown",s=>{!Bt||!at||an.id!==null||(s.preventDefault(),an.id=s.pointerId,ho.setPointerCapture(s.pointerId),Nm(s))});ho.addEventListener("pointermove",s=>{an.id===s.pointerId&&Nm(s)});function po(s){s&&an.id!==s.pointerId||(an.id=null,an.x=an.y=0,Tm.style.transform="translate(0,0)")}for(let s of["pointerup","pointercancel","lostpointercapture"])ho.addEventListener(s,po);var xM=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d"]);function Um(s){return s.length===1?s.toLowerCase():s}document.addEventListener("keydown",s=>{let e=Um(s.key);if(!(s.target instanceof HTMLInputElement||s.target instanceof HTMLTextAreaElement)&&(xM.has(e)&&(s.preventDefault(),Bt&&at&&!s.repeat&&En.add(e)),e==="e"&&Bt&&!s.repeat))if(at)nn&&(s.preventDefault(),Aa(nn));else{s.preventDefault();let t=Ut.find(n=>!n.collected);t&&fo(t)}});document.addEventListener("keyup",s=>En.delete(Um(s.key)));window.addEventListener("blur",()=>{En.clear(),po(),jt=null});document.addEventListener("visibilitychange",()=>{document.hidden&&(En.clear(),po(),jt=null)});Jn.addEventListener("pointerdown",s=>{!Bt||jt||(s.preventDefault(),jt={id:s.pointerId,x:s.clientX,y:s.clientY,sx:s.clientX,sy:s.clientY,moved:!1},Jn.setPointerCapture(s.pointerId))});Jn.addEventListener("pointermove",s=>{jt?.id===s.pointerId&&(Math.hypot(s.clientX-jt.sx,s.clientY-jt.sy)>=9&&(jt.moved=!0,Ts()),mi=on(mi-(s.clientX-jt.x)*.006,-2.04,2.04),as=on(as-(s.clientY-jt.y)*.003,tt==="nanjing"?-1.15:-.32,.42),jt.x=s.clientX,jt.y=s.clientY)});Jn.addEventListener("pointerup",s=>{!jt||jt.id!==s.pointerId||(!jt.moved&&Math.hypot(s.clientX-jt.sx,s.clientY-jt.sy)<9&&Fm(s),jt=null)});for(let s of["pointercancel","lostpointercapture"])Jn.addEventListener(s,e=>{jt?.id===e.pointerId&&(jt=null)});function cr(){if(!xt||Sa.hidden)return;let s=or.getBoundingClientRect(),e=Math.round(s.width),t=Math.round(s.height);if(e<5||t<5)return;let n=Math.min(devicePixelRatio||1,2),i=Math.round(e*n),r=Math.round(t*n);(or.width!==i||or.height!==r)&&(or.width=i,or.height=r);let o=or.getContext("2d");o.setTransform(n,0,0,n,0,0),o.clearRect(0,0,e,t);let a=xt.groundSize[0],l=xt.groundSize[1],c=Math.min((e-17)/a,(t-17)/l),u=g=>e/2+g*c,h=g=>t/2-g*c;o.fillStyle="#192e2a99",o.fillRect(u(-a/2),h(l/2),a*c,l*c),o.strokeStyle="#a5d8c65c",o.strokeRect(u(-a/2),h(l/2),a*c,l*c);for(let g of Gn){o.beginPath();for(let _=0;_<g.points.length;_++){let[m,f]=g.points[_];_===0?o.moveTo(u(m),h(f)):o.lineTo(u(m),h(f))}o.lineWidth=Math.max(2,g.width*c*.9),o.strokeStyle="#a2bfab",o.lineCap="round",o.lineJoin="round",o.stroke()}xt.city==="eerduosi"&&(o.fillStyle="#3d7f9764",o.beginPath(),o.ellipse(u(0),h(0),a*c*.18,l*c*.15,0,0,Math.PI*2),o.fill());for(let g of[...at?Xt:[],...Ut]){if(g.collected)continue;let _=Ut.includes(g),m=g.built,f=u(g.x),w=h(g.n);if(_){let x=1+Math.sin(performance.now()*.004)*.2,v=o.createRadialGradient(f,w,0,f,w,8*x);v.addColorStop(0,"#ffb198"),v.addColorStop(.4,"#ff3022"),v.addColorStop(1,"#ff302200"),o.fillStyle=v,o.beginPath(),o.arc(f,w,8*x,0,Math.PI*2),o.fill()}else o.fillStyle=m?"#80b3a5":"#ffd170",o.beginPath(),o.arc(f,w,m?2.3:3.6,0,Math.PI*2),o.fill()}let d=u(qe.x),p=h(qe.n);o.save(),o.translate(d,p),o.rotate(qe.h),o.fillStyle="#f8b952",o.strokeStyle="#443009",o.lineWidth=1.1,o.beginPath(),o.moveTo(0,-6),o.lineTo(4,4),o.lineTo(0,2),o.lineTo(-4,4),o.closePath(),o.fill(),o.stroke(),o.restore()}function Zc(s,e="",t=null){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d");i.clearRect(0,0,256,256),i.textAlign="center",i.textBaseline="middle",i.font=(e?"bold 152px ":"bold 174px ")+'"CityKai", "Kaiti SC", KaiTi, STKaiti, serif',i.shadowColor="#9e651f",i.shadowBlur=14,i.strokeStyle="#593712",i.lineWidth=7;let r=e?108:134;t||i.strokeText(s,128,r);let o=i.createLinearGradient(0,24,0,230);o.addColorStop(0,"#fff2b0"),o.addColorStop(.55,"#e6b849"),o.addColorStop(1,"#b67a23"),i.fillStyle=o,t?fm(i,t,128,r,155,{stroke:!1}):i.fillText(s,128,r),e&&(i.shadowBlur=4,i.font='bold 54px "CityKai", KaiTi, serif',i.lineWidth=4,i.strokeText(e,128,208),i.fillStyle="#fff0c1",i.fillText(e,128,208));let a=new ai(n);return a.colorSpace=pt,a}function yM(){let s=cM[xt.city];if(!s?.length)throw Error("Missing starting radicals");let e=Math.sin(Gt.h),t=Math.cos(Gt.h),n=Math.cos(Gt.h),i=-Math.sin(Gt.h),r=Nt?tt==="chengdu"?3.4:3:2.5,o=xi+(Nt?tt==="chengdu"?1.91:tt==="eerduosi"?2.77:tt==="nanjing"&&Wt?1.39:2.08:1.9);s.forEach((a,l)=>{let c=(l-(s.length-1)/2)*1.46,u=Gt.x+e*r+n*c,h=Gt.n+t*r+i*c,d=new vs(new Yi({map:Zc(a.value,a.caption),transparent:!0,depthTest:!0,depthWrite:!1}));d.scale.set(...tt==="nanjing"&&Wt?[.68,.68,1]:[1.34,1.34,1]),d.position.set(u,o,-h),Rt.add(d),Ut.push({...a,sprite:d,x:u,n:h,height:o,collected:Tt?.has("radical:"+a.id)||!1,i:l}),d.visible=!Ut.at(-1).collected})}function bm(s){return it(s.label)}function jc(){let s=Fe("#starterGate");if(!s)return;ar.classList.toggle("gate-locked",Bt&&!at),s.hidden=!Bt||at,ho.setAttribute("aria-disabled",String(!Bt||!at)),Fe("#lesson").hidden=!!Tt||!at||Xt.length!==2,Tn?.refresh(),Bt&&(Fe("#mode").textContent=at?Wt?Kt==="fr"?"\xC0 v\xE9lo":"Cycling":it(Nt?"actor":"walk"):it("starterLocked"));let e=Ut.filter(n=>n.collected).length;Fe("#starterProgress").textContent=it("starterCount")+" "+e+(Kt==="fr"?" sur ":" of ")+Ut.length,Fe("#starterDistinct").hidden=xt?.city!=="nanjing";let t=Fe("#starterCards");t.replaceChildren();for(let n of Ut){let i=document.createElement("button");i.type="button",i.className="starter-card",i.dataset.starterId=n.id,i.disabled=n.collected;let r=document.createElement("span");if(r.className="starter-glyph",r.lang="zh-Hans",r.setAttribute("translate","no"),r.textContent=n.value,r.style.fontSize="1.72rem",i.append(r),n.caption){let l=document.createElement("span");l.className="starter-caption",l.lang="zh-Hans",l.setAttribute("translate","no"),l.textContent=n.caption+" "+(n.id==="left"?"f\xF9":"y\xEC"),i.append(l)}let o=document.createElement("span");o.className="starter-label",o.textContent=bm(n),i.append(o);let a=document.createElement("span");a.className="starter-action",a.textContent=n.collected?it("starterCollected"):it("starterButton"),i.append(a),i.setAttribute("aria-label",(n.collected?it("starterCollected"):it("starterButton"))+" "+n.value+" "+bm(n)),i.setAttribute("aria-description",it("starterMeaningNote")),i.title=it("starterMeaningNote"),i.onclick=()=>fo(n),t.append(i)}}function fo(s){if(!(!Bt||!s||s.collected||!Ut.includes(s))){if(fn?.collect(s.sprite,Tt?"radical:"+s.id:"starter:"+s.id,s.value),Tt?.collect("radical:"+s.id),s.collected=!0,s.sprite.visible=!1,!at&&Ut.some(e=>e.collected)){if(at=!0,Wc=performance.now()+2400,En.clear(),po(),Vn=0,Tt)Tn.refresh(),Wc=performance.now()+12e3;else if(tt==="nanjing"&&fn){gi.add(0);let e=Xt.find(t=>t.i===0);e&&(e.collected=!0),Ra()}Xt.forEach(e=>{e.sprite.visible=!e.collected})}jc(),lr(),cr()}}function _M(s){for(let e of Ut)e.collected||(e.sprite.position.y=e.height+.07*Math.sin(s*.0016+e.i*1.7))}function vM(s){for(let e=zc.length-1;e>=0;e--){let t=zc[e],n=Math.min(1,(s-t.start)/650),i=t.born?1-n:n;if(n>=1){Rt.remove(t.cloud),t.geom.dispose(),t.mat.dispose(),zc.splice(e,1),t.born&&at&&!t.token.collected&&Xt.includes(t.token)&&(t.token.sprite.visible=!0);continue}for(let r=0;r<t.xyz.length/3;r++){let o=r*2.39996,a=i*(.4+r%8*.1);t.xyz[r*3]=t.p.x+Math.cos(o)*a,t.xyz[r*3+1]=t.p.y+i*(.2+Math.sin(r)*.8),t.xyz[r*3+2]=t.p.z+Math.sin(o)*a}t.geom.attributes.position.needsUpdate=!0,t.mat.opacity=(t.born?n:1-n)*.95}}function Sm(s,e){let t=s.sprite.material.map;s.sprite.material.map=e,s.sprite.material.needsUpdate=!0,t?.dispose()}function md(s,e=1){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),[i,r,o,a]=s.diagram.viewBox.split(/\s+/).map(Number),l=150/Math.max(o,a),c=128,u=103;n.save(),n.translate(c-(i+o/2)*l,u-(r+a/2)*l),n.scale(l,-l),n.fillStyle="#fff0c1",n.fill(new Path2D(s.diagram.remainderPath)),n.restore(),n.save(),n.beginPath(),n.rect(0,156*(1-e)+25,256,156*e+6),n.clip(),n.translate(c-(i+o/2)*l,u-(r+a/2)*l),n.scale(l,-l),n.fillStyle="#e6ac37",n.fill(new Path2D(s.diagram.radicalPath)),n.restore(),n.textAlign="center",n.textBaseline="middle",n.font="bold 34px system-ui",n.fillStyle="#f9edcb",n.shadowColor="#182b23",n.shadowBlur=3,n.fillText((s.readings||[s]).map(d=>d.pinyin).join("\u3001"),128,206);let h=new ai(t);return h.colorSpace=pt,h}function _d(s=!0){Ts(),uo?.clear(),ur?.clear(),Fi?.hide();for(let n of Xt)Rt.remove(n.sprite),n.sprite.material.map.dispose(),n.sprite.material.dispose();Xt=[],nn=null,Fe("#pickup").hidden=!0;let e=[...Tt.curriculum.targets.values()].map(n=>({...n.part,id:n.id,level:n.level,targetData:n})),t=new Set(Tt.getState().built);for(let n of cm(xt,e,{seed:Tt.seed,level:0,radius:Ui,minDistance:2.9,canPlace:(i,r)=>ss(Gn,i,r,Ui)})){let i=t.has(n.id);if(!i&&n.level!==Tt.level)continue;let r=i?md(n.targetData):Zc(n.glyph,n.pinyin||"",n),o=new vs(new Yi({map:r,transparent:!0,depthTest:!0,depthWrite:!1}));o.scale.set(i?.64:.84,i?.64:.84,1),o.position.set(n.x,xi+n.heightOffset,-n.n),o.visible=at,Rt.add(o);let a={...n,value:i?n.targetData.glyph:n.glyph||"",sprite:o,i:Xt.length,collected:!1,built:i,assembling:!1};Xt.push(a)}Tn?.refresh(),cr()}function MM(){if(Tt){_d(!1);return}if(!xt.lesson?.radical||!xt.lesson?.part)return;let{radical:s,part:e}=xt.lesson,t=Math.sin(Gt.h),n=Math.cos(Gt.h);if([s,e].forEach((i,r)=>{let o=r?11:3.4,a=Nt&&(tt==="chengdu"||tt==="nanjing")?r?.72:-.72:0,l=Gt.x+t*o+Math.cos(Gt.h)*a,c=Gt.n+n*o-Math.sin(Gt.h)*a;if(ss(Gn,l,c,.1)||(l=Gt.x+t*(r?5:1.6),c=Gt.n+n*(r?5:1.6)),!ss(Gn,l,c,.1))return;let u=new vs(new Yi({map:Zc(i),transparent:!0,depthTest:!0,depthWrite:!1}));u.scale.set(1.05,1.05,1),u.position.set(l,xi+1.66,-c),u.visible=at,Rt.add(u),Xt.push({value:i,x:l,n:c,sprite:u,collected:!1,i:r})}),Xt.length!==2){Xt.forEach(i=>{Rt.remove(i.sprite),i.sprite.material.map.dispose(),i.sprite.material.dispose()}),Xt=[];return}Fe("#lesson").hidden=!at,Ra()}function bM(s,e=0,t=0){if(nn=null,!at){Fe("#pickup").hidden=!0;return}let n=2.6;for(let o of Xt)!o.collected&&!o.assembling&&(o.sprite.position.y=xi+(o.heightOffset||1.48)+.07*Math.sin(s*.0017+o.i*2));if(Math.abs(e)>.002||Math.abs(t)>.003)for(let o of Ut)!o.collected&&Math.hypot(qe.x-o.x,qe.n-o.n)<.65&&fo(o);uo?.update(Xt,qe,s,{moved:e,turned:t,enabled:at,onContact:o=>o.built?!1:Aa(o,!0)});for(let o of[...Xt,...Ut]){if(!Uc(o))continue;let a=Math.hypot(qe.x-o.x,qe.n-o.n);a<n&&(n=a,nn=o)}let r=Fe("#pickup");if(r.hidden=!nn||!!Fi?.isOpen(),nn){let o=Ut.includes(nn);r.textContent=o?Kt==="fr"?"Ramasser la cl\xE9":"Collect radical":nn.built?(Kt==="fr"?"Revoir ":"Review ")+nn.value:(Kt==="fr"?"Composer":"Compose")+" "+(nn.value||"")}}function Fm(s){let e=Jn.getBoundingClientRect(),t=new fe((s.clientX-e.left)/e.width*2-1,-((s.clientY-e.top)/e.height)*2+1),n=new ha;n.setFromCamera(t,gt);let i=at?[...Xt,...Ut]:Ut,r=n.intersectObjects(i.filter(c=>!c.collected&&!c.assembling&&c.sprite.visible).map(c=>c.sprite)),o=r.length?i.find(c=>c.sprite===r[0].object):null,a=o&&(!at||Math.hypot(qe.x-o.x,qe.n-o.n)<3.2),l=at&&Vc&&!ls?.isOpen()&&!Tn?.isOpen()?Vc.distance(n.ray):1/0;if(a&&r[0].distance<=l){Ts(),Ut.includes(o)?fo(o):Aa(o);return}if(Number.isFinite(l)){Ts(),Tn?.open();return}if(a){Ts(),Ut.includes(o)?fo(o):Aa(o);return}if(at&&o){let c=Ea?n.intersectObject(Ea,!0)[0]:null;if(!c||c.distance>=r[0].distance-.02){let u=performance.now(),h=o.id||o.value;oo={id:h,count:oo.id===h&&u-oo.at<4500?oo.count+1:1,at:u},oo.count>=2&&u>=dd&&(dd=u+6500,pi?.say("tooFar",4500),lr());return}}Ts()}function Aa(s,e=!1){if(!s||!at||!Uc(s))return!1;if(Ts(),Ut.includes(s))return fo(s),!0;if(s.built)return e||Fi?.show(s),!1;if(s.assembling)return!0;let t=s.targetData;return!t||!Tt.has("radical:"+t.radicalId)?(pi?.say(t?.radicalId==="left"?"missingLeft":"missingRight"),!1):Tt.markBuilt(t.id)?(s.built=!0,s.assembling=!0,nn=null,Fe("#pickup").hidden=!0,lo(),ur.begin(s,t),Ta?.render(),!0):!1}Fe("#pickup").onclick=()=>{nn&&Aa(nn)};Fe("#compose").onclick=()=>{at&&gi.size===2&&(os=!0,Ra())};Fe("#again").onclick=()=>{at&&(Pm(),(tt!=="nanjing"||!fn)&&fd(),lr())};Fe("#speak").onclick=()=>{if(!os||!xt?.lesson?.character||!("speechSynthesis"in window))return;let s=new SpeechSynthesisUtterance(xt.lesson.character);s.lang="zh-CN",speechSynthesis.cancel(),speechSynthesis.speak(s)};function Ra(){if(Tt||!xt?.lesson||!Xt.length)return;let s=xt.lesson;Fe("#sampleCount").textContent=it("first")+" "+gi.size+" of 2",Kt==="fr"&&(Fe("#sampleCount").textContent=it("first")+" "+gi.size+" sur 2"),Fe("#slot1").textContent=gi.has(0)?s.radical:"\u25A1",Fe("#slot2").textContent=gi.has(1)?s.part:"\u25A1",Fe("#resultChar").textContent=os?s.character:"\u25A1",Fe("#compose").hidden=gi.size!==2||os,Fe("#again").hidden=!os,Fe("#sampleResult").hidden=!os,Fe("#speak").hidden=!os||!("speechSynthesis"in window),Fe("#sampleResult").textContent=os?s.pinyin+"  "+s[Kt]:""}async function SM(){try{if([xt,Bc]=await Promise.all([ud(rr+"config.json"+ld),ud(rr+"asset.json"+ld)]),!fM(xt))throw Error("Invalid scene route");if(tt==="nanjing"&&(Tt=am(await ud(rr+"levels.json?v=lesson-v8")),Fi=ym({camera:()=>gt,player:()=>qe,blocked:()=>!!Tn?.isOpen()||!!ls?.isOpen()||!!Ta?.isOpen()}),at=Tt.gateUnlocked(),ls=dm({mount:Fe("#titleLine"),progress:Tt,language:Kt,onOpen:lo,onClose:lo,onSelect:()=>{_d(!0),Tn.reset(),pi?.say("rank")}}),Tn=mm(Tt,{onPause:()=>{Fi?.hide(),lo()},onResume:()=>{lo(),pi?.onClose()},onOpened:()=>pi?.onOpen(),onBuilt:()=>pi?.onBuilt()}),pi=tm({progress:Tt,guide:Fe("#guide"),hint:xd,starterHelp:Fe("#starterHelp"),touch:co})),Gn=xt.paths,xi=Number.isFinite(Bc.groundY)?Bc.groundY:.1,Nt=!!Bc.actor,Ui=Nt?tt==="chengdu"?.62:tt==="eerduosi"?.55:.34:.18,Gt={x:xt.spawn[0],n:xt.spawn[1],h:Math.atan2(xt.heading[0],xt.heading[1])},tt==="nanjing"&&Nt&&(Gt=nm(Gn,Gt,Ui)),qe={...Gt},qc(Kt),mM(),gd=_m(Rt,xi),Ea=(await kc(rr+"scene.glb"+ld,e=>{e.total>0&&(Fe("#progress").value=e.loaded/e.total*78)})).scene,Rt.add(Ea),wa?.static(Ea),Nt)try{Nn=(await kc(rr+"actor.glb?v=city-silver-basket-v8",t=>{t.total>0&&(Fe("#progress").value=78+t.loaded/t.total*21)})).scene,Rt.add(Nn)}catch(e){console.warn("Actor unavailable; walking preview",e),Nt=!1,Ui=.18}if(tt==="nanjing"&&Nn){try{let e=await kc(rr+"golden-glyphs.glb?v=1");fn=Kp(Rt,Nn,e.scene,gt)}catch(e){console.warn("Basket graphics unavailable",e)}try{let e=await kc(rr+"female-rider.glb?v=city-comfort6");Wt=$p(Nn,e)}catch(e){console.warn("Cyclist unavailable",e)}}if(ur=gm(Rt,fn,{draw:(e,t,n)=>{Sm(e,md(t,n))},finish:(e,t)=>{e.assembling=!1,e.sprite.scale.set(.64,.64,1),e.value=t.glyph,Sm(e,md(t)),pi?.onBuilt(),Fi?.show(e),Ta?.render(),cr()}}),Nn&&(wa?.actor(Nn),tt==="nanjing"))try{Vc=sm(Nn),uo=om(Rt,gt,Nn)}catch(e){console.warn("Basket hit or impact area unavailable",e)}if(!Nt&&Array.isArray(xt.footPaths)&&(Gn=Gn.concat(xt.footPaths)),!ss(Gn,Gt.x,Gt.n,Ui))throw Error("Spawn outside route");Yc();try{await document.fonts.load('bold 174px "CityKai"'),await document.fonts.load('174px "CityLevelsKai"')}catch{}if(Tt&&fn)for(let e of Tt.owned().filter(t=>t.kind==="radical")){let t=new vs(new Yi({map:Zc(e.glyph,e.caption||e.pinyin||"",e.path?e:null)}));t.position.set(0,0,0),fn.collect(t,e.id,e.glyph,!0,e),t.material.map.dispose(),t.material.dispose()}yM(),MM(),Bt=!0,ar.classList.remove("loading"),ar.classList.add("ready"),qc(Kt),pd(),yd(!0),cr(),dn.render(Rt,gt),tt==="nanjing"&&fn&&new URLSearchParams(location.search).has("qa")&&(window.basketQA={riderSideImage:(e=-1)=>{let t=new Vt(42,gt.aspect,.05,30);t.position.copy(Nn.localToWorld(new k(e*3.1,1.35,.8))),t.lookAt(Nn.localToWorld(new k(0,.7,0))),Wt.qaFull(!0),dn.render(Rt,t);let n=dn.domElement.toDataURL("image/png");return Wt.qaFull(!1),dn.render(Rt,gt),n},riderMesh:()=>Wt?.qaMesh(),snapshot:()=>({...fn.snapshot(),progress:Tt?.getState(),rider:Wt?.snapshot()||null,camera:gt.position.toArray(),impact:uo?.snapshot()||null}),map:()=>({x:qe.x,n:qe.n,h:qe.h,lane:Nc(Gn,qe.x,qe.n,qe.h,Ui),legal:ss(Gn,qe.x,qe.n,Ui)}),basketTarget:()=>Vc?.project(gt),targets:()=>(gt.updateMatrixWorld(!0),(at?[...Xt,...Ut]:Ut).filter(t=>!t.collected).map(t=>{let n=t.sprite.position.clone().project(gt);return{id:t.id||"part:"+t.value,value:t.value,x:(n.x+1)*innerWidth/2,y:(1-n.y)*innerHeight/2,wx:t.x,wn:t.n,distance:Math.hypot(qe.x-t.x,qe.n-t.n),visible:t.sprite.visible,built:!!t.built,assembling:!!t.assembling,radicalId:t.targetData?.radicalId||null,impactState:t.impactState||"visible",height:t.sprite.position.y}}))}),requestAnimationFrame(Dm)}catch(s){Lm(s)}}window.addEventListener("pagehide",s=>{s.persisted||(Am=!0,cancelAnimationFrame(Rm),Hc?.disconnect(),fn?.dispose(),ur?.clear(),gd?.dispose(),uo?.dispose(),wa?.dispose(),pM(Rt),dn?.dispose())},{once:!0});Ta=bd({city:"nanjing",getProgress:()=>Tt,stop:lo,motion:(s,e)=>{an.x=s,an.y=e},canMove:()=>Bt&&at&&!Tn?.isOpen()&&!ls?.isOpen(),canTap:()=>Bt&&!Tn?.isOpen()&&!ls?.isOpen(),tap:s=>Fm(s),look:(s,e)=>{mi=on(mi-s*.006,-2.04,2.04),as=on(as-e*.003,-1.15,.42)},canObjectives:()=>Bt,getPose:()=>({...qe,orbit:mi,pitch:as,motion:{x:an.x,y:an.y}})});qc(Kt);SM();
