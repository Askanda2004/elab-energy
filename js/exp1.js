/* ================= EXPERIMENT 1 : Ep ================= */
const R1=m=>(14+4*m)/16;
const TS1=E=>E<30?0:E<60?1:E<80?2:3, TT1=['กระเบื้องไม่แตก','กระเบื้องร้าว','กระเบื้องแตก','กระเบื้องแตกกระจาย'];
const sign=(x,g,t1,t2)=>`<rect x="${x-4}" y="${g-74}" width="8" height="74" fill="#8a8f9e" stroke="${OL}" stroke-width="2"/><rect x="${x-62}" y="${g-118}" width="124" height="50" rx="8" fill="#ffd23f" stroke="${OL}" stroke-width="2.5"/><text x="${x}" y="${g-98}" text-anchor="middle" style="font:700 14px Sarabun" fill="${OL}">${t1}</text><text x="${x}" y="${g-79}" text-anchor="middle" style="font:700 14px Sarabun" fill="${OL}">${t2}</text>`;
const tileDraw=(x1,x2,y,st,cx)=>tileR(x1,x2,y,st,cx);
function scene1Sit(){const g=290;return bg('st1',640,330,g,{sun:[90,52]})+palm(330,g,70)+sclCoco(318,92,1.25,'calm')+sclCoco(348,98,.8,'calm')+sclCoco(354,190,1,'calm')
 +sign(110,g,'ระวัง!','ลูกมะพร้าวหล่น');}
function art1(){const g=150;return bg('a1x',300,170,g,{sun:[262,40]})+`<rect x="40" y="40" width="9" height="${g-40}" fill="#ffd65a" stroke="${OL}" stroke-width="2"/>`+sclCoco(150,58,1.1,'wow')+`<line x1="150" y1="80" x2="150" y2="114" stroke="${OL}" stroke-width="2" stroke-dasharray="4 5"/>`+tileDraw(96,204,g-28,1,150)+`<text x="60" y="32" class="lb" fill="#2b5be0">Ep = mgh</text>`;}
function mini1(part){const W=480,H=160,g=138,ty=g-22;let o=`<rect width="${W}" height="${H}" fill="#e8f5ff"/><rect y="${g}" width="${W}" height="${H-g}" fill="#7ccf5b"/><line x1="0" y1="${g}" x2="${W}" y2="${g}" stroke="${OL}" stroke-width="2"/>`;
 const xs=[80,190,300,410];
 if(part==='A'){[1,2,3,4].forEach((h,i)=>{const x=xs[i],y=ty-12-h*20;o+=`<rect x="${x-34}" y="${ty}" width="68" height="7" fill="#eef0f4" stroke="${OL}" stroke-width="1.5"/><line x1="${x}" y1="${y+12}" x2="${x}" y2="${ty}" stroke="${OL}" stroke-width="1.5" stroke-dasharray="3 4"/>`+sclCoco(x,y,.7,'calm')+`<text x="${x+14}" y="${y+4}" style="font:700 13px Sarabun">${h} m</text>`;});o+=`<text x="12" y="20" style="font:700 13px Sarabun" fill="#2b5be0">มะพร้าว 2 kg ทุกครั้ง</text>`;}
 else{o+=`<line x1="30" y1="${ty-56}" x2="${W-20}" y2="${ty-56}" stroke="#2b5be0" stroke-width="2" stroke-dasharray="6 5"/><text x="${W-20}" y="${ty-64}" text-anchor="end" style="font:700 13px Sarabun" fill="#2b5be0">h = 2 m เท่ากัน</text>`;[1,2,3,4].forEach((m,i)=>{const x=xs[i];o+=`<rect x="${x-34}" y="${ty}" width="68" height="7" fill="#eef0f4" stroke="${OL}" stroke-width="1.5"/>`+sclCoco(x,ty-56,R1(m)*.6,'calm')+`<text x="${x}" y="${g+16}" text-anchor="middle" style="font:700 13px Sarabun">${m} kg</text>`;});}
 return `<svg class="mini" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`;}
