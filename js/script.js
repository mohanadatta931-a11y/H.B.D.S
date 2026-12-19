/* ===== ✏️ كل حاجة تتعدل من هنا ===== */
const CONFIG={
  secretWord:"love", gateTitle:"في مفاجأة مستنياكِ", gateHint:"اكتبي الكلمة السرية اللي بينا",
  heroEye:"سماء عيد ميلادك", heroTitle:"كل سنة وإنتِ نجمتي", heroSub:"عملتلك سما كاملة… كل نجمة فيها حكاية.",
  photoDir:"assets/images/", ext:"jpg",   // صور النجوم: 1.jpg, 2.jpg ... بنفس ترتيب memories
  memories:[{d:"16 MAY 2026",c:"أول يوم اتقابلنا"},{d:"17 MAY 2026",c:"أول موعد"},{d:"27 MAY 2026",c:"يوم الوقفة"},{d:"",c:"ذكرى حلوة"},{d:"",c:"ضحكة ما بتتنسيش"},{d:"",c:"يوم بسيط بس مميز"},{d:"",c:"رحلتنا"},{d:"",c:"لحظة هادية"},{d:"",c:"يوم فرحنا"},{d:"",c:"آخر نجمة"}],
  heartMsg:"💗 رسمنا قلب… وإنتِ مركزه",
  timeline:[
   {d:"MAY 2026 16",t:"اليوم اللي الدنيا اتغيرت فيه ✨",x:"شفتك مرة واحدة، وقلبي عرف طريقه من يومها."},
   {d:"MAY 2026 17",t:"أول معاد، وأول ابتسامة بجد",x:"قعدت جنبك وحسيت إن الوقت بيمشي أبطأ… عشان ما يخلصش."},
   {d:"MAY 2026 27",t:"يوم الوقفة 💍",x:"اليوم اللي بقيتي فيه رسمي نصيبي، وبقى عندي سبب أحلى لكل حاجة."},
   {d:"SEPT 2026 15",t:"عيد ميلادك الـ 23 🎂",x:"أول عيد ميلاد نحتفل بيه وإحنا لبعض… وتعويض عن كل سنة عدت وإنتِ بعيدة."}],
  sealedTxt:"فيه رسالة مقفولة كتبتهالك… جاهزة تقريها؟",
  sealedMsg:["من يوم ما دخلتِ حياتي، بقيت أشوف الدنيا أحلى.","وجودك جمبي هو الأمان اللي كنت بدور عليه.","وبوعدك أفضل سندك وضهرك، وأحافظ على ابتسامتك طول العمر 💖"],
  chat:["صباح الخير يا قلبي 🌹","النهاردة يوم مش عادي","عملتلك حاجة بإيدي بدل أي هدية","عشان أي هدية هتخلص، لكن ده هيفضل","كل سنة وإنتِ أحلى حاجة حصلتلي ❤️"],
  video:{src:"assets/videos/our-video.mp4",title:"لحظة صغيرة سجلتهالك 🎬"},
  startDate:"2026-05-16", counterLabel:"من أول يوم لقيتك فيه",   // "" لإخفاء العدّاد
  finalText:"يا رب كل سنة جاية نكون أقرب لبعض ونحقق أحلامنا سوا.", finalSign:"— بحبك",
  music:"assets/music/song.mp3"
};
/* ================================== */
const $=i=>document.getElementById(i),C=CONFIG,reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const toast=m=>{$("toast").textContent=m;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2800)};
/* كتابة لايف: سلسة (حسب الوقت مش حسب الحرف) وعلى التوالي */
function live(el,text){text=text||"";if(reduce){el.textContent=text;return Promise.resolve()}
  const ch=[...text],n=document.createTextNode("");el.textContent="";el.classList.add("caret");el.appendChild(n);
  return new Promise(res=>{const t0=performance.now();let k=0;(function f(t){const c=Math.min(ch.length,Math.floor((t-t0)/1000*42));
    if(c!==k){k=c;n.data=ch.slice(0,k).join("")}if(k>=ch.length){el.classList.remove("caret");res()}else requestAnimationFrame(f)})(t0)})}
