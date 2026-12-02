/* ---------- registry ---------- */
const EXPS={exp1:EXP1,exp2:EXP2,exp3:EXP3};

/* ---------- 4-choice options (insert a 4th distractor, keep the answer key right) ---------- */
const EXTRA={
 exp1:{varQ:['ความเสียหายของกระเบื้อง','ชนิดของกระเบื้อง','พลังงานศักย์ของลูกมะพร้าว','ชนิดของกระเบื้อง','ความสูงที่ปล่อย','พลังงานศักย์ของลูกมะพร้าว'],warm:'อันตรายเท่ากันทุกลูก',
  pred:[['บอกไม่ได้ ต้องดูขนาดของกระเบื้อง','เพราะลูกมะพร้าวที่อยู่สูงจะตกช้ากว่า'],['บอกไม่ได้ เพราะความสูงเท่ากัน','เพราะลูกที่ใหญ่กว่าถูกอากาศต้านมากกว่า']],
  quiz:['3 > 1 > 2','20 J','บอกไม่ได้ ข้อมูลไม่พอ','เท่ากับน้ำหนักของลูกบอล','ของหนักบนที่สูงไม่มีพลังงาน']},
 exp2:{varQ:['ความเสียหายของต้นไม้','มวลของรถ','พลังงานจลน์ของรถ','ชนิดของกำแพง','มวลของรถ','พลังงานจลน์ของรถ'],warm:'ทุกคันทำให้เสียหายเท่ากัน',
  pred:[['ลดลงครึ่งหนึ่ง','เพราะรถที่เร็วขึ้นจะมีมวลน้อยลง'],['บอกไม่ได้ ต้องรู้สีของรถ','เพราะรถบรรทุกวิ่งช้ากว่าเสมอ']],
  quiz:['2,000 J','หนังสือที่วางบนโต๊ะ','เพิ่มขึ้น 2 เท่า','เท่ากัน','รถที่วิ่งช้ามีน้ำหนักมากขึ้น']},
 exp3:{varQ:['พลังงานกลของลูกบอล','ชนิดของลูกบอล','ตำแหน่งของลูกบอล'],warm:'เปลี่ยนเป็นพลังงานจลน์ทั้งหมด',
  pred:[['Ep และ Ek เพิ่มขึ้นทั้งคู่','เพราะมวลของลูกบอลเพิ่มขึ้นขณะตก'],['Ep และ Ek เท่ากัน เป็นครึ่งหนึ่งของ E','เพราะที่จุดสูงสุดลูกบอลอยู่ใกล้พื้นที่สุด'],['เป็นศูนย์ที่จุดสูงสุด','เพราะพลังงานกลคือพลังงานจลน์เพียงอย่างเดียว']],
  quiz:['20 J','100 m/s','พลังงานจลน์ → พลังงานไฟฟ้า','พลังงานศักย์ → พลังงานเสียง','พลังงานกลเพิ่มขึ้นทุกครั้งที่เด้ง']}};
(()=>{let pc=0;const ins=(o,arrKey,ansKey,item)=>{if(o[arrKey].length>=4)return;const pos=(pc++*3+1)%4;o[arrKey].splice(pos,0,item);if(pos<=o[ansKey])o[ansKey]++;};
 for(const k in EXTRA){const X=EXPS[k],E=EXTRA[k];X.varQ.forEach((q,i)=>ins(q,'opts','ans',E.varQ[i]));ins(X.sit.warm,'opts','ans',E.warm);
  X.pred.forEach((p,i)=>{ins(p,'opts','ans',E.pred[i][0]);ins(p,'ropts','rans',E.pred[i][1]);});X.quiz.forEach((q,i)=>ins(q,'opts','ans',E.quiz[i]));}})();

