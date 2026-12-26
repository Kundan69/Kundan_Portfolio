const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ART={cp:'<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#064e3b"/><stop offset="1" stop-color="#0c4a6e"/></linearGradient></defs><rect width="320" height="180" fill="url(#g4)"/><g fill="none" stroke="#7cf4c8" stroke-width="2"><circle cx="160" cy="90" r="58"/><ellipse cx="160" cy="90" rx="24" ry="58"/><path d="M102 90H218M110 62H210M110 118H210"/></g><g fill="#7cf4c8"><circle class="bk" cx="118" cy="62" r="5"/><circle class="bk" style="animation-delay:-.6s" cx="198" cy="118" r="5"/><circle class="bk" style="animation-delay:-1.2s" cx="182" cy="44" r="5"/></g></svg>',cc:'<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="#0b1020"/><rect x="24" y="22" width="272" height="136" rx="10" fill="#111a33" stroke="#334155"/><g font-family="monospace" font-size="13"><text x="40" y="54" fill="#7cf4c8">$ start challenge</text><text x="40" y="80" fill="#cbd5e1">level 1: ready</text><text x="40" y="106" fill="#fbbf24">score: 0</text></g><rect class="bk" x="40" y="120" width="9" height="16" fill="#7cf4c8"/></svg>',
dt:'<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b1d8f"/><stop offset="1" stop-color="#0e7490"/></linearGradient></defs><rect width="320" height="180" fill="url(#g1)"/><path d="M0 45H320M0 90H320M0 135H320M80 0V180M160 0V180M240 0V180" stroke="#ffffff22"/><ellipse cx="160" cy="92" rx="46" ry="58" fill="none" stroke="#7cf4ff" stroke-width="2"/><circle cx="143" cy="82" r="5" fill="#7cf4ff"/><circle cx="177" cy="82" r="5" fill="#7cf4ff"/><path d="M146 112q14 12 28 0" stroke="#7cf4ff" fill="none" stroke-width="2"/><rect class="scan" x="90" y="0" width="140" height="3" fill="#7cf4ff"/></svg>',
sd:'<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="#1f2937"/><g fill="#ffffff18"><rect x="20" y="24" width="86" height="56" rx="8"/><rect x="117" y="24" width="86" height="56" rx="8"/><rect x="214" y="24" width="86" height="56" rx="8"/><rect x="20" y="100" width="86" height="56" rx="8"/><rect x="117" y="100" width="86" height="56" rx="8"/><rect x="214" y="100" width="86" height="56" rx="8"/></g><rect class="bk" x="20" y="24" width="86" height="56" rx="8" fill="#f59e0b"/><rect class="bk" style="animation-delay:-.6s" x="214" y="24" width="86" height="56" rx="8" fill="#34d399"/><rect class="bk" style="animation-delay:-1.2s" x="117" y="100" width="86" height="56" rx="8" fill="#60a5fa"/></svg>',
jv:'<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1b4d"/><stop offset="1" stop-color="#312e81"/></linearGradient></defs><rect width="320" height="180" fill="url(#g3)"/><g fill="#7cf4ff"><rect class="wv" x="30" y="50" width="16" height="80" rx="8"/><rect class="wv" style="animation-delay:-.15s" x="62" y="30" width="16" height="120" rx="8"/><rect class="wv" style="animation-delay:-.3s" x="94" y="60" width="16" height="60" rx="8"/><rect class="wv" style="animation-delay:-.45s" x="126" y="20" width="16" height="140" rx="8"/><rect class="wv" style="animation-delay:-.6s" x="158" y="45" width="16" height="90" rx="8"/><rect class="wv" style="animation-delay:-.75s" x="190" y="25" width="16" height="130" rx="8"/><rect class="wv" style="animation-delay:-.9s" x="222" y="65" width="16" height="50" rx="8"/><rect class="wv" style="animation-delay:-1s" x="254" y="40" width="16" height="100" rx="8"/></g></svg>',
me:'<svg viewBox="0 0 300 340" aria-label="Placeholder ID photo. Replace with a real photo."><rect width="300" height="340" fill="#cfd8dc"/><g stroke="#37474f" stroke-width="2"><path d="M0 40H60M0 100H40M0 160H60M0 220H40M0 280H60"/></g><circle cx="160" cy="125" r="52" fill="#37474f"/><path d="M60 340C60 250 100 195 160 195C220 195 260 250 260 340Z" fill="#455a64"/><rect x="95" y="255" width="130" height="58" fill="#111"/><text x="160" y="280" fill="#fff" font-size="15" font-family="Special Elite,monospace" text-anchor="middle">KKT-001</text><text x="160" y="302" fill="#ffe45c" font-size="13" font-family="Special Elite,monospace" text-anchor="middle">FULL STACK × AI</text></svg>',
av:'<svg viewBox="0 0 80 80" aria-hidden="true"><rect width="80" height="80" fill="#cfd8dc"/><circle cx="40" cy="30" r="14" fill="#37474f"/><path d="M12 80C12 55 24 46 40 46C56 46 68 55 68 80Z" fill="#455a64"/></svg>'};
const IMG={me:['assets/me',3/4],av:['assets/me',1],dt:['assets/projects/deeptrust',0],sd:['assets/projects/smart-delivery',0],jv:['assets/projects/jarvis',0],cp:['assets/projects/cyberpeace-global',0],cc:['assets/projects/cyber-challenge',0]};
function artInto(el,k){el.innerHTML=ART[k];const m=IMG[k];if(!m)return;const ex=['webp','jpg','jpeg','png'];(function t(i){if(i>=ex.length)return;const im=new Image();im.onload=()=>{im.alt=(k==='me'||k==='av')?'Kundan Kumar Thakur':'Project screenshot';im.decoding='async';im.style.cssText='display:block;width:100%;object-fit:cover;object-position:50% 18%;'+(m[1]?'aspect-ratio:'+m[1]:'height:100%');el.innerHTML='';el.appendChild(im)};im.onerror=()=>t(i+1);im.src=m[0]+'.'+ex[i]})(0)}
$$('[data-art]').forEach(e=>artInto(e,e.dataset.art));
const P={"cp": {"t": "Cyber Peace Global (redesign)", "g": "Exhibit D \u00b7 2026", "d": "Redesigned and developed the frontend during the internship at Cyber Peace Foundation.", "b": ["Improved responsiveness, interface usability and the overall user experience."], "s": ["Frontend redesign", "Responsive UI"], "l": [["Live demo", "https://cyberpeace-global-redesigned.vercel.app/"]]}, "cc": {"t": "Cyber Challenge (redesign)", "g": "Exhibit E \u00b7 2026", "d": "Redesigned and developed the frontend during the internship at Cyber Peace Foundation.", "b": ["Improved responsiveness, interface usability and the overall user experience."], "s": ["Frontend redesign", "Responsive UI"], "l": [["Live demo", "https://cyber-challenge-7en23mgx2-kundanthakur2923x-6167s-projects.vercel.app/"]]},
dt:{t:'DeepTrust AI',g:'Exhibit A · ongoing',d:'A multimodal deepfake detection platform for images, videos, documents and text.',b:['Ensemble image detection with ResNet18, EfficientNet-B0, EfficientNet-B4 and DINOv2, combined by weighted soft-voting.','Video pipeline built on SCRFD face detection, EfficientNetV2-S and Transformer-based temporal modeling.','Document detection pipeline, with preprocessing and model integration.','Dataset collection, cleaning, balancing, deduplication and train-validation-test splits across modules.','ML models integrated with a FastAPI backend and a Next.js and TypeScript frontend.'],s:['React.js','Node.js','Python','FastAPI','Next.js','TypeScript'],l:[['Live demo','https://deeptrustai.vercel.app']]},
sd:{t:'Smart Delivery Allocation Engine',g:'Exhibit B · 2026',d:'A full-stack order allocation system that uses a priority-based greedy algorithm.',b:['REST APIs and backend allocation logic for dynamic delivery slot management.','Responsive dashboard with slot visualization, analytics and JSON export.'],s:['Node.js','Express.js','JavaScript'],l:[['Live demo','https://smart-delivery-allocation-engine.onrender.com'],['GitHub','https://github.com/Kundan69/Smart-Delivery-Allocation-Engine']]},
jv:{t:'Jarvis: Modern Web Dashboard',g:'Exhibit C · 2026',d:'A responsive React dashboard to monitor assistant activity and command history.',b:['Reusable component-based architecture for scalable frontend development.','Modern UI focused on real-time feedback and user experience.'],s:['React.js','JavaScript','CSS'],l:[['Live demo','https://web2-jarvis.vercel.app'],['GitHub','https://github.com/Kundan69/JARVIS_WEB']]}};
let lastFocus,curP=null;const ORDER=['dt','sd','jv','cp','cc'];
function openP(k){curP=k;const p=P[k];if(!$('#md').classList.contains('on'))lastFocus=document.activeElement;artInto($('#mart'),k);$('#mdt').textContent=p.t;$('#mtag').textContent=p.g;$('#mdsc').textContent=p.d;$('#mbl').innerHTML=p.b.map(x=>'<li>'+x+'</li>').join('');$('#mst').innerHTML=p.s.map(x=>'<span class="chip">'+x+'</span>').join('');$('#mlk').innerHTML=p.l.map(x=>'<a class="btn dk" href="'+x[1]+'" target="_blank" rel="noopener noreferrer">'+x[0]+'</a>').join('');$('#md').classList.add('on');$('#mx').focus()}
function closeP(){if(!$('#md').classList.contains('on'))return;$('#md').classList.remove('on');if(lastFocus)lastFocus.focus()}
$$('[data-p]').forEach(b=>b.onclick=()=>openP(b.dataset.p));$('#mx').onclick=closeP;$('#md').onclick=e=>{if(e.target.id==='md')closeP()};addEventListener('keydown',e=>{if(e.key==='Escape')closeP()});
/* router */
const R=['home','work','about','report','now','contact'];
function type(el,txt){el.textContent='';el.classList.add('caret');let i=0;clearInterval(el._t);el._t=setInterval(()=>{el.textContent=txt.slice(0,++i);if(i>=txt.length){clearInterval(el._t);setTimeout(()=>el.classList.remove('caret'),1500)}},55)}
function count(el){const n=+el.dataset.n,d=+el.dataset.d||0,s=el.dataset.s||'';let t0=null;(function f(ts){t0=t0||ts;const k=Math.min((ts-t0)/1200,1);el.textContent=(n*(1-Math.pow(1-k,3))).toFixed(d)+s;if(k<1)requestAnimationFrame(f)})(performance.now())}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.n)count(e.target);io.unobserve(e.target)}}),{threshold:.15});
$$('.rv,.slam,[data-n]').forEach(el=>io.observe(el));
function route(){const first=!window.__rt;window.__rt=1;let h=location.hash.replace('#','');if(!R.includes(h))h='home';
 if(!(first&&h==='home')){const el=document.getElementById('v-'+h);if(el)setTimeout(()=>scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-(innerWidth>820?72:50)),behavior:first?'auto':'smooth'}),first?150:0)}
 if(h==='home')type($('#nm'),'KUNDAN KUMAR THAKUR')}