let Q=Promise.resolve();const enq=f=>{Q=Q.then(f).catch(()=>{})};   // طابور: كل نص يتكتب بعد اللي قبله
[["gTitle",C.gateTitle],["gHint",C.gateHint],["heroEye",C.heroEye],["heroT",C.heroTitle],["heroS",C.heroSub],["vidT",C.video.title],["sealedTxt",C.sealedTxt],["cLabel",C.counterLabel]].forEach(([i,t])=>$(i).textContent=t);

/* خلفية متحركة (تُعطّل العناصر الطائرة داخل إطار المعاينة لضمان سلاسة الاسكرول) */
const bg=$("bg"),embedded=window.self!==window.top;
if(embedded)document.body.classList.add("embedded");
if(!reduce&&!embedded){for(let i=0;i<3;i++){const s=mk("div","shoot");s.style.cssText=`left:${40+Math.random()*60}vw;top:${Math.random()*45}vh;animation-duration:${9+Math.random()*8}s;animation-delay:${Math.random()*10}s`;bg.appendChild(s)}
  for(let i=0;i<5;i++){const h=mk("div","bh",["💗","✨","🌸","💫"][i%4]);h.style.cssText=`left:${8+i*20}vw;font-size:${.85+Math.random()*.6}rem;--dx:${Math.random()*60-30}px;animation-duration:${14+Math.random()*10}s;animation-delay:${Math.random()*10}s`;bg.appendChild(h)}}
document.addEventListener("visibilitychange",()=>bg.style.display=document.hidden?"none":"");

/* موسيقى */
const bgm=$("bgm"),mb=$("music"),v=$("vid");bgm.src=C.music;bgm.volume=.7;let userPaused=false;
const play=()=>bgm.play().then(()=>mb.classList.add("on"));
mb.onclick=()=>{if(!v.paused)return toast("الموسيقى هترجع لما الفيديو يخلص 🎬");
  if(bgm.paused){userPaused=false;play().catch(()=>toast("ضيفي الأغنية في assets/music/song.mp3 🎵"))}else{userPaused=true;bgm.pause();mb.classList.remove("on")}};

/* الباسورد */
$("gateForm").onsubmit=e=>{e.preventDefault();
  if($("gIn").value.trim().toLowerCase()===C.secretWord.toLowerCase()){
    play().catch(()=>toast("ضيفي الأغنية في assets/music/song.mp3 🎵")); // التشغيل هنا جوه ضغطة المستخدم عشان المتصفح يسمح
    $("gate").classList.add("out");$("site").classList.remove("hidden");document.body.classList.remove("locked");setTimeout(()=>$("gate").remove(),900)}
  else{$("gErr").textContent="مش دي… جربي تاني 💭";const f=$("gateForm");f.classList.add("shake");setTimeout(()=>f.classList.remove("shake"),400)}};

/* نجوم القلب */
const N=C.memories.length,pts=[],found=new Set(),lines=$("lines");
for(let i=0;i<N;i++){const t=i/N*Math.PI*2,x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);pts.push([50+x*2.6,48-y*2.6])}
pts.forEach((p,i)=>{const s=mk("button","star");s.style.cssText=`left:${p[0]}%;top:${p[1]}%;animation-delay:${i*.3}s`;s.setAttribute("aria-label","نجمة "+(i+1));s.onclick=()=>openStar(i,s);$("skybox").appendChild(s)});
function updateSky(){$("prog").textContent=`${found.size} / ${N} نجمة`;lines.innerHTML="";
  for(let i=0;i<N;i++){const j=(i+1)%N;if(found.has(i)&&found.has(j)){const l=document.createElementNS("http://www.w3.org/2000/svg","line");l.setAttribute("x1",pts[i][0]);l.setAttribute("y1",pts[i][1]);l.setAttribute("x2",pts[j][0]);l.setAttribute("y2",pts[j][1]);lines.appendChild(l)}}
  if(found.size===N&&!$("heartMsg").textContent){$("heartMsg").textContent=C.heartMsg;$("heartMsg").classList.add("show")}}