const EQ={exp1:{q:'ทำไมลูกมะพร้าวลูกใหญ่บนยอดต้นจึงอันตรายที่สุด?',a:'เพราะลูกใหญ่มีมวลมาก และอยู่สูง จึงมีพลังงานศักย์โน้มถ่วงมากที่สุด (Ep = mgh) เมื่อหล่นลงมาจึงทำให้เกิดความเสียหายมากที่สุด',eu:'วัตถุที่อยู่สูงสะสมพลังงานศักย์โน้มถ่วง ยิ่งมวลมากและยิ่งอยู่สูง พลังงานยิ่งมาก (Ep = mgh)'},
 exp2:{q:'ทำไมต้องขับรถช้าในเขตโรงเรียน?',a:'เพราะพลังงานจลน์ขึ้นกับอัตราเร็วยกกำลังสอง (Ek = ½mv²) ขับช้าลงครึ่งหนึ่ง Ek เหลือเพียง 1 ใน 4 ถ้าเกิดการชนจะเสียหายน้อยกว่ามาก',eu:'วัตถุที่เคลื่อนที่มีพลังงานจลน์ ขึ้นกับมวลและอัตราเร็ว อัตราเร็วมีผลมากกว่าเพราะยกกำลังสอง (Ek = ½mv²)'},
 exp3:{q:'เมื่อลูกบอลหยุดนิ่งที่จุดสูงสุด พลังงานหายไปไหน?',a:'พลังงานไม่ได้หายไป พลังงานจลน์เปลี่ยนเป็นพลังงานศักย์ทั้งหมด พลังงานกล E = Ep + Ek จึงคงที่ตลอดการเคลื่อนที่',eu:'พลังงานไม่สูญหายและสร้างขึ้นใหม่ไม่ได้ แต่เปลี่ยนรูปได้ ผลรวมของพลังงานศักย์และพลังงานจลน์คงที่ (E = Ep + Ek)'}};
function heroArt(){const g=306,ballY=g-16;let o=bg('hx',640,390,g,{sun:[350,56]})+`<rect y="${g+14}" width="640" height="6" fill="#b8bcc4"/><rect y="${g+20}" width="640" height="50" fill="url(#gRoad)"/><path d="M0 ${g+45}H640" stroke="#fff" stroke-width="3" stroke-dasharray="24 18"/>`;
 o+=palm(96,g,84)+cocoR(108,96,14)+cocoR(84,102,12)+`<line x1="150" y1="150" x2="150" y2="250" stroke="${OL}" stroke-width="2" stroke-dasharray="5 6"/>`+tileR(108,192,g-34,1,150);
 o+=`<g class="hero-coconut">${cocoR(150,136,15)}</g>`;
 o+=`<g class="hero-car"><path d="M240 ${g+30}h-44M236 ${g+44}h-56M242 ${g+16}h-34" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".8"/><g transform="translate(250 ${g+62}) scale(.82)">${sedanR(0,0)}</g></g>`;
 o+=`<path d="M440 ${ballY}Q520 -26 600 ${ballY}" fill="none" stroke="${OL}" stroke-width="2.5" stroke-dasharray="6 7"/>
 <g class="hero-ball-travel">${shadow(440,g+2,14,3,.2)}</g>
 <g class="hero-ball-travel"><g class="hero-ball-height">${soccer(440,ballY,16)}</g></g>`;
 const bar=(x,color,label,cls='')=>`<rect x="${x}" y="150" width="22" height="90" rx="5" fill="#fff" stroke="${OL}" stroke-width="2"/><rect class="${cls}" x="${x+3}" y="153" width="16" height="84" rx="3" fill="${color}"/><text x="${x+11}" y="258" text-anchor="middle" class="lt" style="font-size:13px">${label}</text>`;
 o+=`<rect x="336" y="138" width="98" height="130" rx="12" fill="#ffffffdd" stroke="${OL}" stroke-width="2"/>`+bar(344,'#2b9348','Ep','hero-energy hero-ep')+bar(374,'#d9a400','Ek','hero-energy hero-ek')+bar(404,'#d63c3c','E');
 o+=`<text x="20" y="40" class="lb" fill="#2b5be0">Ep = mgh</text><text x="250" y="${g-6}" class="lb" fill="#d9541c">Ek = ½mv²</text><text x="452" y="40" class="lb" fill="#178a5e">E = Ep + Ek</text>`;
 return `<svg id="hero-energy-scene" class="scene" viewBox="0 0 640 390" role="img" aria-label="ภาพรวม 3 การทดลอง ลูกมะพร้าวตก รถวิ่งบนถนน และลูกบอลเคลื่อนที่พร้อมแถบพลังงาน">${o}</svg>`;}
