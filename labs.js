/* Labs: status island, interrogation room, draggable evidence board with live strings, view transitions, sound.
   Needs app.js loaded first. */
(function(){
const LRED=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- sound (off by default, synthesised, no audio files) ---------- */
let SOUND=false,ac;try{SOUND=localStorage.getItem('kkt-sound')==='1'}catch(e){}
function tone(f,d,type,v,slide){if(!SOUND)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(v||.04,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(t+d)}catch(e){}}
const snd={tick:()=>tone(1400+Math.random()*300,.04,'square',.025),thud:()=>tone(120,.25,'sine',.12,40),ping:()=>tone(880,.35,'sine',.05,1320)};
function setSound(on){SOUND=on;try{localStorage.setItem('kkt-sound',on?'1':'0')}catch(e){}const b=document.getElementById('isl-snd');if(b)b.textContent='Sound: '+(on?'On':'Off');const au=document.getElementById('aud');if(au)au.textContent='Audio: '+(on?'On':'Off');if(on)snd.ping();toast(on?'Sound effects on':'Sound effects off')}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('a,button'))snd.tick()},true);
const mo=new MutationObserver(ms=>ms.forEach(m=>{if(m.target.classList.contains('in'))snd.thud()}));
$$('.slam').forEach(el=>mo.observe(el,{attributes:true,attributeFilter:['class']}));