addEventListener('hashchange',route);route();
/* clock */
const fmt=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
setInterval(()=>{$('#clk').textContent=fmt.format(new Date())},1000);$('#clk').textContent=fmt.format(new Date());
/* status from /api/status (Last.fm auto or manual override) */
const BASE={online:false,platform:'Music',title:'Not playing right now',artist:'',url:''};
const PF={'YouTube':['YT','#e11d48'],'YouTube Music':['YM','#dc2626'],'Spotify':['SP','#16a34a'],'Music':['MU','#7c3aed'],'Discord':['DC','#5865f2']};
const rtf=new Intl.RelativeTimeFormat('en',{numeric:'auto'});
function ago(ms){const m=Math.round((ms-Date.now())/60000);if(Math.abs(m)<60)return rtf.format(m,'minute');const h=Math.round(m/60);if(Math.abs(h)<48)return rtf.format(h,'hour');return rtf.format(Math.round(h/24),'day')}
function safeArt(u){try{const x=new URL(u);return x.protocol==='https:'&&['i.scdn.co','cdn.discordapp.com','media.discordapp.net'].includes(x.hostname)?x.href:''}catch(e){return ''}}
function paint(s){const on=!!s.online,pf=PF[s.platform]||PF.Music;$('#pill').classList.toggle('on',on);$('#navdot').classList.toggle('on',on);$('#ptx').textContent=s.label||(on?'Online':'Offline');$('#src').textContent=(s.source==='lastfm'||s.source==='listenbrainz'||s.source==='discord')?'auto':s.source==='manual'?'manual':'';$('#pf').textContent=pf[0];$('#pf').style.background=pf[1];$('#nplab').textContent=(on?'NOW PLAYING':'LAST PLAYED')+(s.when&&!on?' · '+ago(s.when).toUpperCase():'');$('#nptitle').textContent=s.title||BASE.title;$('#npart').textContent=s.artist||'';const art=safeArt(s.art);if(art){$('#pf').textContent='';$('#pf').style.background='#000 url("'+art+'") center/cover'}const a=$('#nplink');if(s.url&&/^https:\/\//.test(s.url)){a.href=s.url;a.style.display='inline'}else a.style.display='none';$('#eq').classList.toggle('go',on&&!!s.artist)}
/* Discord presence through Lanyard (free, works for every visitor, no backend needed) */
const DISCORD_ID=(window.KKT&&window.KKT.discordId)||'';
let apiS=null;
const DL={online:'Online',idle:'Idle',dnd:'Do not disturb',offline:'Offline'};
function fromLanyard(d){
  const st=d.discord_status||'offline',on=st!=='offline',sp=d.listening_to_spotify&&d.spotify,act=(d.activities||[]).find(a=>a.type===0);
  const o={online:on,label:DL[st]||(on?'Online':'Offline'),source:'discord',platform:'Discord',title:'',artist:'',url:'',art:''};
  if(sp){o.platform='Spotify';o.title=sp.song||'';o.artist=sp.artist||'';o.art=sp.album_art_url||'';o.url=sp.track_id?'https://open.spotify.com/track/'+sp.track_id:''}
  else if(act){o.title='Playing '+act.name;o.artist=act.details||act.state||''}
  return o}
async function poll(){
  apiS=null;let man=null;
  try{const r=await fetch('/api/status',{cache:'no-store'});if(r.ok){const j=await r.json();if(j.source==='manual')man=j;else if(j.source&&j.source!=='none')apiS=j}}catch(e){}
  if(man){paint(Object.assign({},BASE,man));return}
  if(DISCORD_ID){try{const r=await fetch('https://api.lanyard.rest/v1/users/'+encodeURIComponent(DISCORD_ID),{cache:'no-store'});const j=await r.json();if(j.success){paint(Object.assign({},BASE,fromLanyard(j.data)));return}}catch(e){}}
  paint(Object.assign({},BASE,apiS||{}))}
poll();setInterval(poll,30000);
/* contact */
$('#cs').onclick=()=>{const n=$('#cn').value.trim(),m=$('#cm').value.trim();location.href='mailto:kundanthakur2923x@gmail.com?subject='+encodeURIComponent('Hello from '+(n||'your portfolio'))+'&body='+encodeURIComponent(m)};

/* ===== v2: professional features ===== */
const EMAIL='kundanthakur2923x@gmail.com',RES='assets/Kundan_Kumar_Thakur_Resume.pdf',root=document.documentElement;
const go=h=>{location.hash='#'+h};
function toast(t){const e=document.createElement('div');e.className='tst';e.textContent=t;$('#toast').appendChild(e);setTimeout(()=>e.remove(),2600)}
async function copy(t){try{await navigator.clipboard.writeText(t);toast('Copied: '+t)}catch(e){toast('Copy failed. Please copy it by hand.')}}
$$('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy));
function dl(){const a=document.createElement('a');a.href=RES;a.download='';document.body.appendChild(a);a.click();a.remove()}
addEventListener('scroll',()=>{const d=document.documentElement;$('#prog').style.width=(scrollY/Math.max(1,d.scrollHeight-innerHeight)*100)+'%'},{passive:true});
/* night shift with flashlight */
function setNight(on){root.toggleAttribute('data-night',on);$('#th').textContent=on?'Day':'Night';try{localStorage.setItem('kkt-night',on?'1':'0')}catch(e){}}
try{if(localStorage.getItem('kkt-night')==='1')setNight(true)}catch(e){}
$('#th').onclick=()=>{setNight(!root.hasAttribute('data-night'));toast(root.hasAttribute('data-night')?'Night shift: move your cursor to use the flashlight':'Day mode')};
addEventListener('pointermove',e=>{root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px')});
/* evidence filters */
const TAGS={dt:['ai','fullstack'],sd:['fullstack'],jv:['frontend'],cp:['frontend'],cc:['frontend']};
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;$$('#v-work .po').forEach(p=>p.classList.toggle('hide',f!=='all'&&!TAGS[p.dataset.p].includes(f)))});
/* modal previous and next */
$('#mpv').onclick=()=>openP(ORDER[(ORDER.indexOf(curP)+ORDER.length-1)%ORDER.length]);
$('#mnx').onclick=()=>openP(ORDER[(ORDER.indexOf(curP)+1)%ORDER.length]);
/* connect the dots: skills to exhibits */
const SKM={'React.js':['dt','jv'],'Node.js':['dt','sd'],'Express.js':['sd'],'JavaScript':['sd','jv'],'Python':['dt'],'FastAPI':['dt'],'Next.js':['dt'],'TypeScript':['dt'],'CSS':['jv'],'REST APIs':['sd'],'Java':[],'HTML':[],'MySQL':[],'Git':[],'GitHub':[]};
Object.keys(SKM).forEach(s=>{const b=document.createElement('button');b.textContent=s;b.setAttribute('aria-pressed','false');b.onclick=()=>{$$('#dots button').forEach(x=>x.setAttribute('aria-pressed',x===b));const r=$('#dres'),l=SKM[s];r.textContent='';if(!l.length){r.textContent=s+' is part of my toolkit. No exhibit is pinned to it yet.';return}r.appendChild(document.createTextNode(s+' was used in: '));l.forEach(k=>{const x=document.createElement('button');x.className='btn dk';x.textContent=P[k].t;x.onclick=()=>openP(k);r.appendChild(x)})};$('#dots').appendChild(b)});
/* command palette */
function hire(){const o=$('#hired');o.classList.add('on');for(let i=0;i<60;i++){const c=document.createElement('i');c.className='cf';c.style.cssText='left:'+Math.random()*100+'vw;background:'+['#c0392b','#f5c400','#22c55e','#3b82f6','#fff'][i%5]+';animation-delay:'+Math.random()*.6+'s';o.appendChild(c)}setTimeout(()=>{o.classList.remove('on');$$('#hired .cf').forEach(c=>c.remove());go('contact')},2300)}
const CMD=[['Go to Home','home start',()=>go('home')],['Open the Evidence board','work projects exhibits',()=>go('work')],['Read my Profile','about education skills timeline',()=>go('about')],['Read the Field report','experience internship cyber peace',()=>go('report')],['Check Current state','now status music online',()=>go('now')],['Contact me','email hire message',()=>go('contact')]];
ORDER.forEach(k=>CMD.push(['Case file: '+P[k].t,'project exhibit '+P[k].s.join(' '),()=>openP(k)]));
CMD.push(['Download resume (PDF)','cv resume pdf',dl],['Copy email address','mail contact',()=>copy(EMAIL)],['Open GitHub','code repos',()=>openLink('github.com')],['Open LinkedIn','social profile',()=>openLink('linkedin.com')],['Toggle night shift (flashlight)','dark mode theme night day',()=>$('#th').click()],['Stamp: HIRE ME','hire stamp fun confetti',hire]);
let sel=0,list=[],lastK;
function render(){const q=$('#cq').value.toLowerCase().split(/\s+/).filter(Boolean);list=CMD.filter(c=>q.every(w=>(c[0]+' '+c[1]).toLowerCase().includes(w)));sel=Math.min(sel,Math.max(0,list.length-1));const ul=$('#cl');ul.textContent='';if(!list.length){const li=document.createElement('li');li.textContent='No match';ul.appendChild(li)}list.forEach((c,i)=>{const li=document.createElement('li');li.setAttribute('role','option');li.setAttribute('aria-selected',String(i===sel));li.textContent=c[0];li.onclick=()=>run(i);ul.appendChild(li)})}
function run(i){const c=list[i];if(!c)return;closeK();c[2]()}
function openK(){lastK=document.activeElement;$('#pal').classList.add('on');$('#cq').value='';sel=0;render();$('#cq').focus()}
function closeK(){if(!$('#pal').classList.contains('on'))return;$('#pal').classList.remove('on');if(lastK&&lastK.focus)lastK.focus()}
$('#kb').onclick=openK;$('#pal').onclick=e=>{if(e.target.id==='pal')closeK()};$('#cq').oninput=()=>{sel=0;render()};
addEventListener('keydown',e=>{
 const k=e.key,pal=$('#pal').classList.contains('on'),md=$('#md').classList.contains('on');
 if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='k'){e.preventDefault();pal?closeK():openK();return}
 if(k==='/'&&!pal&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();openK();return}
 if(pal){if(k==='Escape'){closeK()}else if(k==='ArrowDown'){e.preventDefault();sel=Math.min(sel+1,list.length-1);render()}else if(k==='ArrowUp'){e.preventDefault();sel=Math.max(sel-1,0);render()}else if(k==='Enter'){e.preventDefault();run(sel)}else if(k==='Tab'){e.preventDefault()}return}
 if(md){if(k==='ArrowRight')$('#mnx').click();if(k==='ArrowLeft')$('#mpv').click();if(k==='Tab'){const f=[...$('#md .box').querySelectorAll('button,a[href]')].filter(x=>x.offsetParent!==null);if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}}
});

/* night flashlight follows the finger on phones */
['touchstart','touchmove'].forEach(ev=>addEventListener(ev,e=>{const t=e.touches&&e.touches[0];if(t){root.style.setProperty('--mx',t.clientX+'px');root.style.setProperty('--my',t.clientY+'px')}},{passive:true}));

/* social links always come from the Contact page, so they can never disagree */
function openLink(h){const x=document.querySelector('#v-contact a[href*="'+h+'"]');if(x)window.open(x.href,'_blank','noopener,noreferrer')}

/* one-page scrollspy: highlight the section you are reading and keep the URL in step */
(function(){const links=$$('nav.top a');const io2=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;const id=e.target.id.replace('v-','');links.forEach(x=>{if(x.getAttribute('href')==='#'+id)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});if(history.replaceState&&location.hash!=='#'+id)history.replaceState(null,'','#'+id)})},{rootMargin:'-45% 0px -50% 0px'});$$('.view').forEach(s=>io2.observe(s))})();