const WHY=[['ทำนายก่อนทดลอง','เลือกคำตอบและเหตุผลก่อน ความคิดเดิมจึงถูกนำมาตรวจสอบ','<svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#e8eefd"/><path d="M21 22a7 7 0 1 1 10 6c-2 1-3 2-3 5" fill="none" stroke="#2b5be0" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="40" r="2.6" fill="#2b5be0"/></svg>'],
 ['ลงมือทดลองด้วยตนเอง','ปรับค่าเอง เห็นผลทันที ทำซ้ำได้ไม่จำกัดแม้ไม่มีอุปกรณ์','<svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#fdeee6"/><path d="M24 14h8M25 14v10l-9 16a3 3 0 0 0 3 4h18a3 3 0 0 0 3-4l-9-16V14" fill="none" stroke="#d9541c" stroke-width="3.5" stroke-linejoin="round"/><path d="M19 36h18" stroke="#d9541c" stroke-width="3.5"/></svg>'],
 ['เชื่อมโยงชีวิตจริง','ลูกมะพร้าว ถนนหน้าโรงเรียน ลูกตะกร้อ เรื่องที่พบทุกวันในชุมชน','<svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#e3f5ee"/><path d="M14 40V26l14-10 14 10v14z" fill="none" stroke="#178a5e" stroke-width="3.5" stroke-linejoin="round"/><rect x="24" y="30" width="8" height="10" fill="#178a5e"/></svg>'],
 ['ตรวจและทบทวน','ตรวจคำทำนาย ตอบคำถามพร้อมเฉลย และสรุปเป็นแผนผังความคิด','<svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#fff5d6"/><path d="M17 29l7 7 15-16" fill="none" stroke="#b78a00" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>']];
const STEPS=['จุดประสงค์การเรียนรู้','คำศัพท์ 3 ภาษา','ทักษะกระบวนการ','สถานการณ์ชวนคิด','วัสดุอุปกรณ์','ขั้นตอนการทดลอง','คำถามชวนคิด','ห้องทดลองจำลอง','ผลการทดลอง','คำถามนี้มีคำตอบ','สรุปแนวคิด'];
const STEPD=['สิ่งที่จะได้เรียนรู้','ไทย · มลายู · อังกฤษ พร้อมเสียง','ทักษะที่ได้ฝึก และเลือกตัวแปรให้ถูก','เรื่องจริงใกล้ตัว','สิ่งที่ใช้ในการทดลอง','ทำตามทีละขั้น','ทำนายคำตอบและเหตุผลก่อนทดลอง','ลงมือทดลอง','ตารางและกราฟ','ตรวจคำทำนายและตอบคำถาม','แผนผังความคิด'];
const PG=[...[1,2,3,4,5,6,7].map(i=>({n:String(i),t:STEPS[i-1],d:STEPD[i-1],r:i})),{n:'8.1',t:'ทดลอง ตอนที่ 1',d:'ห้องทดลองจำลอง',r:8,part:'A'},{n:'8.2',t:'ทดลอง ตอนที่ 2',d:'ห้องทดลองจำลอง',r:8,part:'B'},...[9,10,11].map(i=>({n:String(i),t:STEPS[i-1],d:STEPD[i-1],r:i}))];
const NP=PG.length;
const setAc=c=>{document.body.style.setProperty('--ac',`var(--${c})`);document.body.style.setProperty('--acS',`var(--${c}s)`);};
const optBtns=(opts,attr,i,sel,{lock=false,ans=null,show=false}={})=>`<div class="opts">${opts.map((o,j)=>{const cls=show?(j===ans?'right':sel===j?'wrong':''):'';return `<button class="opt ${cls}" ${attr}="${i}" data-o="${j}" aria-pressed="${sel===j}" ${lock||show?'disabled':''}><span class="ol">${j+1}</span>${o}${show&&sel===j?' (ฉันเลือก)':''}</button>`;}).join('')}</div>`;
const fb=(ok,why,t=['ถูกต้อง','ยังไม่ถูก'])=>`<div class="fb ${ok?'ok':'no'}"><b>${ok?t[0]:t[1]}</b> ${why}</div>`;

