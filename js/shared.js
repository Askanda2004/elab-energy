/* ---------- icons & shared builders ---------- */
const IC={
eye:'<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/></svg>',
ruler:'<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 7v4M10 7v3M14 7v4M18 7v3" stroke="currentColor" stroke-width="2"/></svg>',
num:'<svg viewBox="0 0 24 24"><text x="12" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="Kanit">123</text></svg>',
vars:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="6" r="2.5" fill="currentColor"/><circle cx="15" cy="12" r="2.5" fill="currentColor"/><circle cx="10" cy="18" r="2.5" fill="currentColor"/></svg>',
flask:'<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7.5 15h9" stroke="currentColor" stroke-width="2"/></svg>',
chart:'<svg viewBox="0 0 24 24"><path d="M3 3v18h18" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 17l5-5 3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
bulb:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c1 1 1 2 1 3h6c0-1 0-2 1-3A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'};
const SKD={eye:'การสังเกต',ruler:'การวัด',num:'การใช้จำนวน',vars:'การกำหนดและควบคุมตัวแปร',flask:'การทดลอง',chart:'การจัดกระทำและสื่อความหมายข้อมูล',bulb:'การตีความหมายข้อมูลและลงข้อสรุป',clock:'การใช้ความสัมพันธ์ระหว่างสเปซกับเวลา'};
const skillCards=L=>`<div class="skills2">${L.map(([i,d])=>`<div class="sk2"><svg viewBox="0 0 64 64" aria-hidden="true">${SA[i]}</svg><b>${SKD[i]}</b><span>${d}</span></div>`).join('')}</div>`;
const vocabCards=L=>`<div class="vocab2">${L.map(v=>`<div class="vc2"><div class="vpic">${vpic(v.th)}<span class="sym"><span>${v.s}</span></span></div><div class="vbody"><div class="vth"><span lang="th-TH">${esc(v.th)}</span><button class="say" data-say="${esc(v.th)}" data-lang="th-TH" aria-label="ฟังเสียงไทย: ${esc(v.th)}">${SPK}</button></div>${[['มลายู','ms-MY',v.ms],['English','en-US',v.en]].map(([l,lang,t])=>`<div class="vr"><span class="lg">${l}</span><span class="w" lang="${lang}">${esc(t)}</span><button class="say" data-say="${esc(t)}" data-lang="${lang}" aria-label="ฟังเสียง${l}: ${esc(t)}">${SPK}</button></div>`).join('')}</div></div>`).join('')}</div>`;
const objCards=([k,p,a])=>`<div class="kpa">${[['k','K','ความรู้','Knowledge',k],['p','P','ทักษะกระบวนการ','Process',p],['a','A','เจตคติ','Attitude',a]].map(([c,l,t,en,d])=>`<div class="kc ${c}"><div class="kh"><span class="kl">${l}</span><div><b>${t}</b><small>${en}</small></div><span class="ki">${KPAI[c]}</span></div><p>${d}</p></div>`).join('')}</div>`;
const sclCoco=(x,y,k)=>cocoR(x,y,16*k);
const sclG=(x,y,k,inner)=>`<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${inner}</g>`;
const ball=(x,y,r=15)=>soccer(x,y,r);
const burst=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" opacity="${Math.max(0,1.2-k*.5)}">${[[-14,6,14],[6,0,18],[22,8,12],[-2,-12,12],[14,-10,10]].map(([dx,dy,r])=>`<circle cx="${dx}" cy="${dy}" r="${r}" fill="#cfc6b8" opacity=".75"/>`).join('')}${[[-30,-8],[34,-14],[-24,-22],[30,10]].map(([dx,dy])=>`<rect x="${dx}" y="${dy}" width="4" height="4" fill="#8a7a66" transform="rotate(30 ${dx} ${dy})"/>`).join('')}</g>`;
const pole=(x,g,pxm,max,step=1)=>{let o=`<rect x="${x}" y="${g-max*pxm-8}" width="16" height="${max*pxm+8}" rx="4" fill="#ffd65a" stroke="${OL}" stroke-width="2.5"/>`;for(let v=0;v<=max;v+=step){const y=g-v*pxm;o+=`<line x1="${x}" y1="${y}" x2="${x+9}" y2="${y}" stroke="${OL}" stroke-width="2"/><text x="${x-8}" y="${y+6}" text-anchor="end" class="lt">${v}</text>`;}return o+`<text x="${x+8}" y="${g-max*pxm-16}" text-anchor="middle" class="lt">m</text>`;};

/* ---------- graphs ---------- */
const nice=v=>{const s=[10,20,25,50,60,80,100,150,200,250,300];return s.find(x=>x>=v)||Math.ceil(v/100)*100;};
function graphM(series,{xl,yl,xmax,xs,ymax,ydiv=5,legend=false}){const W=480,H=legend?330:300,l=60,r=22,t=20,b=legend?86:56,pw=W-l-r,ph=H-t-b;
 const all=series.flatMap(s=>s.pts.map(p=>p.y));ymax=ymax||nice(Math.max(10,...all)*1.1);
 const X=x=>l+x/xmax*pw,Y=y=>t+ph-y/ymax*ph;let o=`<rect width="${W}" height="${H}" fill="#fff"/>`;
 for(let i=0;i<=ydiv;i++){const v=ymax*i/ydiv,y=Y(v);o+=`<line x1="${l}" y1="${y}" x2="${W-r}" y2="${y}" stroke="#e3e8f2"/><text x="${l-8}" y="${y+5}" text-anchor="end" font-size="13" fill="#55607a">${n(v,1)}</text>`;}
 xs.forEach(v=>{o+=`<line x1="${X(v)}" y1="${t+ph}" x2="${X(v)}" y2="${t+ph+5}" stroke="#55607a"/><text x="${X(v)}" y="${t+ph+20}" text-anchor="middle" font-size="13" fill="#55607a">${v}</text>`;});
 o+=`<path d="M${l} ${t}V${t+ph}H${W-r}" fill="none" stroke="#1d2540" stroke-width="2"/><text x="${l+pw/2}" y="${t+ph+42}" text-anchor="middle" font-size="14" font-weight="700" fill="#1d2540">${xl}</text><text transform="translate(16 ${t+ph/2}) rotate(-90)" text-anchor="middle" font-size="14" font-weight="700" fill="#1d2540">${yl}</text>`;
 series.forEach(s=>{if(s.curve)o+=`<path d="M${s.curve.map(p=>X(p.x).toFixed(1)+' '+Y(p.y).toFixed(1)).join('L')}" fill="none" stroke="${s.c}" stroke-width="1.5" stroke-dasharray="3 5" opacity=".7"/>`;
  const P=s.origin?[{x:0,y:0},...s.pts]:s.pts;if(P.length>1)o+=`<path d="M${P.map(p=>X(p.x).toFixed(1)+' '+Y(p.y).toFixed(1)).join('L')}" fill="none" stroke="${s.c}" stroke-width="3" ${s.dash?`stroke-dasharray="${s.dash}"`:''} stroke-linejoin="round" stroke-linecap="round"/>`;
  s.pts.forEach(p=>{o+=`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${s.r||6}" fill="${s.c}" stroke="#fff" stroke-width="2"/>`+(s.lab?`<text x="${X(p.x)}" y="${Y(p.y)-12}" text-anchor="middle" font-size="13" font-weight="700" fill="${s.c}">${s.lab(p)}</text>`:'');});});
 if(!all.length)o+=`<text x="${l+pw/2}" y="${t+ph/2}" text-anchor="middle" font-size="15" fill="#55607a">ยังไม่มีข้อมูล ไปทดลองในหน้า 8</text>`;
 if(legend){let lx=l;series.forEach(s=>{o+=`<line x1="${lx}" y1="${H-14}" x2="${lx+30}" y2="${H-14}" stroke="${s.c}" stroke-width="3" ${s.dash?`stroke-dasharray="${s.dash}"`:''}/><text x="${lx+36}" y="${H-9}" font-size="13" font-weight="700" fill="#1d2540">${s.name}</text>`;lx+=130;});}
 return `<svg class="graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="กราฟ ${yl} กับ ${xl}">${o}</svg>`;}
const tbl=(head,rows,empty='ยังไม่มีข้อมูล')=>`<div class="tscroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.length?rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${head.length}" class="empty">${empty}</td></tr>`}</table></div>`;
const flowBox=(h,p,cls='')=>`<div class="fbx ${cls}"><h3>${h}</h3>${p?`<p>${p}</p>`:''}</div>`;
const DOWN='<div class="down"></div>';