const MAT1=[
 ['ลูกมะพร้าว 4 ลูก','มวล 1, 2, 3, 4 kg',`<svg viewBox="0 0 160 96">${[1,2,3,4].map((m,i)=>sclCoco(22+i*38,58-m*2,R1(m)*.55,'calm')+`<text x="${22+i*38}" y="92" text-anchor="middle" style="font:700 11px Sarabun">${m} kg</text>`).join('')}</svg>`],
 ['เสาวัดความสูง','0–5 เมตร',`<svg viewBox="0 0 160 96"><rect x="72" y="6" width="16" height="86" rx="3" fill="#ffd65a" stroke="${OL}" stroke-width="2"/>${[0,1,2,3,4,5].map(i=>`<line x1="72" y1="${88-i*16}" x2="82" y2="${88-i*16}" stroke="${OL}" stroke-width="2"/><text x="64" y="${92-i*16}" text-anchor="end" style="font:700 11px Sarabun">${i}</text>`).join('')}</svg>`],
 ['แผ่นกระเบื้อง','ชนิดและขนาดเดียวกันทุกแผ่น',`<svg viewBox="0 0 160 96">${tileDraw(20,140,46,0,80)}</svg>`],
 ['อิฐรองกระเบื้อง','2 ก้อน',`<svg viewBox="0 0 160 96"><rect x="30" y="40" width="44" height="30" fill="#c0603a" stroke="${OL}" stroke-width="2"/><rect x="86" y="40" width="44" height="30" fill="#c0603a" stroke="${OL}" stroke-width="2"/></svg>`],
 ['เครื่องชั่ง','ชั่งมวลลูกมะพร้าว (kg)',`<svg viewBox="0 0 160 96"><rect x="40" y="46" width="80" height="40" rx="10" fill="#dfe6f3" stroke="${OL}" stroke-width="2.5"/><rect x="56" y="56" width="48" height="20" rx="4" fill="#1d2540"/><text x="80" y="71" text-anchor="middle" style="font:700 13px Kanit" fill="#8ff0a4">2.0 kg</text><rect x="30" y="38" width="100" height="8" rx="4" fill="#9aa6bd" stroke="${OL}" stroke-width="2"/>${sclCoco(80,22,.8,'calm')}</svg>`],
 ['ใบบันทึกผล','ตารางผลการทดลองในหน้า 9',`<svg viewBox="0 0 160 96"><rect x="44" y="6" width="72" height="86" rx="6" fill="#fff" stroke="${OL}" stroke-width="2.5"/>${[0,1,2,3].map(i=>`<line x1="54" y1="${26+i*16}" x2="106" y2="${26+i*16}" stroke="#9aa6bd" stroke-width="2"/>`).join('')}<path d="M54 84H106" stroke="#9aa6bd" stroke-width="2"/></svg>`]];