/* ---------- status island (liquid-glass pill that expands) ---------- */
const isl=document.createElement('div');isl.id='island';
isl.innerHTML='<button class="isl-main" id="islb" aria-expanded="false" aria-controls="islp"><span class="isl-dot" id="isld"></span><span class="isl-t" id="islt">Offline</span><span class="eqb2" id="isleq" aria-hidden="true"><i></i><i></i><i></i></span></button><div class="isl-panel" id="islp"><div class="isl-lab" id="isllab">STATUS</div><div class="isl-song" id="islsong">Not playing right now</div><div class="isl-art" id="islart"></div><div class="isl-row"><button class="isl-btn" id="isl-ask">Ask the case file</button><button class="isl-btn" id="isl-snd">Sound: Off</button><button class="isl-btn" id="isl-now">Open Now page</button></div></div>';
document.body.appendChild(isl);
const panel=document.getElementById('islp');panel.inert=true;
function islToggle(open){isl.classList.toggle('open',open);panel.inert=!open;document.getElementById('islb').setAttribute('aria-expanded',String(open))}
document.getElementById('islb').onclick=()=>islToggle(!isl.classList.contains('open'));
document.addEventListener('click',e=>{if(!isl.contains(e.target))islToggle(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')islToggle(false)});
document.getElementById('isl-snd').textContent='Sound: '+(SOUND?'On':'Off');
document.getElementById('isl-snd').onclick=()=>setSound(!SOUND);
document.getElementById('isl-now').onclick=()=>{go('now');islToggle(false)};
document.getElementById('isl-ask').onclick=()=>{islToggle(false);openAsk()};
const _paint=paint;
paint=function(s){_paint(s);
  const t=s&&s.title&&s.title!=='Not playing right now'?s.title:'',on=!!(s&&s.online);
  isl.classList.toggle('on',on);
  document.getElementById('islt').textContent=on&&t?'Listening · '+t:((s&&s.label)||(on?'Online':'Offline'));
  document.getElementById('isllab').textContent=(on?'NOW PLAYING':'LAST SEEN')+(s&&s.platform?' · '+String(s.platform).toUpperCase():'');
  document.getElementById('islsong').textContent=(t||'Not playing right now')+(s&&s.artist?' — '+s.artist:'');
  document.getElementById('isleq').classList.toggle('go',on&&!!t);
};

/* ---------- interrogation room: rule-based Q&A over the resume only ---------- */
/*QA-START*/
const FACTS=[
 {k:'who name about introduce yourself kundan summary person',a:'Kundan Kumar Thakur is a Full Stack Developer and BCA student from Ranchi, Jharkhand. He builds responsive web applications, REST APIs, backend systems and AI-powered platforms with JavaScript, React.js, Node.js, Express.js, MySQL and Python.'},
 {k:'education college university degree study studying bca cgpa marks school intermediate matriculation amity',a:'He is doing a BCA at Amity University Jharkhand, Ranchi (2024 to 2027) with a current CGPA of 8.03. Before that: Intermediate at Marwari College, Ranchi (2022 to 2024) and Matriculation at St. Francis School Banhora, Ranchi (2022).'},
 {k:'experience internship intern work job company cyber peace foundation',a:'He completed a 3-month Research and Innovation internship at Cyber Peace Foundation (June to August 2026). He contributed to DeepTrust AI, worked on image models, redesigned the frontend of Cyber Peace Global and Cyber Challenge, and took part in a real-world ransomware investigation.'},
 {k:'skills stack technologies tech languages tools know react node python java sql mysql git express html css',a:'Languages: Java, JavaScript, Python. Frontend: React.js, HTML, CSS. Backend: Node.js, Express.js, REST APIs. Database: MySQL. Tools: Git, GitHub. Core: Object-Oriented Programming and Database Management.'},
 {k:'projects project built made portfolio list exhibits',a:'Five exhibits: DeepTrust AI (deepfake detection), Smart Delivery Allocation Engine, the Jarvis web dashboard, and the redesigned Cyber Peace Global and Cyber Challenge websites. Open them from the Evidence page.'},
 {k:'deeptrust deepfake detection models resnet efficientnet dinov2 machine learning ml',a:'DeepTrust AI is a multimodal deepfake detection platform for images, video, documents and text. Image detection is an ensemble of ResNet18, EfficientNet-B0, EfficientNet-B4 and DINOv2 with weighted soft-voting. Video uses SCRFD face detection, EfficientNetV2-S and Transformer-based temporal modeling. It runs on a FastAPI backend with a Next.js and TypeScript frontend, and the project is ongoing.'},
 {k:'dataset data images training trained 500000',a:'He worked on dataset collection, cleaning, balancing, deduplication and train, validation and test splits, with image experiments on roughly 500,000+ images.'},
 {k:'delivery allocation smart slot algorithm greedy allocator',a:'Smart Delivery Allocation Engine is a full-stack order allocation system built with Node.js and Express.js. It uses a priority-based greedy algorithm, REST APIs for delivery slot management, and a responsive dashboard with analytics and JSON export.'},
 {k:'jarvis dashboard assistant command history',a:'Jarvis is a responsive React dashboard that monitors assistant activity and command history. It is built from reusable components and focuses on real-time feedback.'},
 {k:'ransomware investigation security forensic logs forensics',a:'During the internship he took part in a real-world ransomware investigation: Windows Event Log analysis, evidence collection, log correlation and technical documentation.'},
 {k:'contact email reach hire mail linkedin github connect message',a:'Email: kundanthakur2923x@gmail.com. GitHub: github.com/Kundan69. LinkedIn: linkedin.com/in/kundan-thakur99. The Contact page also has a message form.'},
 {k:'certificate certification certified proof verify verification internship document',a:'He holds an internship certificate from CyberPeace (Research and Tech Department) for 1 June 2026 to 31 August 2026, reference CPF/HR/2026/072, dated 29 September 2026. You can view and download it in the Field report section.'},
 {k:'location live city ranchi jharkhand india',a:'He is based in Ranchi, Jharkhand, India.'},
 {k:'resume cv download pdf',a:'You can download the resume from the Home page, the Contact page or the footer.'},
 {k:'available availability open hire hiring opportunity internship looking',a:'The case file is stamped OPEN TO WORK. The best way to reach him is by email or the Contact page.'}
];
const STOP=new Set('the a an is are of to in on for and or does do did he his him what who where when how which can you tell me about with be has have'.split(' '));
function toks(s){return s.toLowerCase().replace(/[^a-z0-9+#. ]/g,' ').split(/\s+/).map(w=>w.replace(/^\.+|\.+$/g,'')).filter(w=>w&&!STOP.has(w))}
function answer(q){
  if(/^\s*(hi|hello|hey|namaste)\b/i.test(q)&&toks(q).length<=1)return 'State your question, detective.';
  const t=toks(q);if(!t.length)return null;let best=null,bs=0;
  FACTS.forEach(f=>{const ks=f.k.split(' ');let s=0;t.forEach(w=>{if(ks.includes(w))s+=2;else if(w.length>3&&ks.some(k=>k.length>3&&(k.startsWith(w)||w.startsWith(k))))s+=1});if(s>bs){bs=s;best=f}});
  return bs>=2?best.a:null;
}
/*QA-END*/
(function(){const li=document.querySelector('#v-contact a[href*="linkedin.com"]'),gh=document.querySelector('#v-contact a[href*="github.com"]'),f=FACTS.find(x=>x.k.startsWith('contact'));if(f&&li)f.a=f.a.replace(/linkedin\.com\/in\/[A-Za-z0-9_-]+/,li.href.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''));if(f&&gh)f.a=f.a.replace(/github\.com\/[A-Za-z0-9_-]+/,gh.href.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''))})();
const FALLBACK='That is not in the file. Try asking about: education, experience, skills, projects, DeepTrust AI, or how to contact him.';
const clog=document.getElementById('clog'),cin=document.getElementById('cin');
function say(txt,who){const m=document.createElement('div');m.className='msg '+who;clog.appendChild(m);
  if(who==='bot'&&!LRED){let i=0;const iv=setInterval(()=>{i+=2;m.textContent=txt.slice(0,i);if(i%6===0)snd.tick();clog.scrollTop=clog.scrollHeight;if(i>=txt.length){m.textContent=txt;clearInterval(iv)}},14)}
  else{m.textContent=txt}clog.scrollTop=clog.scrollHeight}
function ask(q){q=q.trim();if(!q)return;say(q,'me');cin.value='';say(answer(q)||FALLBACK,'bot')}
say('The subject is ready. Ask anything about his education, experience, skills or projects. I only answer from his resume.','bot');
['Where does he study?','What is his experience?','What are his skills?','Tell me about DeepTrust AI','How can I contact him?'].forEach(q=>{const b=document.createElement('button');b.textContent=q;b.onclick=()=>ask(q);document.getElementById('cchips').appendChild(b)});
document.getElementById('csend').onclick=()=>ask(cin.value);
cin.addEventListener('keydown',e=>{if(e.key==='Enter')ask(cin.value)});
function openAsk(){go('about');setTimeout(()=>{const h=document.getElementById('ask');if(h)h.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>cin.focus({preventScroll:true}),500)},650)}

/* ---------- draggable evidence board with live red strings ---------- */
const board=document.querySelector('#v-work .board'),NS='http://www.w3.org/2000/svg';
const sv=document.createElementNS(NS,'svg');sv.setAttribute('class','strings');sv.setAttribute('aria-hidden','true');
const path=document.createElementNS(NS,'path');path.setAttribute('class','str');sv.appendChild(path);board.prepend(sv);
function strings(){
  const b=board.getBoundingClientRect();if(!b.width||b.bottom<0||b.top>innerHeight)return;
  const ps=$$('#v-work .po:not(.hide)').map(p=>{const r=p.getBoundingClientRect();return[r.left-b.left+r.width/2,r.top-b.top+10]});
  let d='';ps.forEach((p,i)=>{if(!i){d='M'+p[0]+' '+p[1];return}const q=ps[i-1],sag=Math.hypot(p[0]-q[0],p[1]-q[1])*.18+30;d+=' Q'+(p[0]+q[0])/2+' '+(Math.max(p[1],q[1])+sag)+' '+p[0]+' '+p[1]});
  path.setAttribute('d',d);
}
(function loop(){strings();requestAnimationFrame(loop)})();
let drag=null;
$$('#v-work .po').forEach(p=>{
  p.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0)return;drag={p:p,x:e.clientX,y:e.clientY,ox:p._dx||0,oy:p._dy||0,moved:false};p.setPointerCapture(e.pointerId)});
  p.addEventListener('pointermove',e=>{if(!drag||drag.p!==p)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6)drag.moved=true;if(drag.moved){p._dx=drag.ox+dx;p._dy=drag.oy+dy;p.style.translate=p._dx+'px '+p._dy+'px';p.classList.add('drag')}});
  const end=()=>{if(drag&&drag.p===p){p.classList.remove('drag');if(drag.moved){p._sup=true;snd.thud()}drag=null}};
  p.addEventListener('pointerup',end);p.addEventListener('pointercancel',end);
  p.addEventListener('click',e=>{if(p._sup){p._sup=false;e.stopImmediatePropagation();e.preventDefault()}},true);
});
function resetBoard(){$$('#v-work .po').forEach(p=>{p._dx=p._dy=0;p.style.translate=''});toast('Board reset')}
const rb=document.getElementById('rb');if(rb)rb.onclick=resetBoard;