/* ---------- generic pages ---------- */
const PAGES={
1:X=>`<div class="p1grid"><div class="scene-wrap"><svg class="scene" viewBox="0 0 300 170" aria-hidden="true">${X.art()}</svg></div><div class="bigq"><small>คำถามสำคัญของการทดลองนี้</small><h3>${EQ[X.id].q}</h3><p style="margin:8px 0 0">ทำให้ครบ 11 หน้า แล้วนักเรียนจะตอบคำถามนี้ได้ด้วยตัวเอง</p></div></div>${objCards(X.obj)}<div class="callout"><b>เมื่อจบการทดลองนี้</b> ${X.objNote}</div>`,
2:X=>`${howto('คำชี้แจง',['อ่านคำศัพท์ภาษาไทยและดูภาพประกอบ','กดปุ่มลำโพง 🔊 เพื่อฟังเสียงภาษาไทย มลายู และอังกฤษ','ออกเสียงตามทีละคำ แล้วจดคำที่ยังจำไม่ได้'],'ถ้าเครื่องไม่มีเสียงภาษามลายู จะใช้เสียงอินโดนีเซียซึ่งออกเสียงใกล้เคียงกันแทน')}${vocabCards(X.vocab)}`,
3:X=>{const st=S[X.id],all=X.varQ.every((q,i)=>st.vars[i]!=null),sc=X.varQ.filter((q,i)=>st.vars[i]===q.ans).length;let last='';
 return `${skillCards(X.skills)}<h3 style="margin:24px 0 4px;font-size:20px">ตัวแปรในการทดลอง</h3><p class="note" style="margin:0 0 12px">เลือกคำตอบที่ถูกต้อง ระบบจะบอกทันทีว่าถูกหรือไม่</p>
 ${X.varQ.map((q,i)=>{const a=st.vars[i],h=q.g!==last?`<h4 class="vg">${q.g}</h4>`:'';last=q.g;return h+`<div class="q"><h3><span class="num">${i+1}</span>${q.q}</h3>${optBtns(q.opts,'data-vq',i,a,{ans:q.ans,show:a!=null})}${a!=null?fb(a===q.ans,q.why):''}</div>`;}).join('')}
 ${all?`<div class="callout"><b>ตอบถูก ${sc}/${X.varQ.length} ข้อ</b> สรุปตัวแปรของการทดลองนี้</div><div class="tscroll" style="margin-top:12px"><table class="vt">${X.varTable.map((r,i)=>`<tr>${r.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table></div><div class="acts" style="margin-top:12px"><button class="btn alt" data-act="vreset">ตอบใหม่</button></div>`:''}`;},
4:X=>{const a=S[X.id].warm;return `<div class="scene-wrap"><svg class="scene" viewBox="0 0 640 330" role="img" aria-label="${X.sit.alt}">${X.sit.svg()}</svg></div><p style="margin:16px 0 12px;font-size:18px">${X.sit.text}</p>
 <div class="q"><h3><span class="num">?</span>${X.sit.warm.q}</h3>${optBtns(X.sit.warm.opts,'data-warm',0,a)}${a!=null?`<p class="saved" style="margin:4px 0 0">บันทึกคำตอบแล้ว เราจะหาคำตอบด้วยการทดลอง แล้วกลับมาดูเฉลยในหน้า 10</p>`:''}</div>`;},
5:X=>`<p style="margin-top:0">ในห้องทดลองจำลอง นักเรียนจะใช้อุปกรณ์ต่อไปนี้</p><div class="mats">${X.mats.map(([t,d,s])=>`<div class="mat">${s}<b>${t}</b><span>${d}</span></div>`).join('')}</div><div class="callout"><b>ทดลองจริงในห้องเรียน</b> ${X.matNote}</div>`,
6:X=>`<div class="grid2">${X.proc.map(p=>`<div class="proc"><h3>${p.t}</h3>${p.mini()}<ol>${p.steps.map(s=>`<li>${s}</li>`).join('')}</ol></div>`).join('')}</div>`,
7:X=>{const st=S[X.id],L=st.locked;return `${howto('คำชี้แจง',['อ่านคำถามแต่ละข้อ','ชั้นที่ 1 เลือกคำตอบที่คิดว่าถูก 1 ข้อ','ชั้นที่ 2 เลือกเหตุผลที่สนับสนุนคำตอบ 1 ข้อ','กด “บันทึกคำทำนาย” แล้วห้องทดลองจะเปิด'],'ยังไม่ต้องกังวลว่าถูกหรือผิด เราจะกลับมาตรวจคำทำนายในหน้า 10')}
 ${X.pred.map((p,i)=>{const a=st.pred[i]||{};return `<div class="q"><h3><span class="num">${i+1}</span>${p.q}</h3><p class="tier">ชั้นที่ 1 คำตอบ</p>${optBtns(p.opts,'data-pq',i,a.c,{lock:L})}<p class="tier">ชั้นที่ 2 เหตุผล</p>${optBtns(p.ropts,'data-rq',i,a.r,{lock:L})}</div>`;}).join('')}
 <div class="acts">${L?`<span class="saved">บันทึกคำทำนายแล้ว ห้องทดลองเปิดแล้ว</span><button class="btn" data-go="8">ไปห้องทดลองจำลอง (หน้า 8)</button>`:`<button class="btn" data-act="lock">บันทึกคำทำนาย</button><span class="msg" id="pmsg"></span>`}</div>`;},
8:(X,part)=>{const pi=part==='A'?0:1,e3=X.id==='exp3';return `<div class="labhead"><span class="ptag">${e3?(pi?'3.2':'3.1'):(pi?'ตอนที่ 2':'ตอนที่ 1')}</span><div><h3>${X.proc[pi].t}</h3><p>เลือกค่า → กดปุ่มทดลอง → สังเกตผล → บันทึกผล ให้ครบทุกค่า</p></div></div>
 <div class="stage ${e3?'s3':''}"><div class="simbox"><div class="scene-wrap">${X.lab()}</div>${S[X.id].locked?'':`<div class="lockov"><div><p>ตอบคำถามชวนคิดในหน้า 7 ก่อน<br>แล้วห้องทดลองจะเปิด</p><button class="btn gold" data-go="7">ไปหน้า 7</button></div></div>`}</div>${e3?'<div class="gpanel" id="g3"></div>':''}</div><div id="simctl"></div><p class="note">${X.labNote}</p>`;},
9:X=>X.results(),
10:X=>{const st=S[X.id],Q=X.quiz,sc=Q.filter((q,i)=>st.quiz[i]===q.ans).length,done=Object.keys(st.quiz).length,w=X.sit.warm;
 return `<h3 class="rh">สถานการณ์ชวนคิด (หน้า 4)</h3><div class="q"><h3><span class="num">?</span>${w.q}</h3>${st.warm!=null?optBtns(w.opts,'data-x',0,st.warm,{ans:w.ans,show:true})+fb(st.warm===w.ans,w.why,['คิดถูกตั้งแต่แรก','คำตอบที่ถูกคือ ข้อที่มีกรอบสีเขียว']):`<p class="note">ยังไม่ได้ตอบในหน้า 4</p>`}</div>
 <h3 class="rh" style="margin-top:20px">ตรวจคำทำนายของฉัน (หน้า 7)</h3>
 ${st.locked?X.pred.map((p,i)=>{const a=st.pred[i]||{},ok1=a.c===p.ans,ok2=a.r===p.rans;return `<div class="q"><h3><span class="num">${i+1}</span>${p.q}</h3><p class="tier">ชั้นที่ 1 คำตอบ ${ok1?'✓':'✗'}</p>${optBtns(p.opts,'data-x',i,a.c,{ans:p.ans,show:true})}<p class="tier">ชั้นที่ 2 เหตุผล ${ok2?'✓':'✗'}</p>${optBtns(p.ropts,'data-x',i,a.r,{ans:p.rans,show:true})}${fb(ok1&&ok2,p.why,['เข้าใจถูกต้องทั้งคำตอบและเหตุผล',ok1||ok2?'ถูกบางส่วน':'ผลการทดลองต่างจากที่ทำนาย'])}</div>`;}).join(''):`<div class="callout" style="margin-top:0">ยังไม่ได้ทำนาย ไปตอบคำถามชวนคิดที่หน้า 7 ก่อน <button class="btn gold" data-go="7" style="margin-left:8px">ไปหน้า 7</button></div>`}
 <h3 class="rh" style="margin-top:20px">คำถามนี้มีคำตอบ <span class="note" style="font-family:Sarabun">ตอบแล้ว ${done}/${Q.length} ข้อ · ถูก ${sc} ข้อ</span></h3>
 ${Q.map((q,i)=>{const a=st.quiz[i];return `<div class="q"><h3><span class="num">${i+1}</span>${q.q}</h3>${optBtns(q.opts,'data-qq',i,a,{ans:q.ans,show:a!=null})}${a!=null?fb(a===q.ans,q.why):''}</div>`;}).join('')}
 ${done?`<button class="btn alt" data-act="qreset">ทำแบบทดสอบใหม่</button>`:''}`;},
11:X=>{const nx={exp1:'exp2',exp2:'exp3'}[X.id];return `<div class="eu"><small>ความเข้าใจที่คงทน</small><p>${EQ[X.id].eu}</p></div><div class="flow">${X.flow()}${DOWN}<div class="ansq"><small>ตอบคำถามสำคัญ</small><h3>${EQ[X.id].q}</h3><p>${EQ[X.id].a}</p></div></div><div class="copyrow"><button class="btn" data-act="copy">คัดลอกผลส่งครู</button>${nx?`<a class="btn alt" href="#${nx}/1">ไปการทดลองที่ ${X.no+1}</a>`:`<a class="btn alt" href="#home">กลับหน้าแรก</a>`}</div>`;}};

/* ---------- views ---------- */
function showAuthorPhoto(){
 if(!AUTHOR_PHOTO)return;
 const avatar=$('#author-avatar'), img=new Image();
 img.alt='';
 img.onload=()=>{
  avatar.appendChild(img);
  avatar.hidden=false;
 };
 img.src=AUTHOR_PHOTO;
}

function pct(k){return Math.round(new Set(S[k].seen.filter(x=>x<=NP)).size/NP*100);}
let heroMotion=RM?'idle':'playing';
const heroMotionLabel=()=>heroMotion==='playing'?'หยุด':'เล่น';
function viewHome(){setAc('c1');
 return `<div class="home"><section class="hero2"><div class="wrap"><div class="orgs"><img src="${LOGO_S}" alt="ตราโรงเรียนสวนพระยาวิทยา"><img src="${LOGO_P}" alt="ตราสำนักงานเขตพื้นที่การศึกษามัธยมศึกษานราธิวาส"><div class="ot"><b>โรงเรียนสวนพระยาวิทยา</b>สำนักงานเขตพื้นที่การศึกษามัธยมศึกษานราธิวาส</div></div>
 <span class="kicker">ห้องเรียนวิทยาศาสตร์พลังสิบ · วิทยาศาสตร์ ม.2</span><h1 class="one">E-lab <span>พลังงาน</span>และกฎการอนุรักษ์พลังงาน</h1><div class="h2grid"><div class="hleft">
 <div class="byline"><span class="av" id="author-avatar" hidden></span><div><small>จัดทำโดย</small><b>นางสาวโซฟีลาน มะดาแฮ</b><small>ครูชำนาญการ · โรงเรียนสวนพระยาวิทยา · สพม.นราธิวาส</small></div></div>
 <div class="cta"><a class="btn start-lab" href="#experiments">เริ่มการทดลอง <span class="start-lab-arrow" aria-hidden="true"></span></a></div></div>
 <div class="hero-preview" data-motion="${heroMotion==='playing'?'playing':'idle'}"><div class="heroart">${heroArt()}</div>
 <button type="button" class="hero-motion-toggle" data-act="hero-motion" aria-controls="hero-energy-scene">${heroMotionLabel()}</button></div></div></div></section>
 <div class="wrap"><footer class="f2"><img src="${LOGO_S}" alt=""><img src="${LOGO_P}" alt=""><span>ห้องปฏิบัติการเสมือนจริง (E-lab)  · จัดทำโดยนางสาวโซฟีลาน มะดาแฮ โรงเรียนสวนพระยาวิทยา สพม.นราธิวาส</span></footer></div></div>`;}

function viewExperiments(){setAc('c1');
 const cards=Object.values(EXPS).map(X=>{
  const progress=pct(X.id);
  return `<a class="xcard" href="#${X.id}/1" style="--ac:var(--${X.c});--acS:var(--${X.c}s)">
   <div class="art"><svg class="scene" viewBox="0 0 300 170" aria-hidden="true">${X.art()}</svg></div>
   <div class="tx"><small>การทดลองที่ ${X.no}</small><h2>${X.t}</h2><p>${X.d}</p>
    <div class="card-progress"><div class="card-progress-label"><span>ความคืบหน้า</span><b>${progress}%</b></div>
     <div class="bar" aria-hidden="true"><i style="width:${progress}%"></i></div></div>
    <span class="card-action">เปิดการทดลอง <span aria-hidden="true">→</span></span>
   </div></a>`;
 }).join('');
 return `<div class="experiment-menu"><div class="wrap">
  <h1>เลือกการทดลอง</h1><div class="cards2">${cards}</div>
  <section class="experiment-guide" aria-labelledby="experiment-guide-title">
   <h2 id="experiment-guide-title">ทำไมความรู้จาก E-lab จึงคงทน</h2>
   <div class="why">${WHY.map(([t,d,s])=>`<div><span aria-hidden="true">${s}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </section></div></div>`;
}
function viewExp(k,p){const X=EXPS[k],P=PG[p-1];setAc(X.c);if(!S[k].seen.includes(p)){S[k].seen.push(p);save();}
 const sub=P.r===9?(X.id!=='exp3'?'ตารางบันทึกผล':'ตารางและกราฟความสัมพันธ์ของ E, Ep, Ek'):P.r===8?(X.id==='exp3'?(P.part==='A'?'3.1 โยนลูกบอลขึ้น':'3.2 ปล่อยลูกบอลลง'):'ลงมือทดลองทีละตอน'):P.d;
 const title=P.r===8?'ห้องทดลองจำลอง':P.t;
 return `<section class="xhead"><div class="wrap"><small>การทดลองที่ ${X.no}</small><h1>${X.t}</h1><div class="eqbar"><b>คำถามสำคัญ</b> ${EQ[k].q}</div>
 <nav class="steps" aria-label="หน้าในการทดลอง">${PG.map((s,i)=>`<button data-go="${i+1}" class="${S[k].seen.includes(i+1)?'done':''}" ${p===i+1?'aria-current="step"':''}><span class="num">${s.n}</span>${s.t}</button>`).join('')}</nav></div></section>
 <div class="wrap"><article class="page">${''}<div class="ph"><span class="num">${P.n}</span><div><h2>${title}</h2><p>${sub}</p></div></div>${PAGES[P.r](X,P.part).replace(/หน้า (\d)/g,'หน้า\u00a0$1')}</article>
 <div class="pager">${p>1?`<button class="btn alt" data-go="${p-1}">‹ ${PG[p-2].n}<span class="lbl2"> ${PG[p-2].t}</span></button>`:'<a class="btn alt" href="#experiments">‹ เลือกการทดลอง</a>'}${p<NP?`<button class="btn" data-go="${p+1}">ถัดไป ${PG[p].n}<span class="lbl2"> ${PG[p].t}</span> ›</button>`:`<a class="btn" href="#experiments">กลับหน้าเลือกการทดลอง</a>`}</div></div>`;}

/* ---------- router ---------- */
let CUR={k:'home',p:0};
function route(){const [k,pp]=location.hash.slice(1).split('/');const app=$('#app');
 if(EXPS[k]){const p=Math.min(NP,Math.max(1,+pp||1));CUR={k,p};app.innerHTML=viewExp(k,p);const cur=$('.steps [aria-current]');if(cur)cur.scrollIntoView({block:'nearest',inline:'center'});if(PG[p-1].r===8)EXPS[k].bind(PG[p-1].part);}
 else if(k==='experiments'){CUR={k,p:0};app.innerHTML=viewExperiments();}
 else{CUR={k:'home',p:0};app.innerHTML=viewHome();showAuthorPhoto();}
 $('.nav a').setAttribute('aria-current',CUR.k==='home'?'page':'false');window.scrollTo(0,0);}
const go=p=>{location.hash=`${CUR.k}/${p}`;};
const rerender=()=>{const y=scrollY;route();window.scrollTo(0,y);};

/* ---------- events ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.act==='hero-motion'){
  heroMotion=heroMotion==='playing'?'paused':'playing';
  b.closest('.hero-preview').dataset.motion=heroMotion;
  b.textContent=heroMotionLabel();
  return;
 }
 if(b.dataset.say!=null){speak(b.dataset.say,b.dataset.lang,b);return;}
 if(b.dataset.go){go(+b.dataset.go);return;}
 const k=CUR.k,st=S[k];if(!st)return;const o=+b.dataset.o;
 if(b.dataset.vq!=null){const q=EXPS[k].varQ[+b.dataset.vq];st.vars[+b.dataset.vq]=o;save();o===q.ans?SFX.ok():SFX.no();rerender();return;}
 if(b.dataset.warm!=null){st.warm=o;save();rerender();return;}
 if(b.dataset.pq!=null&&!st.locked){const a=st.pred[+b.dataset.pq]=st.pred[+b.dataset.pq]||{};a.c=o;save();rerender();return;}
 if(b.dataset.rq!=null&&!st.locked){const a=st.pred[+b.dataset.rq]=st.pred[+b.dataset.rq]||{};a.r=o;save();rerender();return;}
 if(b.dataset.qq!=null){const q=EXPS[k].quiz[+b.dataset.qq];st.quiz[+b.dataset.qq]=o;save();o===q.ans?SFX.ok():SFX.no();rerender();return;}
 if(b.dataset.act==='lock'){const P=EXPS[k].pred,miss=P.findIndex((p,i)=>!st.pred[i]||st.pred[i].c==null||st.pred[i].r==null);
  if(miss>=0){$('#pmsg').textContent=`ข้อ ${miss+1} ยังไม่ครบ เลือกทั้งคำตอบและเหตุผล`;return;}st.locked=true;save();rerender();return;}
 if(b.dataset.act==='qreset'){st.quiz={};save();rerender();return;}
 if(b.dataset.act==='vreset'){st.vars={};save();rerender();return;}
 if(b.dataset.act==='copy'){copyRes(k);return;}});
function copyRes(k){const X=EXPS[k],st=S[k],sc=(L,A)=>L.filter((q,i)=>A[i]===q.ans).length;
 const L=[`E-lab การทดลองที่ ${X.no} ${X.t}`,...(S.name?[`ชื่อ: ${S.name}`]:[]),`ตัวแปร: ถูก ${sc(X.varQ,st.vars)}/${X.varQ.length} ข้อ`,`สถานการณ์ชวนคิด: ${st.warm!=null?X.sit.warm.opts[st.warm]+(st.warm===X.sit.warm.ans?' (ถูก)':' (ไม่ถูก)'):'-'}`,'คำทำนาย (คำตอบ/เหตุผล):',
  ...X.pred.map((p,i)=>{const a=st.pred[i]||{};return `${i+1}. ${a.c===p.ans?'ถูก':'ไม่ถูก'} / ${a.r===p.rans?'ถูก':'ไม่ถูก'}`;}),'ผลการทดลอง:',...X.copy(),`คำถามนี้มีคำตอบ: ถูก ${sc(X.quiz,st.quiz)}/${X.quiz.length} ข้อ`];
 const txt=L.join('\n');const fall=()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('คัดลอกแล้ว นำไปวางในแชทส่งครูได้เลย');}catch(e){toast('คัดลอกไม่สำเร็จ');}ta.remove();};
 if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast('คัดลอกแล้ว นำไปวางในแชทส่งครูได้เลย'),fall);else fall();}

/* ---------- boot ---------- */
document.body.insertAdjacentHTML('afterbegin',DEFS);$('#hlogo').src=LOGO_S;
addEventListener('hashchange',route);route();