/* sim */
const L1={part:'A',m:2,h:1,p:0,busy:false,landed:false,fx:0};
const E1=()=>L1.m*G*L1.h;
function draw1(){const sv=$('#sv1');if(!sv)return;const g=304,ty=g-34,pxm=44,cx=360,x1=270,x2=450,E=E1(),st=TS1(E),r=16*R1(L1.m);
 let o=bg('s1x',640,340,g,{sun:[560,52]})+`<rect x="114" y="${ty}" width="24" height="${g-ty}" fill="#9aa6bd" stroke="${OL}" stroke-width="2"/>`+pole(118,ty,pxm,5);
 const relY=ty-L1.h*pxm;o+=`<line x1="134" y1="${relY}" x2="${cx-34}" y2="${relY}" stroke="#2b5be0" stroke-width="2.5" stroke-dasharray="7 6"/>`+dimV(205,ty,relY,`h = ${L1.h} m`);
 o+=tileDraw(x1,x2,ty,L1.landed?st:0,cx);
 const fall=L1.h*pxm*(1-L1.p*L1.p);let bottom=L1.landed?(st>=2?g-2:ty):ty-fall;const cy=bottom-r;
 {const ay=ty-L1.h*pxm-2*r-10,open=L1.p>0||L1.landed;o+=`<rect x="134" y="${ay-5}" width="${cx-128}" height="9" rx="3" fill="#9aa6bd" stroke="${OL}" stroke-width="1.5"/><path d="M${cx-10} ${ay+4}q${open?-12:-4} 8 ${open?-8:0} ${open?10:14}M${cx+10} ${ay+4}q${open?12:4} 8 ${open?8:0} ${open?10:14}" fill="none" stroke="#5d6573" stroke-width="3.5" stroke-linecap="round"/>`;}
 if(L1.p>0&&!L1.landed)o+=`<path d="M${cx-r-8} ${cy-r-10}v-22M${cx+r+8} ${cy-r-10}v-22M${cx} ${cy-r-14}v-26" stroke="${OL}" stroke-width="2.5" stroke-linecap="round" opacity=".4"/>`;
 o+=shadow(cx,ty+1,r*(.4+.6*(L1.landed?1:Math.max(0,1-fall/200))),3,.25)+sclCoco(cx,cy,R1(L1.m));
 if(L1.landed&&L1.fx>0&&st>=1)o+=burst(cx+r+26,ty-30,.6+L1.fx*.5);
 if(L1.landed)o+=`<text x="${cx}" y="${g+28}" text-anchor="middle" class="lb" fill="${st?'#b4382a':'#17834f'}">${TT1[st]}</text>`;
 o+=palm(612,g,90);
 o+=topL(`Ep = ${n(E)} J`,'#2b5be0');sv.innerHTML=o;}
const NEED1={A:[1,2,3,4],B:[1,2,3,4]};
function ctl1(){const A=L1.part==='A';
 return `<div class="ctlbar energy-controls"><div class="bsec"><div class="bl">${A?'ความสูงที่ปล่อย (h)':'มวลของลูกมะพร้าว (m)'} <em>ตัวแปรต้น</em></div><div class="chips">${A?[1,2,3,4].map(h=>`<button class="chip ${L1.h===h?'on':''}" data-h="${h}">${h} m</button>`).join(''):[1,2,3,4].map(m=>`<button class="chip ${L1.m===m?'on':''}" data-m="${m}">${m} kg</button>`).join('')}</div><div class="fixed">ตัวแปรควบคุม: ${A?'มวล 2 kg':'ความสูง 2 m'} · กระเบื้องชนิดเดียวกัน</div></div>
 <div class="bsec act"><button class="btn big" id="sRun">ปล่อยลูกมะพร้าว</button><button class="btn alt" id="sRec">บันทึกผล</button></div>
 <div class="bsec out energy-out">
  <div class="rd energy-readout">
   <span>พลังงานศักย์โน้มถ่วง (Ep)</span>
   <div class="energy-formula"><div>= m × g × h</div><div id="sC"></div></div>
   <b id="sE"></b>
  </div>
  <div class="rd"><span>ผลต่อกระเบื้อง</span><b id="sR" class="sm"></b></div>
 </div></div>
 <div class="under"><div class="prog" id="sProg"></div></div><p class="msg" id="sMsg"></p>`;}
function upd1(){if(!$('#sE'))return;const E=E1();$('#sE').textContent=`= ${n(E)} J`;$('#sR').textContent=L1.landed?TT1[TS1(E)]:'–';
 $('#sC').textContent=`= ${L1.m} × ${G} × ${L1.h}`;
 const R=S.exp1.rows[L1.part]||[],key=L1.part==='A'?'h':'m';$('#sProg').innerHTML='<span class="pl">บันทึกแล้ว</span>'+NEED1[L1.part].map(v=>{const ok=R.some(r=>r[key]===v);return `<span class="${ok?'ok':''}">${v}${key==='h'?' m':' kg'}${ok?' ✓':''}</span>`;}).join('');draw1();}
