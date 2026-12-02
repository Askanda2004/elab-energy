/* ---------- core ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const n=(x,d=1)=>(Math.round(x*10**d)/10**d).toLocaleString('en-US',{maximumFractionDigits:d});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY='elab-energy-v4';
let S={name:''};
try{const raw=localStorage.getItem(KEY);if(raw)S=Object.assign(S,JSON.parse(raw));}catch(e){}
for(const k of['exp1','exp2','exp3'])S[k]=Object.assign({seen:[],pred:{},locked:false,rows:{},quiz:{},vars:{},warm:null},S[k]||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const animate=(dur,onp,done)=>{const t0=performance.now();const tick=now=>{const p=RM?1:Math.min(1,(now-t0)/dur);onp(p);if(p<1)requestAnimationFrame(tick);else if(done)done();};requestAnimationFrame(tick);};
let toastT;const toast=t=>{const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,3200);};
const G=10;

/* ---------- speech (Thai · Malay · English) ---------- */
let VO=[];const loadV=()=>{try{VO=speechSynthesis.getVoices()}catch(e){VO=[]}};
if('speechSynthesis' in window){loadV();speechSynthesis.onvoiceschanged=loadV;}
const pickV=lang=>{const p=lang.slice(0,2).toLowerCase();return VO.find(v=>v.lang.toLowerCase().replace('_','-').startsWith(p));};
function speak(text,lang,btn){
 if(!('speechSynthesis' in window)){toast('เบราว์เซอร์นี้อ่านออกเสียงไม่ได้ ลองเปิดด้วย Chrome');return;}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=lang.startsWith('th')?.9:.85;
 let v=pickV(lang);
 if(!v&&lang.startsWith('ms')){v=pickV('id-ID');if(v)toast('เครื่องนี้ไม่มีเสียงภาษามลายู จึงอ่านด้วยเสียงอินโดนีเซียซึ่งออกเสียงใกล้เคียง');else toast('เครื่องนี้ยังไม่มีเสียงภาษามลายู ให้ครูช่วยอ่านหรือเพิ่มเสียงในการตั้งค่าเครื่อง');}
 if(v){u.voice=v;u.lang=v.lang;}
 $$('.say.on').forEach(b=>b.classList.remove('on'));if(btn){btn.classList.add('on');u.onend=u.onerror=()=>btn.classList.remove('on');}
 speechSynthesis.speak(u);}
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="#1d2540"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#1d2540" stroke-width="2" stroke-linecap="round"/></svg>';
