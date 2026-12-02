const sedan=(x,g)=>sedanR(x,g),bigTruck=(x,g)=>truckR(x,g),treeD=treeR,houseD=houseR;
/* ================= EXPERIMENT 2 : Ek ================= */
const wheel2=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#2b2f3a" stroke="${OL}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="${r*.42}" fill="#c9ced8"/>`;
const VEH2={car:{n:'รถเก๋ง',m:1000,len:176,draw:(x,g)=>sedanR(x,g)},pick:{n:'รถกระบะ',m:2000,len:206,draw:(x,g)=>pickupR(x,g)},big:{n:'รถบรรทุก',m:5000,len:264,draw:(x,g)=>truckR(x,g)}};
const TA2=E=>E<25000?0:E<100000?1:E<150000?2:3, TTA2=['ต้นไม้สั่น ใบร่วง','กิ่งหัก ต้นไม้เอียง','ต้นไม้เอนเกือบล้ม','ต้นไม้หักโค่น'];
const TB2=E=>E<75000?0:E<150000?1:2, TTB2=['กำแพงบุบเล็กน้อย','กำแพงร้าว','กำแพงพังเป็นรู'];
const L2={part:'A',v:5,veh:'car',p:0,busy:false,hit:false,fx:0};
const m2=()=>L2.part==='A'?1000:VEH2[L2.veh].m, E2=()=>.5*m2()*L2.v**2;
function draw2(){const sv=$('#sv2');if(!sv)return;const g=272,A=L2.part==='A',V=A?VEH2.car:VEH2[L2.veh],E=E2(),tx=A?500:470,stop=tx-V.len-(A?12:2);
 let o=bg('s2x',640,340,g,{sun:[560,48]})+`<rect y="${g-4}" width="640" height="4" fill="#b8bcc4"/><rect y="${g}" width="640" height="40" fill="url(#gRoad)"/><path d="M0 ${g+20}H640" stroke="#fff" stroke-width="3" stroke-dasharray="22 16"/><rect y="${g+40}" width="640" height="30" fill="#7ccf5b"/>`;
 const st=A?TA2(E):TB2(E);
 o+=A?treeD(tx+20,g,L2.hit?st:-1,L2.hit&&L2.fx>0?Math.sin(L2.fx*12)*4*(1-L2.fx):0):houseD(tx,g,L2.hit?st:-1);
 const vx=16+L2.p*(stop-16)-(L2.hit&&L2.fx>0?Math.sin(L2.fx*Math.PI)*10:0);
 if(L2.p>0&&L2.p<1)o+=`<path d="M${vx-10} ${g-40}h-40M${vx-14} ${g-56}h-30M${vx-10} ${g-24}h-34" stroke="${OL}" stroke-width="2.5" stroke-linecap="round" opacity=".45"/>`;
 o+=V.draw(vx,g);
 if(L2.hit&&L2.fx>0)o+=burst(stop+V.len+4,g-60,.7+L2.fx*.6);
 if(L2.hit)o+=`<text x="${tx+(A?20:70)}" y="${g+62}" text-anchor="middle" class="lb" fill="#b4382a">${A?TTA2[st]:TTB2[st]}</text>`;
 o+=topL(`Ek = ${n(E,0)} J`,'#d9541c')+topR(`v = ${L2.v} m/s`,OL);sv.innerHTML=o;}
const NEED2={A:[5,10,15,20],B:['car','pick','big']};
function ctl2(){const A=L2.part==='A';
 return `<div class="ctlbar energy-controls"><div class="bsec"><div class="bl">${A?'อัตราเร็ว (v)':'ยานพาหนะ (มวล m)'} <em>ตัวแปรต้น</em></div><div class="chips${A?'':' vehicle-chips'}">${A?[5,10,15,20].map(v=>`<button class="chip ${L2.v===v?'on':''}" data-v="${v}">${v} m/s</button>`).join(''):Object.entries(VEH2).map(([k,v])=>`<button class="chip ${L2.veh===k?'on':''}" data-veh="${k}">${v.n} ${n(v.m,0)} kg</button>`).join('')}</div><div class="fixed">${A?`${L2.v} m/s = ${n(L2.v*3.6,0)} km/h · ตัวแปรควบคุม: รถเก๋ง 1,000 kg`:'ตัวแปรควบคุม: อัตราเร็ว 10 m/s (36 km/h) · กำแพงแบบเดียวกัน'}</div></div>
 <div class="bsec act"><button class="btn big" id="sRun">ออกรถ</button><button class="btn alt" id="sRec">บันทึกผล</button></div>
 <div class="bsec out energy-out">
  <div class="rd energy-readout">
   <span>พลังงานจลน์ (Ek)</span>
   <div class="energy-formula"><div>= ½ × m × v²</div><div id="sC"></div></div>
   <b id="sE"></b>
  </div>
  <div class="rd"><span>ผลการชน</span><b id="sR" class="sm"></b></div>
 </div></div>
 <div class="under"><div class="prog" id="sProg"></div></div><p class="msg" id="sMsg"></p>`;}