/* ---------- page changes with the View Transitions API (where supported) ---------- */

/* ---------- palette commands ---------- */
CMD.push(['Interrogate: ask the case file','ask question chat interrogation qa',openAsk],['Toggle sound effects','sound audio mute click',()=>setSound(!SOUND)],['Reset evidence board','board reset drag strings',resetBoard]);

/* ---------- skill tree: tap a skill to jump to the exhibits that used it ---------- */
const TREE=[['Languages',['Java','JavaScript','Python']],['Frontend',['React.js','HTML','CSS']],['Backend',['Node.js','Express.js','REST APIs']],['Database',['MySQL']],['Tools and core',['Git','GitHub','OOP','Database Management']]];
const tr=document.getElementById('tree');
if(tr){tr.innerHTML='<div class="troot"><b>FS</b><span>CORE STACK</span></div>';
  TREE.forEach(t=>{const b=document.createElement('div');b.className='tbranch';const hd=document.createElement('div');hd.className='thead';hd.textContent=t[0];b.appendChild(hd);const row=document.createElement('div');row.className='tchips';
    t[1].forEach(s=>{const c=document.createElement('button');c.className='tchip';c.textContent=s;c.onclick=()=>{const btn=$$('#dots button').find(x=>x.textContent===s);if(btn){btn.click();document.getElementById('dres').scrollIntoView({behavior:'smooth',block:'center'})}else toast(s+' is in the toolkit. No exhibit is pinned to it yet.')};row.appendChild(c)});
    b.appendChild(row);tr.appendChild(b)})}