function bind1(part){const box=$('#simctl');const reset=()=>{L1.p=0;L1.landed=false;L1.fx=0;};
 if(L1.part!==part){L1.part=part;if(part==='A'){L1.m=2;L1.h=1;}else{L1.h=2;L1.m=1;}}reset();const re=()=>{box.innerHTML=ctl1();upd1();};re();
 box.onclick=e=>{const b=e.target.closest('button');if(!b||L1.busy||b.dataset.go)return;
  if(b.dataset.m){L1.m=+b.dataset.m;reset();re();return;}if(b.dataset.h){L1.h=+b.dataset.h;reset();re();return;}
  if(b.id==='sRun'){if(!S.exp1.locked)return;reset();L1.busy=true;b.disabled=true;$('#sMsg').textContent='';const fd=450+320*Math.sqrt(L1.h);SFX.whoosh(fd/1000);
   animate(fd,p=>{L1.p=p;draw1();},()=>{L1.landed=true;const st=TS1(E1());SFX.thud(1.2-L1.m*.1);if(st)SFX.crack(st);animate(420,q=>{L1.fx=q;draw1();},()=>{L1.fx=0;L1.busy=false;b.disabled=false;b.textContent='ปล่อยอีกครั้ง';upd1();$('#sMsg').textContent='สังเกตผลแล้วกด “บันทึกผล”';});});return;}
  if(b.id==='sRec'){if(!L1.landed){$('#sMsg').textContent='กด “ปล่อยลูกมะพร้าว” ก่อน แล้วจึงบันทึกผล';return;}
   const E=E1(),row={m:L1.m,h:L1.h,E,s:TS1(E)},key=L1.part==='A'?'h':'m',R=S.exp1.rows[L1.part]=S.exp1.rows[L1.part]||[],i=R.findIndex(r=>r[key]===row[key]);
   if(i>=0)R[i]=row;else R.push(row);R.sort((a,b)=>a[key]-b[key]);save();SFX.click();upd1();
   const left=NEED1[L1.part].filter(v=>!R.some(r=>r[key]===v));$('#sMsg').innerHTML=left.length?`บันทึกแล้ว เหลืออีก ${left.length} ค่า`:(L1.part==='A'?'ครบตอนที่ 1 แล้ว <button class="btn gold" data-go="9">ไปตอนที่ 2 ›</button>':'ครบตอนที่ 2 แล้ว <button class="btn gold" data-go="10">ดูผลการทดลอง ›</button>');}};}