updateSky();
let last;function openStar(i,el){last=el;const m=C.memories[i],img=$("mImg"),ph=$("mPh");ph.classList.remove("noimg");
  img.onerror=()=>ph.classList.add("noimg");img.alt=m.c;img.src=`${C.photoDir}${i+1}.${C.ext}`;
  $("mDate").textContent=m.d;$("mCap").textContent=m.c;$("modal").classList.add("open");$("mClose").focus();found.add(i);el.classList.add("found")}
function closeM(){$("modal").classList.remove("open");updateSky();last&&last.focus()}
$("mClose").onclick=closeM;$("modal").onclick=e=>{if(e.target===$("modal"))closeM()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("modal").classList.contains("open"))closeM()});

/* التواريخ (ثابتة) */
C.timeline.forEach(i=>{const d=mk("div","ti");d.append(mk("b","",i.d),mk("h3","",i.t),mk("p","",i.x));$("timeline").appendChild(d)});

/* الرسالة المقفولة */
$("sealBtn").onclick=async()=>{$("sealBtn").classList.add("hidden");$("sealedTxt").classList.add("hidden");const box=$("sealedMsg");box.classList.remove("hidden");
  for(const t of C.sealedMsg){const p=mk("p");box.appendChild(p);await live(p,t,32);await sleep(250)}};

/* الشات */
let busy=false;$("chatBtn").onclick=async function(){if(busy)return;busy=true;this.classList.add("hidden");
  for(const m of C.chat){const t=mk("div","typing","<i></i><i></i><i></i>");$("chatBox").appendChild(t);await sleep(reduce?50:900);t.remove();const b=mk("div","bub");$("chatBox").appendChild(b);await live(b,m,30);await sleep(300)}};

/* الفيديو: الموسيقى تقف وترجع لوحدها */
v.src=C.video.src;v.onerror=()=>{v.classList.add("hidden");$("vidFb").classList.remove("hidden")};
v.onplay=()=>{bgm.pause();mb.classList.remove("on")};
v.onended=()=>{if(!userPaused)play().catch(()=>{})};

/* العدّاد */
if(C.startDate&&!isNaN(new Date(C.startDate))){$("counterSec").classList.remove("hidden");
  const labels=["يوم","ساعة","دقيقة","ثانية"];
  const nums=labels.map(lbl=>{const box=mk("div"),b=mk("b","","0"),sm=mk("small","",lbl);box.append(b,sm);$("counter").appendChild(box);return b});
  const tick=()=>{let s=Math.max(0,Math.floor((Date.now()-new Date(C.startDate))/1000));const vals=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];vals.forEach((v,i)=>{if(nums[i].textContent!==String(v))nums[i].textContent=v})};
  tick();setInterval(()=>{if(!document.hidden)tick()},1000)}

/* الفوانيس */
function launch(n){if(reduce)return;for(let i=0;i<n;i++){const l=mk("div","ln","🏮");
  l.style.cssText=`left:${Math.random()*95}%;--sz:${1.3+Math.random()*2.2}rem;--dur:${6+Math.random()*8}s;--dx:${Math.random()*160-80}px;animation-delay:${Math.random()*5}s`;
  $("lanterns").appendChild(l);setTimeout(()=>l.remove(),15000)}}
let wished=false;$("wishBtn").onclick=async()=>{launch(45);setTimeout(()=>launch(25),4000);
  if(wished)return;wished=true;$("wishBtn").textContent="🏮 أطلقي كمان";$("final").classList.remove("hidden");
  $("final").scrollIntoView({behavior:"smooth",block:"center"});$("finalT").textContent=C.finalText;$("finalS").textContent=C.finalSign};