function upd2(){if(!$('#sE'))return;const E=E2(),A=L2.part==='A';$('#sE').textContent=`= ${n(E,0)} J`;$('#sR').textContent=L2.hit?(A?TTA2[TA2(E)]:TTB2[TB2(E)]):'–';
 $('#sC').textContent=`= ½ × ${n(m2(),0)} × ${L2.v}²`;
 const R=S.exp2.rows[L2.part]||[];$('#sProg').innerHTML='<span class="pl">บันทึกแล้ว</span>'+NEED2[L2.part].map(v=>{const ok=R.some(r=>A?r.v===v:r.veh===v);return `<span class="${ok?'ok':''}">${A?v+' m/s':VEH2[v].n}${ok?' ✓':''}</span>`;}).join('');draw2();}
function bind2(part){const box=$('#simctl');const reset=()=>{L2.p=0;L2.hit=false;L2.fx=0;};
 if(L2.part!==part){L2.part=part;if(part==='A'){L2.veh='car';L2.v=5;}else{L2.v=10;L2.veh='car';}}reset();const re=()=>{box.innerHTML=ctl2();upd2();};re();
 box.onclick=e=>{const b=e.target.closest('button');if(!b||L2.busy||b.dataset.go)return;
  if(b.dataset.v){L2.v=+b.dataset.v;reset();re();return;}if(b.dataset.veh){L2.veh=b.dataset.veh;reset();re();return;}
  if(b.id==='sRun'){if(!S.exp2.locked)return;reset();L2.busy=true;b.disabled=true;$('#sMsg').textContent='';const dd=600+9000/L2.v;SFX.engine(dd/1000,L2.v);
   animate(dd,p=>{L2.p=p;draw2();},()=>{L2.hit=true;{const E=E2(),A=L2.part==='A',st=A?TA2(E):TB2(E);SFX.crash(st+1);if(A&&st>=2)SFX.crack(st);}animate(500,q=>{L2.fx=q;draw2();},()=>{L2.fx=0;L2.busy=false;b.disabled=false;b.textContent='ออกรถอีกครั้ง';upd2();$('#sMsg').textContent='สังเกตผลแล้วกด “บันทึกผล”';});});return;}
  if(b.id==='sRec'){if(!L2.hit){$('#sMsg').textContent='กด “ออกรถ” ก่อน แล้วจึงบันทึกผล';return;}
   const A=L2.part==='A',E=E2(),row={v:L2.v,veh:A?'car':L2.veh,m:m2(),E,s:A?TA2(E):TB2(E)},R=S.exp2.rows[L2.part]=S.exp2.rows[L2.part]||[],i=R.findIndex(r=>A?r.v===row.v:r.veh===row.veh);
   if(i>=0)R[i]=row;else R.push(row);R.sort((a,b)=>A?a.v-b.v:a.m-b.m);save();SFX.click();upd2();
   const left=NEED2[L2.part].filter(v=>!R.some(r=>A?r.v===v:r.veh===v));$('#sMsg').innerHTML=left.length?`บันทึกแล้ว เหลืออีก ${left.length} ค่า`:(A?'ครบตอนที่ 1 แล้ว <button class="btn gold" data-go="9">ไปตอนที่ 2 ›</button>':'ครบตอนที่ 2 แล้ว <button class="btn gold" data-go="10">ดูผลการทดลอง ›</button>');}};}