/* ---------- nav audio button, footer clock and restart ---------- */
const th=document.getElementById('th');
if(th){const au=document.createElement('button');au.className='nb';au.id='aud';au.textContent='Audio: '+(SOUND?'On':'Off');au.onclick=()=>setSound(!SOUND);th.before(au)}
const ft=document.querySelector('footer');
if(ft){const d=document.createElement('div');d.className='foot2';d.innerHTML='<span>Ranchi · <b id="ftime"></b> IST</span><button class="linkbtn" id="rst">Restart case</button>';ft.appendChild(d);
  const tick=()=>{document.getElementById('ftime').textContent=fmt.format(new Date())};tick();setInterval(tick,1000);
  document.getElementById('rst').onclick=()=>{resetBoard();go('home');scrollTo({top:0,behavior:'smooth'});toast('Case restarted')}}

/* ---------- companion cat (desktop, respects reduced motion) ---------- */
if(!LRED&&!matchMedia('(max-width:820px)').matches){
  const CAT='<svg viewBox="0 0 64 40" shape-rendering="crispEdges" aria-hidden="true"><path class="tail" d="M14 24C2 22 2 8 9 9" stroke="#151515" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="14" y="15" width="30" height="14" rx="6" fill="#151515"/><g class="legs"><rect class="la" x="17" y="27" width="5" height="10" fill="#151515"/><rect class="lb" x="24" y="27" width="5" height="10" fill="#151515"/><rect class="la" x="34" y="27" width="5" height="10" fill="#151515"/><rect class="lb" x="40" y="27" width="5" height="10" fill="#151515"/></g><circle cx="47" cy="16" r="9" fill="#151515"/><polygon points="40,11 40,2 47,8" fill="#151515"/><polygon points="54,8 58,2 58,12" fill="#151515"/><circle cx="44" cy="15" r="2" fill="#ffe45c"/><circle cx="51" cy="15" r="2" fill="#ffe45c"/><rect x="46" y="19" width="3" height="2" fill="#e88aa0"/></svg>';
  const pet=document.createElement('div');pet.id='pet';pet.setAttribute('role','img');pet.setAttribute('aria-label','A small detective cat walks along the bottom of the page. Click it.');pet.innerHTML=CAT;document.body.appendChild(pet);
  let x=60,dir=1,sit=0,nextSit=performance.now()+8000;
  pet.addEventListener('click',()=>{pet.classList.remove('hop');void pet.offsetWidth;pet.classList.add('hop');tone(700,.12,'triangle',.05,500);toast('Mrow.')});
  (function step(t){
    if(!document.hidden){
      if(t>sit&&t>nextSit){sit=t+3500;nextSit=t+9000+Math.random()*7000}
      const sitting=t<sit;pet.classList.toggle('sit',sitting);
      if(!sitting){x+=dir*.55;const W=innerWidth-80;if(x>W)dir=-1;if(x<10)dir=1}
      pet.style.left=x+'px';pet.firstChild.style.transform='scaleX('+dir+')'}
    requestAnimationFrame(step)})(performance.now());
}

})();