const EXP1={id:'exp1',no:1,t:'พลังงานศักย์โน้มถ่วง (Ep)',d:'ปล่อยลูกมะพร้าวจากความสูงต่างกันและมวลต่างกันลงบนกระเบื้อง ดูว่า Ep ขึ้นกับอะไร',c:'c1',hex:'#2b5be0',art:art1,
 obj:['อธิบายได้ว่าพลังงานศักย์โน้มถ่วงของวัตถุขึ้นกับมวลและความสูงจากระดับอ้างอิง','ทดลองโดยควบคุมตัวแปร บันทึกผลลงตาราง และคำนวณ Ep = mgh ได้','ตระหนักถึงอันตรายของวัตถุที่อยู่บนที่สูง และป้องกันอันตรายในบ้านและชุมชนได้'],
 objNote:'นักเรียนจะตอบได้ว่า ทำไมลูกมะพร้าวลูกใหญ่บนยอดต้นจึงอันตรายกว่าลูกเล็กที่ห้อยต่ำ',
 vocab:[{s:'E',th:'พลังงาน',ms:'tenaga',en:'energy'},{s:'E<sub>p</sub>',th:'พลังงานศักย์โน้มถ่วง',ms:'tenaga keupayaan graviti',en:'gravitational potential energy'},{s:'m',th:'มวล',ms:'jisim',en:'mass'},{s:'h',th:'ความสูง',ms:'ketinggian',en:'height'},{s:'g',th:'ความเร่งโน้มถ่วง',ms:'pecutan graviti',en:'gravitational acceleration'},{s:'0',th:'ระดับอ้างอิง',ms:'aras rujukan',en:'reference level'},{s:'J',th:'จูล',ms:'joule',en:'joule'},{s:'x→y',th:'ตัวแปร',ms:'pemboleh ubah',en:'variable'}],
 skills:[['eye','ดูการตกของลูกมะพร้าวและสภาพกระเบื้อง'],['ruler','อ่านความสูงจากเสาวัด'],['num','คำนวณ Ep = m × g × h'],['vars','เปลี่ยนตัวแปรทีละตัว ตัวอื่นคงที่'],['flask','ปล่อยลูกมะพร้าวตามขั้นตอนครบทุกค่า'],['chart','บันทึกผลลงตาราง'],['bulb','อ่านตารางแล้วสรุปความสัมพันธ์']],
 varQ:[{g:'ตอนที่ 1 ความสูงต่างกัน',q:'ตัวแปรต้นคืออะไร',opts:['มวลของลูกมะพร้าว','ความสูงที่ปล่อยลูกมะพร้าว','ชนิดของกระเบื้อง'],ans:1,why:'สิ่งที่เราตั้งใจเปลี่ยนในตอนที่ 1 คือความสูง 1, 2, 3, 4 m'},
  {g:'ตอนที่ 1 ความสูงต่างกัน',q:'ตัวแปรตามคืออะไร',opts:['พลังงานศักย์ (ดูจากความเสียหายของกระเบื้อง)','ความสูงที่ปล่อย','สีของลูกมะพร้าว'],ans:0,why:'สิ่งที่เปลี่ยนตามความสูงคือ Ep ซึ่งเห็นได้จากความเสียหายของกระเบื้อง'},
  {g:'ตอนที่ 1 ความสูงต่างกัน',q:'ตัวแปรควบคุมคืออะไร',opts:['ความสูงที่ปล่อย','ความเสียหายของกระเบื้อง','มวลของลูกมะพร้าว และชนิดของกระเบื้อง'],ans:2,why:'ต้องใช้มะพร้าว 2 kg และกระเบื้องชนิดเดียวกันทุกครั้ง ผลจึงเกิดจากความสูงเท่านั้น'},
  {g:'ตอนที่ 2 มวลต่างกัน',q:'ตัวแปรต้นคืออะไร',opts:['มวลของลูกมะพร้าว','ความสูงที่ปล่อย','ความเสียหายของกระเบื้อง'],ans:0,why:'ตอนที่ 2 เปลี่ยนมวลเป็น 1, 2, 3, 4 kg'},
  {g:'ตอนที่ 2 มวลต่างกัน',q:'ตัวแปรตามคืออะไร',opts:['ชนิดของกระเบื้อง','พลังงานศักย์ (ดูจากความเสียหายของกระเบื้อง)','มวลของลูกมะพร้าว'],ans:1,why:'ผลที่วัดคือ Ep และความเสียหายของกระเบื้อง'},
  {g:'ตอนที่ 2 มวลต่างกัน',q:'ตัวแปรควบคุมคืออะไร',opts:['มวลของลูกมะพร้าว','ความสูงที่ปล่อย และชนิดของกระเบื้อง','ความเสียหายของกระเบื้อง'],ans:1,why:'ปล่อยจากความสูง 2 m และใช้กระเบื้องชนิดเดียวกันทุกครั้ง'}],
 varTable:[['ตัวแปร','ตอนที่ 1 ความสูงต่างกัน','ตอนที่ 2 มวลต่างกัน'],['ตัวแปรต้น','ความสูง 1, 2, 3, 4 m','มวล 1, 2, 3, 4 kg'],['ตัวแปรตาม','Ep (ความเสียหายของกระเบื้อง)','Ep (ความเสียหายของกระเบื้อง)'],['ตัวแปรควบคุม','มวล 2 kg, กระเบื้องชนิดเดียวกัน','ความสูง 2 m, กระเบื้องชนิดเดียวกัน']],
 sit:{svg:()=>scene1Sit(),alt:'ต้นมะพร้าวที่มีลูกมะพร้าวหลายขนาดอยู่สูงต่างกัน และป้ายระวังลูกมะพร้าวหล่น',text:'ฟาห์มีเดินกลับบ้านผ่านสวนมะพร้าว เห็นป้าย <b>“ระวัง! ลูกมะพร้าวหล่น”</b> บนต้นมีลูกมะพร้าวลูกใหญ่อยู่บนยอด ลูกเล็กอยู่ข้าง ๆ และอีกลูกห้อยอยู่ต่ำกว่า ฟาห์มีสงสัยว่า ถ้าลูกมะพร้าวหล่นลงมา ลูกไหนจะทำให้เจ็บมากที่สุด',
  warm:{q:'นักเรียนคิดว่า ลูกมะพร้าวลูกไหนอันตรายที่สุดถ้าหล่นลงมา',opts:['ลูกใหญ่ที่อยู่บนยอด','ลูกเล็กที่อยู่บนยอด','ลูกที่ห้อยต่ำกว่า'],ans:0,why:'ลูกใหญ่บนยอดมีทั้งมวลมากและอยู่สูง จึงมี Ep มากที่สุด'}},
 mats:MAT1,matNote:'ถ้าครูอยากให้ทดลองจริงด้วย ใช้ลูกเหล็กหรือก้อนดินน้ำมันหลายขนาด และแผ่นโฟมหรือขนมปังกรอบแทนกระเบื้อง ปล่อยจากความสูงไม่เกิน 1 เมตร',
 proc:[{t:'ตอนที่ 1 ความสูงต่างกัน มวลเท่ากัน',mini:()=>mini1('A'),steps:['เปิดหน้า 8.1 ระบบใช้ลูกมะพร้าว 2 kg','เลือกความสูง 1 m แล้วกด “ปล่อยลูกมะพร้าว”','สังเกตกระเบื้อง อ่านค่า Ep แล้วกด “บันทึกผล”','ทำซ้ำที่ความสูง 2, 3 และ 4 m']},
  {t:'ตอนที่ 2 มวลต่างกัน ความสูงเท่ากัน',mini:()=>mini1('B'),steps:['เปิดหน้า 8.2 ระบบตั้งความสูงไว้ที่ 2 m','เลือกลูกมะพร้าว 1 kg แล้วกด “ปล่อยลูกมะพร้าว”','สังเกตกระเบื้อง อ่านค่า Ep แล้วกด “บันทึกผล”','ทำซ้ำกับลูกมะพร้าว 2, 3 และ 4 kg แล้วไปดูตารางผลการทดลองในหน้า 9']}],
 pred:[{q:'ปล่อยลูกมะพร้าวมวลเท่ากันจากความสูงต่างกัน ลูกที่ปล่อยจากที่สูงกว่าจะเป็นอย่างไร',opts:['มี Ep มากกว่า กระเบื้องเสียหายมากกว่า','มี Ep น้อยกว่า กระเบื้องเสียหายน้อยกว่า','มี Ep เท่ากัน กระเบื้องเสียหายเท่ากัน'],ans:0,
   ropts:['เพราะมวลเท่ากัน จึงมีพลังงานเท่ากัน','เพราะ Ep ขึ้นกับความสูง ยิ่งสูง Ep ยิ่งมาก','เพราะยิ่งอยู่สูง ยิ่งไกลพื้นโลก จึงมีพลังงานน้อย'],rans:1,why:'Ep = mgh เมื่อมวลเท่ากัน ความสูงมากขึ้น Ep มากขึ้น กระเบื้องจึงเสียหายมากขึ้น'},
  {q:'ปล่อยลูกมะพร้าวจากความสูงเท่ากัน ลูกที่มีมวลมากกว่าจะเป็นอย่างไร',opts:['มี Ep น้อยกว่า','มี Ep มากกว่า','มี Ep เท่ากัน'],ans:1,
   ropts:['เพราะลูกเล็กตกเร็วกว่า จึงมีพลังงานมากกว่า','เพราะทุกลูกตกถึงกระเบื้องพร้อมกัน จึงมีพลังงานเท่ากัน','เพราะ Ep ขึ้นกับมวล มวลมาก Ep มาก'],rans:2,why:'Ep = mgh เมื่อความสูงเท่ากัน มวลมากขึ้น Ep มากขึ้น มวล 2 เท่า Ep 2 เท่า'}],
 lab:()=>`<svg class="scene" id="sv1" viewBox="0 0 640 340" role="img" aria-label="ห้องทดลองจำลอง ปล่อยลูกมะพร้าวลงบนแผ่นกระเบื้อง"></svg>`,labNote:'g = 10 m/s² · ใช้ผิวกระเบื้องเป็นระดับอ้างอิง (h = 0) · ระดับความเสียหายเป็นแบบจำลอง: ไม่แตกเมื่อ Ep น้อยกว่า 30 J ร้าว 30–59 J แตก 60–79 J แตกกระจายตั้งแต่ 80 J',bind:bind1,
 results:()=>{const A=S.exp1.rows.A||[],B=S.exp1.rows.B||[];return `<div class="grid2"><div><h3 class="rh">ตอนที่ 1 ความสูงต่างกัน (m = 2 kg)</h3>${tbl(['h (m)','m (kg)','Ep (J)','ผลต่อกระเบื้อง'],A.map(r=>[r.h,r.m,n(r.E),TT1[r.s]]))}</div>
  <div><h3 class="rh">ตอนที่ 2 มวลต่างกัน (h = 2 m)</h3>${tbl(['m (kg)','h (m)','Ep (J)','ผลต่อกระเบื้อง'],B.map(r=>[r.m,r.h,n(r.E),TT1[r.s]]))}</div></div>
  <div class="callout"><b>อ่านตาราง</b> ${A.length>=4&&B.length>=4?'ตอนที่ 1 ความสูงเพิ่มขึ้น Ep เพิ่มขึ้น (1 m → 20 J, 2 m → 40 J) ความสูง 2 เท่า Ep 2 เท่า · ตอนที่ 2 มวลเพิ่มขึ้น Ep เพิ่มขึ้น มวล 2 เท่า Ep 2 เท่า กระเบื้องจึงเสียหายมากขึ้นตามลำดับ':'ทดลองให้ครบทั้งสองตอน ตอนละ 4 ค่า แล้วดูว่าเมื่อความสูงหรือมวลเพิ่มขึ้น Ep เปลี่ยนไปอย่างไร'}</div>`;},
 done:()=>(S.exp1.rows.A||[]).length>=4&&(S.exp1.rows.B||[]).length>=4,
 copy:()=>['ตอนที่ 1 (m = 2 kg): '+((S.exp1.rows.A||[]).map(r=>`${r.h} m = ${n(r.E)} J ${TT1[r.s]}`).join(', ')||'-'),'ตอนที่ 2 (h = 2 m): '+((S.exp1.rows.B||[]).map(r=>`${r.m} kg = ${n(r.E)} J ${TT1[r.s]}`).join(', ')||'-')],
 quiz:[{q:'ลูกบอล 1, 2, 3 ขนาดเท่ากัน ลูกที่ 1 อยู่สูงที่สุด ลูกที่ 3 สูงรองลงมา ลูกที่ 2 ต่ำที่สุด เรียงลำดับ Ep จากมากไปน้อยได้อย่างไร',opts:['2 > 3 > 1','1 > 3 > 2','1 = 2 = 3'],ans:1,why:'มวลเท่ากัน ลูกที่อยู่สูงกว่ามี Ep มากกว่า จึงได้ 1 > 3 > 2'},
  {q:'ลูกมะพร้าวมวล 2 kg อยู่สูงจากพื้น 5 m มีพลังงานศักย์โน้มถ่วงเท่าใด',opts:['10 J','50 J','100 J'],ans:2,why:'Ep = mgh = 2 × 10 × 5 = 100 J'},
  {q:'กล่อง A มวล 1 kg อยู่สูง 4 m กล่อง B มวล 2 kg อยู่สูง 2 m ข้อใดถูก',opts:['A มี Ep มากกว่า','มี Ep เท่ากัน','B มี Ep มากกว่า'],ans:1,why:'A = 1 × 10 × 4 = 40 J และ B = 2 × 10 × 2 = 40 J จึงเท่ากัน'},
  {q:'ลูกบอลวางนิ่งบนพื้น (ใช้พื้นเป็นระดับอ้างอิง) มีพลังงานศักย์โน้มถ่วงเท่าใด',opts:['มากที่สุด','เท่ากับมวลของลูกบอล','เป็นศูนย์'],ans:2,why:'h = 0 จึงได้ Ep = m × g × 0 = 0'},
  {q:'ทำไมไม่ควรวางของหนักไว้บนชั้นที่สูงมาก',opts:['ของหนักบนที่สูงมี Ep มาก ถ้าตกลงมาจะอันตราย','ของจะหนักขึ้นเมื่ออยู่สูง','ชั้นวางจะมีพลังงานจลน์มากขึ้น'],ans:0,why:'มวลมากและอยู่สูงทำให้ Ep มาก เมื่อตกลงมา Ep เปลี่ยนเป็นพลังงานที่ทำให้เกิดความเสียหาย'}],
 flow:()=>`${flowBox('วัตถุอยู่สูงจากระดับอ้างอิง','เช่น ลูกมะพร้าวบนต้น ถังน้ำบนหอสูง')}${DOWN}${flowBox('มีพลังงานศักย์โน้มถ่วง (Ep)','พลังงานที่สะสมไว้เพราะตำแหน่งที่สูง','hl')}${DOWN}
  <div class="branch"><div class="fbx"><svg viewBox="0 0 96 96" aria-hidden="true">${sclCoco(26,70,.8,'calm')}${sclCoco(68,26,.8,'wow')}<line x1="6" y1="90" x2="90" y2="90" stroke="${OL}" stroke-width="2"/></svg><div><h3>สูงขึ้น → Ep มากขึ้น</h3><p>มวลเท่ากัน ความสูง 2 เท่า Ep 2 เท่า กระเบื้องเสียหายมากขึ้น</p></div></div>
  <div class="fbx"><svg viewBox="0 0 96 96" aria-hidden="true">${sclCoco(24,58,.7,'calm')}${sclCoco(66,52,1.2,'wow')}<line x1="6" y1="30" x2="90" y2="30" stroke="#2b5be0" stroke-width="2" stroke-dasharray="4 4"/></svg><div><h3>มวลมากขึ้น → Ep มากขึ้น</h3><p>ความสูงเท่ากัน มวล 2 เท่า Ep 2 เท่า</p></div></div></div>${DOWN}
  <div class="fbx hl"><div class="big">Ep = m × g × h</div><p>Ep แปรผันตรงกับมวลและความสูง (หน่วยจูล J)</p></div>${DOWN}${flowBox('นำไปใช้ในชีวิต','ไม่ยืนใต้ต้นมะพร้าว ไม่วางของหนักบนชั้นสูง และใช้พลังงานศักย์ของน้ำบนที่สูงผลิตไฟฟ้า','gold')}`};