function scene2Sit(){const g=262;return bg('st2',640,330,g,{sun:[90,52]})+`<rect y="${g}" width="640" height="38" fill="#6b7280"/><path d="M0 ${g+19}H640" stroke="#fff" stroke-width="3" stroke-dasharray="22 16"/><rect y="${g+38}" width="640" height="30" fill="#7ccf5b"/>`
 +`<rect x="36" y="${g-150}" width="128" height="58" rx="8" fill="#fff" stroke="#d63c3c" stroke-width="4"/><text x="100" y="${g-126}" text-anchor="middle" style="font:800 16px Sarabun" fill="#d63c3c">เขตโรงเรียน</text><text x="100" y="${g-102}" text-anchor="middle" style="font:800 16px Sarabun" fill="${OL}">ขับช้า ๆ</text><rect x="96" y="${g-92}" width="8" height="92" fill="#8a8f9e"/>`
 +sedan(220,g)+`<path d="M210 ${g-40}h-46M206 ${g-26}h-36M212 ${g-54}h-30" stroke="${OL}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;}
function art2(){const g=140;return bg('a2x',300,170,g,{sun:[262,40]})+`<rect y="${g}" width="300" height="30" fill="#6b7280"/><path d="M0 ${g+15}H300" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>`+sclG(60,g,.62,sedan(60,g))+`<path d="M52 ${g-26}h-30M50 ${g-14}h-36" stroke="${OL}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`+sclG(230,g,.62,treeD(230,g,1))+`<text x="16" y="36" class="lb" fill="#d9541c">Ek = ½mv²</text>`;}
function mini2(part){const W=480,H=160,g=130;let o=`<rect width="${W}" height="${H}" fill="#e8f5ff"/><rect y="${g}" width="${W}" height="${H-g}" fill="#6b7280"/>`;
 if(part==='A'){[5,20].forEach((v,i)=>{const y=i?g:g-58;o+=`<rect y="${y}" width="${W}" height="3" fill="#9aa6bd"/>`+sclG(30,y,.45,sedan(30,y))+`<path d="M110 ${y-12}H${330}" stroke="#d63c3c" stroke-width="3"/><path d="M330 ${y-12}l-10 -6v12z" fill="#d63c3c"/><text x="120" y="${y-20}" style="font:700 13px Sarabun">${v} m/s</text>`+sclG(400,y,.32,treeD(400,y,i?3:0));});o+=`<text x="12" y="18" style="font:700 13px Sarabun" fill="#d9541c">รถเก๋ง 1,000 kg ทุกครั้ง</text>`;}
 else{[['car',0],['big',1]].forEach(([k,i])=>{const y=i?g:g-60;o+=`<rect y="${y}" width="${W}" height="3" fill="#9aa6bd"/>`+sclG(20,y,.42,VEH2[k].draw(20,y))+`<path d="M${i?130:100} ${y-12}H330" stroke="#d63c3c" stroke-width="3"/><path d="M330 ${y-12}l-10 -6v12z" fill="#d63c3c"/>`+sclG(360,y,.34,houseD(360,y,i?2:0));});o+=`<text x="12" y="18" style="font:700 13px Sarabun" fill="#d9541c">อัตราเร็ว 10 m/s ทุกคัน</text>`;}
 return `<svg class="mini" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`;}
const MAT2=[
 ['รถเก๋ง','มวล 1,000 kg',`<svg viewBox="0 0 160 96">${sclG(14,84,.78,sedan(14,84))}</svg>`],
 ['รถกระบะ','มวล 2,000 kg',`<svg viewBox="0 0 160 96">${sclG(10,84,.66,pickupR(10,84))}</svg>`],
 ['รถบรรทุก','มวล 5,000 kg',`<svg viewBox="0 0 160 96">${sclG(8,90,.58,bigTruck(8,90))}</svg>`],
 ['ต้นไม้ข้างทาง','เป้าการชนในตอนที่ 1',`<svg viewBox="0 0 160 96">${sclG(80,92,.5,treeD(80,92,-1))}</svg>`],
 ['กำแพงบ้าน','เป้าการชนในตอนที่ 2',`<svg viewBox="0 0 160 96">${sclG(40,94,.5,houseD(40,94,-1))}</svg>`],
 ['มาตรวัดความเร็ว','อ่านอัตราเร็ว m/s และ km/h',`<svg viewBox="0 0 160 96"><path d="M30 78a50 50 0 0 1 100 0" fill="#fff" stroke="${OL}" stroke-width="3"/>${[0,1,2,3,4].map(i=>{const a=Math.PI*(1-i/4);return `<line x1="${80+Math.cos(a)*40}" y1="${78-Math.sin(a)*40}" x2="${80+Math.cos(a)*48}" y2="${78-Math.sin(a)*48}" stroke="${OL}" stroke-width="2.5"/>`;}).join('')}<path d="M80 78L112 50" stroke="#d63c3c" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="78" r="6" fill="${OL}"/></svg>`]];
const EXP2={id:'exp2',no:2,t:'พลังงานจลน์ (Ek)',d:'ขับรถด้วยอัตราเร็วต่างกัน และรถมวลต่างกัน ชนต้นไม้และกำแพง ดูว่า Ek ขึ้นกับอะไร',c:'c2',hex:'#d9541c',art:art2,
 obj:['อธิบายได้ว่าพลังงานจลน์ของวัตถุขึ้นกับมวลและอัตราเร็ว','ทดลองโดยควบคุมตัวแปร บันทึกผลลงตาราง และคำนวณ Ek = ½mv² ได้','ตระหนักถึงความปลอดภัยบนท้องถนน และเห็นความสำคัญของการขับช้าในเขตโรงเรียน'],
 objNote:'นักเรียนจะตอบได้ว่า ทำไมรถที่วิ่งเร็วและรถคันใหญ่จึงชนแล้วเกิดความเสียหายมากกว่า',
 vocab:[{s:'E<sub>k</sub>',th:'พลังงานจลน์',ms:'tenaga kinetik',en:'kinetic energy'},{s:'v',th:'อัตราเร็ว',ms:'laju',en:'speed'},{s:'m',th:'มวล',ms:'jisim',en:'mass'},{s:'→',th:'การเคลื่อนที่',ms:'gerakan',en:'motion'},{s:'v²',th:'ยกกำลังสอง',ms:'kuasa dua',en:'squared'},{s:'💥',th:'การชน',ms:'perlanggaran',en:'collision'},{s:'J',th:'จูล',ms:'joule',en:'joule'},{s:'km/h',th:'กิโลเมตรต่อชั่วโมง',ms:'kilometer sejam',en:'kilometres per hour'}],
 skills:[['eye','ดูการเคลื่อนที่ของรถและความเสียหายจากการชน'],['ruler','อ่านอัตราเร็วจากมาตรวัด และมวลของรถ'],['num','คำนวณ Ek = ½ × m × v² และแปลง m/s เป็น km/h'],['vars','เปลี่ยนอัตราเร็วหรือมวลทีละอย่าง'],['flask','ขับรถตามขั้นตอนครบทุกค่า'],['chart','บันทึกผลลงตาราง เปรียบเทียบ Ek ของแต่ละครั้ง'],['bulb','สรุปว่า v มีผลต่อ Ek มากกว่า m เพราะยกกำลังสอง']],
 varQ:[{g:'ตอนที่ 1 อัตราเร็วต่างกัน',q:'ตัวแปรต้นคืออะไร',opts:['มวลของรถ','ชนิดของต้นไม้','อัตราเร็วของรถ'],ans:2,why:'ตอนที่ 1 เปลี่ยนอัตราเร็วเป็น 5, 10, 15, 20 m/s'},
  {g:'ตอนที่ 1 อัตราเร็วต่างกัน',q:'ตัวแปรตามคืออะไร',opts:['พลังงานจลน์ (ดูจากความเสียหายของต้นไม้)','อัตราเร็วของรถ','สีของรถ'],ans:0,why:'สิ่งที่เปลี่ยนตามอัตราเร็วคือ Ek ซึ่งเห็นจากความเสียหายของต้นไม้'},
  {g:'ตอนที่ 1 อัตราเร็วต่างกัน',q:'ตัวแปรควบคุมคืออะไร',opts:['อัตราเร็วของรถ','มวลของรถ (รถเก๋ง 1,000 kg) และต้นไม้ชนิดเดียวกัน','ความเสียหายของต้นไม้'],ans:1,why:'ใช้รถเก๋งคันเดิมและต้นไม้แบบเดียวกันทุกครั้ง'},
  {g:'ตอนที่ 2 มวลต่างกัน',q:'ตัวแปรต้นคืออะไร',opts:['มวลของรถ','อัตราเร็วของรถ','ความเสียหายของกำแพง'],ans:0,why:'ตอนที่ 2 เปลี่ยนรถเป็น 1,000, 2,000 และ 5,000 kg'},
  {g:'ตอนที่ 2 มวลต่างกัน',q:'ตัวแปรตามคืออะไร',opts:['อัตราเร็วของรถ','ชนิดของกำแพง','พลังงานจลน์ (ดูจากความเสียหายของกำแพง)'],ans:2,why:'ผลที่วัดคือ Ek และความเสียหายของกำแพง'},
  {g:'ตอนที่ 2 มวลต่างกัน',q:'ตัวแปรควบคุมคืออะไร',opts:['อัตราเร็ว 10 m/s และกำแพงแบบเดียวกัน','มวลของรถ','ความเสียหายของกำแพง'],ans:0,why:'รถทุกคันวิ่ง 10 m/s และชนกำแพงแบบเดียวกัน'}],
 varTable:[['ตัวแปร','ตอนที่ 1 อัตราเร็วต่างกัน','ตอนที่ 2 มวลต่างกัน'],['ตัวแปรต้น','อัตราเร็ว 5, 10, 15, 20 m/s','มวลรถ 1,000, 2,000, 5,000 kg'],['ตัวแปรตาม','Ek (ความเสียหายของต้นไม้)','Ek (ความเสียหายของกำแพง)'],['ตัวแปรควบคุม','รถเก๋ง 1,000 kg, ต้นไม้แบบเดียวกัน','อัตราเร็ว 10 m/s, กำแพงแบบเดียวกัน']],
 sit:{svg:()=>scene2Sit(),alt:'รถวิ่งเร็วผ่านป้ายเขตโรงเรียน',text:'หน้าโรงเรียนสวนพระยาวิทยามีป้าย <b>“เขตโรงเรียน ขับช้า ๆ”</b> แต่ยังมีรถบางคันขับเร็ว และมีรถบรรทุกคันใหญ่ผ่านไปมา อามีเราะห์สงสัยว่า ถ้าเกิดการชน รถที่วิ่งเร็วกับรถคันใหญ่ จะทำให้เกิดความเสียหายต่างกันอย่างไร',
  warm:{q:'นักเรียนคิดว่า ถ้าเกิดการชน รถแบบไหนจะทำให้เกิดความเสียหายมากที่สุด',opts:['รถเก๋งที่วิ่งช้า','รถบรรทุกที่วิ่งเร็ว','จักรยานที่วิ่งช้า'],ans:1,why:'รถบรรทุกมีมวลมาก และเมื่อวิ่งเร็วจะมี Ek มากที่สุด'}},
 mats:MAT2,matNote:'ถ้าครูอยากให้ทดลองจริงด้วย ใช้รถของเล่นหรือลูกบอลกลิ้งลงรางเอียงจากความสูงต่างกัน (ได้อัตราเร็วต่างกัน) ชนกล่องกระดาษ แล้ววัดระยะที่กล่องเลื่อนไป',
 proc:[{t:'ตอนที่ 1 อัตราเร็วต่างกัน มวลเท่ากัน',mini:()=>mini2('A'),steps:['เปิดหน้า 8.1 ระบบใช้รถเก๋ง 1,000 kg','เลือกอัตราเร็ว 5 m/s แล้วกด “ออกรถ”','สังเกตต้นไม้ อ่านค่า Ek แล้วกด “บันทึกผล”','ทำซ้ำที่อัตราเร็ว 10, 15 และ 20 m/s']},
  {t:'ตอนที่ 2 มวลต่างกัน อัตราเร็วเท่ากัน',mini:()=>mini2('B'),steps:['เปิดหน้า 8.2 ระบบตั้งอัตราเร็วไว้ที่ 10 m/s','เลือกรถเก๋ง 1,000 kg แล้วกด “ออกรถ”','สังเกตกำแพง อ่านค่า Ek แล้วกด “บันทึกผล”','ทำซ้ำกับรถกระบะ 2,000 kg และรถบรรทุก 5,000 kg แล้วไปดูตารางผลการทดลองในหน้า 9']}],
 pred:[{q:'รถเก๋งคันเดิมขับเร็วขึ้นจาก 10 m/s เป็น 20 m/s พลังงานจลน์จะเป็นอย่างไร',opts:['เพิ่มเป็น 2 เท่า','เท่าเดิม','เพิ่มเป็น 4 เท่า'],ans:2,
   ropts:['เพราะ Ek แปรผันตรงกับ v','เพราะ Ek แปรผันกับ v² เมื่อ v เพิ่ม 2 เท่า v² เพิ่ม 4 เท่า','เพราะมวลเท่าเดิม Ek จึงเท่าเดิม'],rans:1,why:'Ek = ½mv² อัตราเร็ว 2 เท่า ทำให้ v² เป็น 4 เท่า เช่น 10 m/s ได้ 50,000 J และ 20 m/s ได้ 200,000 J'},
  {q:'รถเก๋งกับรถบรรทุกวิ่งด้วยอัตราเร็ว 10 m/s เท่ากัน ชนกำแพง คันใดทำให้กำแพงเสียหายมากกว่า',opts:['รถบรรทุก','รถเก๋ง','เสียหายเท่ากัน'],ans:0,
   ropts:['เพราะอัตราเร็วเท่ากัน จึงมี Ek เท่ากัน','เพราะรถเล็กคล่องตัวกว่า จึงชนแรงกว่า','เพราะรถบรรทุกมีมวลมากกว่า จึงมี Ek มากกว่า'],rans:2,why:'อัตราเร็วเท่ากัน Ek แปรผันตรงกับมวล รถบรรทุก 5,000 kg มี Ek มากกว่ารถเก๋ง 5 เท่า'}],
 lab:()=>`<svg class="scene" id="sv2" viewBox="0 0 640 340" role="img" aria-label="ห้องทดลองจำลอง รถวิ่งชนต้นไม้หรือกำแพง"></svg>`,labNote:'ความเสียหายของต้นไม้และกำแพงเป็นแบบจำลองตามค่า Ek · ในชีวิตจริงต้องคาดเข็มขัดนิรภัยและสวมหมวกกันน็อกทุกครั้ง',bind:bind2,
 results:()=>{const A=S.exp2.rows.A||[],B=S.exp2.rows.B||[];
  return `<div class="grid2"><div><h3 class="rh">ตอนที่ 1 อัตราเร็วต่างกัน (m = 1,000 kg)</h3>${tbl(['v (m/s)','m (kg)','Ek (J)','ผลต่อต้นไม้'],A.map(r=>[r.v,n(r.m,0),n(r.E,0),TTA2[r.s]]))}</div>
  <div><h3 class="rh">ตอนที่ 2 มวลต่างกัน (v = 10 m/s)</h3>${tbl(['รถ','m (kg)','v (m/s)','Ek (J)','ผลต่อกำแพง'],B.map(r=>[VEH2[r.veh].n,n(r.m,0),r.v,n(r.E,0),TTB2[r.s]]))}</div></div>
  <div class="callout"><b>อ่านตาราง</b> ${A.length>=4&&B.length>=3?'ตอนที่ 1 อัตราเร็วเพิ่มจาก 5 เป็น 10 m/s (2 เท่า) Ek เพิ่มจาก 12,500 เป็น 50,000 J (4 เท่า) เพราะ Ek ขึ้นกับ v² · ตอนที่ 2 มวลเพิ่มจาก 1,000 เป็น 2,000 kg (2 เท่า) Ek เพิ่มจาก 50,000 เป็น 100,000 J (2 เท่า)':'ทดลองให้ครบ ตอนที่ 1 สี่ค่า และตอนที่ 2 สามคัน แล้วเปรียบเทียบว่าอัตราเร็ว 2 เท่า กับมวล 2 เท่า ทำให้ Ek เพิ่มขึ้นกี่เท่า'}</div>`;},
 done:()=>(S.exp2.rows.A||[]).length>=4&&(S.exp2.rows.B||[]).length>=3,
 copy:()=>['ตอนที่ 1 (รถเก๋ง 1,000 kg): '+((S.exp2.rows.A||[]).map(r=>`${r.v} m/s = ${n(r.E,0)} J ${TTA2[r.s]}`).join(', ')||'-'),'ตอนที่ 2 (v = 10 m/s): '+((S.exp2.rows.B||[]).map(r=>`${VEH2[r.veh].n} = ${n(r.E,0)} J ${TTB2[r.s]}`).join(', ')||'-')],
 quiz:[{q:'รถจักรยานยนต์และผู้ขี่มวลรวม 200 kg วิ่งด้วยอัตราเร็ว 10 m/s มีพลังงานจลน์เท่าใด',opts:['1,000 J','10,000 J','20,000 J'],ans:1,why:'Ek = ½ × 200 × 10² = 10,000 J'},
  {q:'ข้อใดมีพลังงานจลน์',opts:['ลมที่กำลังพัด','ก้อนหินที่วางบนภูเขา','ลังที่วางนิ่งบนพื้น'],ans:0,why:'พลังงานจลน์เป็นพลังงานของสิ่งที่กำลังเคลื่อนที่ ลมคืออากาศที่เคลื่อนที่'},
  {q:'รถคันหนึ่งลดอัตราเร็วจาก 20 m/s เหลือ 10 m/s พลังงานจลน์เป็นอย่างไร',opts:['ลดลงครึ่งหนึ่ง','ลดลงเหลือ 1 ใน 4','เท่าเดิม'],ans:1,why:'v ลดลงครึ่งหนึ่ง v² ลดลงเหลือ 1 ใน 4 Ek จึงเหลือ 1 ใน 4'},
  {q:'รถบรรทุก 5,000 kg กับรถเก๋ง 1,000 kg วิ่งด้วยอัตราเร็วเท่ากัน รถบรรทุกมี Ek เป็นกี่เท่าของรถเก๋ง',opts:['2 เท่า','25 เท่า','5 เท่า'],ans:2,why:'อัตราเร็วเท่ากัน Ek แปรผันตรงกับมวล มวล 5 เท่า Ek 5 เท่า'},
  {q:'ทำไมต้องขับช้าในเขตโรงเรียน',opts:['รถที่วิ่งช้ามี Ek น้อย ถ้าชนจะเกิดความเสียหายน้อยกว่ามาก','รถที่วิ่งช้ามีมวลน้อยลง','รถที่วิ่งช้ามีพลังงานศักย์มากขึ้น'],ans:0,why:'Ek แปรผันกับ v² ลดความเร็วลงครึ่งหนึ่ง Ek เหลือเพียง 1 ใน 4 จึงปลอดภัยกว่ามาก'}],
 flow:()=>`${flowBox('วัตถุกำลังเคลื่อนที่','เช่น รถที่กำลังวิ่ง ลมที่กำลังพัด ลูกบอลที่กำลังกลิ้ง')}${DOWN}${flowBox('มีพลังงานจลน์ (Ek)','พลังงานของวัตถุที่เคลื่อนที่','hl')}${DOWN}
  <div class="branch"><div class="fbx"><svg viewBox="0 0 96 96" aria-hidden="true">${sclG(4,50,.32,sedan(4,50))}<path d="M10 34h20" stroke="${OL}" stroke-width="2"/>${sclG(4,90,.32,sedan(4,90))}<path d="M4 72h-0M60 72h30M64 78h22" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/></svg><div><h3>เร็วขึ้น → Ek มากขึ้นมาก</h3><p>มวลเท่ากัน อัตราเร็ว 2 เท่า Ek 4 เท่า (ยกกำลังสอง)</p></div></div>
  <div class="fbx"><svg viewBox="0 0 96 96" aria-hidden="true">${sclG(6,44,.3,sedan(6,44))}${sclG(4,90,.36,bigTruck(4,90))}</svg><div><h3>มวลมากขึ้น → Ek มากขึ้น</h3><p>อัตราเร็วเท่ากัน มวล 2 เท่า Ek 2 เท่า</p></div></div></div>${DOWN}
  <div class="fbx hl"><div class="big">Ek = ½ × m × v²</div><p>Ek แปรผันตรงกับมวล และแปรผันตรงกับอัตราเร็วยกกำลังสอง (หน่วยจูล J)</p></div>${DOWN}${flowBox('นำไปใช้ในชีวิต','ขับช้าในเขตโรงเรียนและชุมชน รถใหญ่ต้องเว้นระยะห่างมากกว่า สวมหมวกกันน็อกและคาดเข็มขัดนิรภัย','gold')}`};
