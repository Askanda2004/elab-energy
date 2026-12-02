/* ---------- realistic drawing set (no faces on objects) ---------- */
let CLIPN=0;
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="gSun"><stop offset="0" stop-color="#fffbe0"/><stop offset=".6" stop-color="#ffe066"/><stop offset="1" stop-color="#ffc533"/></radialGradient>
<radialGradient id="gSunGlow"><stop offset=".45" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>
<radialGradient id="gCoco" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b5c25a"/><stop offset=".45" stop-color="#7d9234"/><stop offset="1" stop-color="#3d4f17"/></radialGradient>
<radialGradient id="gBall" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e6e9ef"/><stop offset="1" stop-color="#a9b0bd"/></radialGradient>
<linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0645a"/><stop offset=".55" stop-color="#c62f28"/><stop offset="1" stop-color="#7e1814"/></linearGradient>
<linearGradient id="gBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a9ff0"/><stop offset=".55" stop-color="#2d62c4"/><stop offset="1" stop-color="#173a7d"/></linearGradient>
<linearGradient id="gGreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cc27c"/><stop offset=".55" stop-color="#23864b"/><stop offset="1" stop-color="#145230"/></linearGradient>
<linearGradient id="gBox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d0db"/></linearGradient>
<linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c6dbee"/><stop offset=".5" stop-color="#5f7c99"/><stop offset="1" stop-color="#2a3a4c"/></linearGradient>
<radialGradient id="gTire"><stop offset=".55" stop-color="#3b3f47"/><stop offset="1" stop-color="#111317"/></radialGradient>
<radialGradient id="gRim" cx=".4" cy=".35"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#8c95a5"/></radialGradient>
<linearGradient id="gBark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3a1f"/><stop offset=".45" stop-color="#8b5d34"/><stop offset="1" stop-color="#4a2f18"/></linearGradient>
<radialGradient id="gLeaf" cx=".4" cy=".3"><stop offset="0" stop-color="#8bd16a"/><stop offset=".6" stop-color="#3f9440"/><stop offset="1" stop-color="#245e27"/></radialGradient>
<linearGradient id="gWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3dcb4"/><stop offset="1" stop-color="#d8b483"/></linearGradient>
<linearGradient id="gRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9653c"/><stop offset="1" stop-color="#86351a"/></linearGradient>
<linearGradient id="gTile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5df"/></linearGradient>
<linearGradient id="gBrick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9704a"/><stop offset="1" stop-color="#8f4126"/></linearGradient>
<linearGradient id="gRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d636e"/><stop offset="1" stop-color="#43474f"/></linearGradient>
</defs></svg>`;
const shadow=(cx,g,rx,ry=5,o=.28)=>`<ellipse cx="${cx}" cy="${g}" rx="${rx}" ry="${ry}" fill="#000" opacity="${o}"/>`;
const cocoR=(x,y,r)=>`<g>${`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.06}" fill="url(#gCoco)" stroke="#2c3a10" stroke-width="1.5"/>`}<path d="M${x-r*.45} ${y-r*.85}Q${x-r*.6} ${y} ${x-r*.4} ${y+r*.9}M${x+r*.42} ${y-r*.88}Q${x+r*.58} ${y} ${x+r*.38} ${y+r*.92}M${x} ${y-r*1.02}V${y+r*1.04}" fill="none" stroke="#33441a" stroke-width="1" opacity=".35"/><path d="M${x-r*.32} ${y-r*.98}l${r*.32} ${-r*.22}l${r*.32} ${r*.22}l${-r*.16} ${r*.14}h${-r*.32}z" fill="#7a5a2a" stroke="#3e2b10" stroke-width="1"/><ellipse cx="${x-r*.38}" cy="${y-r*.35}" rx="${r*.22}" ry="${r*.34}" fill="#fff" opacity=".22" transform="rotate(25 ${x-r*.38} ${y-r*.35})"/></g>`;
function soccer(x,y,r){const id='bc'+(CLIPN++),P=(cx,cy,s,rot)=>`<path d="M${[0,1,2,3,4].map(i=>{const a=rot+i*Math.PI*2/5-Math.PI/2;return (cx+Math.cos(a)*s).toFixed(1)+' '+(cy+Math.sin(a)*s).toFixed(1);}).join('L')}z" fill="#1f232b"/>`;
 let o=`<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gBall)"/><g clip-path="url(#${id})">${P(x,y,r*.34,0)}`;
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;o+=`<line x1="${x+Math.cos(a)*r*.34}" y1="${y+Math.sin(a)*r*.34}" x2="${x+Math.cos(a)*r*.78}" y2="${y+Math.sin(a)*r*.78}" stroke="#555b66" stroke-width="1"/>`+P(x+Math.cos(a)*r*1.02,y+Math.sin(a)*r*1.02,r*.32,Math.PI/5);}
 return o+`</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#2a2e36" stroke-width="1.4"/><ellipse cx="${x-r*.35}" cy="${y-r*.4}" rx="${r*.28}" ry="${r*.16}" fill="#fff" opacity=".55" transform="rotate(-30 ${x-r*.35} ${y-r*.4})"/>`;}
const wheelR=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#gTire)"/><circle cx="${cx}" cy="${cy}" r="${r*.56}" fill="url(#gRim)" stroke="#5d6573" stroke-width="1"/>${[0,1,2,3,4].map(i=>{const a=i*Math.PI*2/5;return `<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(a)*r*.5}" y2="${cy+Math.sin(a)*r*.5}" stroke="#7b8494" stroke-width="2"/>`;}).join('')}<circle cx="${cx}" cy="${cy}" r="${r*.14}" fill="#4b5260"/>`;
function sedanR(x,g,paint='gRed'){return `<g transform="translate(${x} ${g})">${shadow(88,-1,92,6)}
 <path d="M0 -20V-40Q2 -48 12 -50L42 -53L64 -77Q68 -81 76 -81H118Q126 -81 132 -75L151 -55L165 -51Q174 -49 174 -38V-20Q174 -15 168 -15H151A17 17 0 0 0 117 -15H57A17 17 0 0 0 23 -15H6Q0 -15 0 -20Z" fill="url(#${paint})" stroke="#2a1110" stroke-width="1.5"/>
 <path d="M65 -54L77 -74Q79 -77 83 -77H97V-54Z" fill="url(#gGlass)" stroke="#1d2430" stroke-width="1"/><path d="M101 -77H117Q122 -77 126 -73L145 -54H101Z" fill="url(#gGlass)" stroke="#1d2430" stroke-width="1"/>
 <path d="M8 -42H168" stroke="#fff" stroke-width="2" opacity=".35"/><path d="M99 -52V-20M61 -52Q59 -36 62 -20" stroke="#5a1512" stroke-width="1.2" fill="none" opacity=".7"/>
 <rect x="82" y="-46" width="11" height="3" rx="1.5" fill="#e8e8e8"/><rect x="122" y="-46" width="11" height="3" rx="1.5" fill="#e8e8e8"/>
 <path d="M140 -57h8v6h-8z" fill="#7e1814"/><path d="M166 -47q7 1 8 7h-9z" fill="#fff6c8" stroke="#9a8a50" stroke-width="1"/><path d="M0 -44h6v8H0z" fill="#ff4d3d"/>
 <rect x="-2" y="-26" width="10" height="7" rx="2" fill="#3a3f47"/><rect x="166" y="-26" width="10" height="7" rx="2" fill="#3a3f47"/>
 ${wheelR(40,-15,15)}${wheelR(134,-15,15)}</g>`;}
function pickupR(x,g){return `<g transform="translate(${x} ${g})">${shadow(102,-1,104,6)}
 <path d="M0 -22V-54H98V-86Q98 -92 106 -92H140Q148 -92 154 -86L173 -62L194 -58Q204 -56 204 -44V-22Q204 -16 198 -16H180A18 18 0 0 0 144 -16H66A18 18 0 0 0 30 -16H6Q0 -16 0 -22Z" fill="url(#gBlue)" stroke="#0f2552" stroke-width="1.5"/>
 <path d="M106 -86H140Q145 -86 149 -82L166 -62H106Z" fill="url(#gGlass)" stroke="#1d2430" stroke-width="1"/><path d="M4 -50H96" stroke="#fff" stroke-width="2" opacity=".35"/><path d="M98 -54V-24M136 -60V-24" stroke="#0f2552" stroke-width="1.2" opacity=".7"/>
 <rect x="112" y="-52" width="11" height="3" rx="1.5" fill="#e8e8e8"/><path d="M196 -52q7 1 8 7h-9z" fill="#fff6c8"/><path d="M0 -50h6v9H0z" fill="#ff4d3d"/><rect x="-2" y="-28" width="10" height="7" rx="2" fill="#3a3f47"/><rect x="196" y="-28" width="10" height="7" rx="2" fill="#3a3f47"/>
 ${wheelR(48,-16,16)}${wheelR(162,-16,16)}</g>`;}
function truckR(x,g){return `<g transform="translate(${x} ${g})">${shadow(130,-1,134,7)}
 <rect x="0" y="-122" width="182" height="90" rx="3" fill="url(#gBox)" stroke="#6b7484" stroke-width="1.5"/>${[1,2,3,4,5,6,7].map(i=>`<line x1="${i*22.75}" y1="-118" x2="${i*22.75}" y2="-36" stroke="#b6bfcc" stroke-width="1.5"/>`).join('')}
 <rect x="0" y="-34" width="262" height="10" fill="#3b4049"/>
 <path d="M186 -30V-92Q186 -98 192 -98H226Q236 -98 242 -88L256 -62Q262 -56 262 -46V-30Z" fill="url(#gGreen)" stroke="#0d3a20" stroke-width="1.5"/><path d="M196 -90H226Q231 -90 235 -84L246 -64H196Z" fill="url(#gGlass)" stroke="#1d2430" stroke-width="1"/>
 <path d="M254 -52q7 1 8 7h-9z" fill="#fff6c8"/><rect x="200" y="-56" width="11" height="3" rx="1.5" fill="#e8e8e8"/>
 ${wheelR(34,-16,16)}${wheelR(70,-16,16)}${wheelR(198,-16,16)}${wheelR(240,-16,16)}</g>`;}
function treeR(x,g,st,shake=0){const crown=`<circle cx="-30" cy="-112" r="32" fill="url(#gLeaf)"/><circle cx="30" cy="-116" r="34" fill="url(#gLeaf)"/><circle cx="0" cy="-150" r="38" fill="url(#gLeaf)"/><circle cx="-14" cy="-128" r="26" fill="url(#gLeaf)"/><circle cx="18" cy="-138" r="24" fill="url(#gLeaf)"/>`;
 const trunk=`<path d="M-6 -88L-26 -114M6 -92L24 -116" stroke="#5a3a1f" stroke-width="7" stroke-linecap="round"/><path d="M-12 0Q-9 -50 -8 -98H8Q9 -50 12 0Z" fill="url(#gBark)" stroke="#3a2412" stroke-width="1.5"/><path d="M-4 -10V-80M3 -20V-70" stroke="#3a2412" stroke-width="1" opacity=".45"/>`;
 if(st===3)return shadow(x+60,g,70,5)+`<g transform="translate(${x} ${g})"><path d="M-12 0L-10 -34L-3 -26L3 -40L9 -30L12 0z" fill="url(#gBark)" stroke="#3a2412" stroke-width="1.5"/><g transform="translate(22 -12) rotate(80)"><path d="M-9 0L-9 -62L9 -62L9 0z" fill="url(#gBark)" stroke="#3a2412" stroke-width="1.5"/><g transform="translate(0 46)">${crown}</g></g></g>`;
 const a=(st<1?0:st===1?-6:-18)+shake;
 return shadow(x,g,56,5)+`<g transform="translate(${x} ${g}) rotate(${-a})">${trunk}${crown}${st>=1?`<path d="M-8 -44l7 5l-5 6l8 4" fill="none" stroke="#2a1608" stroke-width="2"/>`:''}${st===1?`<path d="M28 -96l26 22" stroke="#5a3a1f" stroke-width="5" stroke-linecap="round"/>`:''}</g>${st>=0?[0,1,2,3,4].map(i=>`<ellipse cx="${x+26+i*16}" cy="${g-6-i*15}" rx="6" ry="3.5" fill="#4f9e3c" transform="rotate(${i*35} ${x+26+i*16} ${g-6-i*15})"/>`).join(''):''}`;}
function houseR(x,g,st){let o=shadow(x+72,g,84,5)+`<path d="M${x-12} ${g-122}L${x+71} ${g-186}L${x+154} ${g-122}z" fill="url(#gRoof)" stroke="#5a2410" stroke-width="1.5"/>`;
 for(let i=1;i<5;i++){const hw=83*(1-i*12.8/64);o+=`<path d="M${x+71-hw} ${g-122-i*12.8}H${x+71+hw}" stroke="#7a2e14" stroke-width="1" opacity=".6"/>`;}
 o+=`<rect x="${x}" y="${g-122}" width="142" height="122" fill="url(#gWall)" stroke="#8a6a44" stroke-width="1.5"/><rect x="${x}" y="${g-14}" width="142" height="14" fill="#a8916e"/>`;
 o+=`<rect x="${x+22}" y="${g-100}" width="40" height="34" fill="url(#gGlass)" stroke="#fff" stroke-width="4"/><path d="M${x+42} ${g-100}v34M${x+22} ${g-83}h40" stroke="#fff" stroke-width="2.5"/><rect x="${x+86}" y="${g-82}" width="36" height="68" fill="#7a4a28" stroke="#4a2a12" stroke-width="1.5"/><rect x="${x+92}" y="${g-76}" width="24" height="24" fill="none" stroke="#5a3418" stroke-width="1.5"/><circle cx="${x+114}" cy="${g-46}" r="2.5" fill="#e6c36a"/>`;
 if(st===0)o+=`<ellipse cx="${x+6}" cy="${g-48}" rx="8" ry="16" fill="#b08a5c" opacity=".8"/><path d="M${x} ${g-62}q10 14 0 28" fill="none" stroke="#6b4e2a" stroke-width="1.5"/>`;
 if(st===1)o+=`<path d="M${x} ${g-76}l18 10l-8 12l20 8l-6 14M${x+10} ${g-64}l16 -16l14 4M${x+4} ${g-40}l14 6l-4 12" fill="none" stroke="#3a2a1a" stroke-width="2"/>`;
 if(st===2)o+=`<path d="M${x-1} ${g-96}l24 6l-6 18l22 6l-4 24l-22 6l8 20l-23 4z" fill="#2a2018"/>${[0,1,2,3].map(i=>`<rect x="${x+2}" y="${g-88+i*14}" width="${12-i*2}" height="8" fill="url(#gBrick)"/>`).join('')}${[[-34,-6,-20],[-20,-14,10],[-48,-4,35],[-10,-4,-40]].map(([dx,dy,r])=>`<rect x="${x+dx}" y="${g+dy-8}" width="16" height="9" fill="url(#gBrick)" stroke="#5a2410" stroke-width="1" transform="rotate(${r} ${x+dx} ${g+dy})"/>`).join('')}`;
 return o;}
function tileR(x1,x2,y,st,cx){const w=x2-x1;let o=`<rect x="${x1+12}" y="${y+12}" width="30" height="22" fill="url(#gBrick)" stroke="#5a2410" stroke-width="1.2"/><rect x="${x2-42}" y="${y+12}" width="30" height="22" fill="url(#gBrick)" stroke="#5a2410" stroke-width="1.2"/><path d="M${x1+12} ${y+23}h30M${x2-42} ${y+23}h30" stroke="#e0c4a8" stroke-width="1"/>`+shadow((x1+x2)/2,y+35,w/2+6,3,.2);
 if(st<=1){o+=`<rect x="${x1}" y="${y}" width="${w}" height="12" rx="1.5" fill="url(#gTile)" stroke="#8d96a6" stroke-width="1.2"/><path d="M${x1+4} ${y+2.5}H${x2-4}" stroke="#fff" stroke-width="1.5"/>`;if(st===1)o+=`<path d="M${cx-4} ${y+1}l8 5l-6 4l9 3M${cx+6} ${y+1}l-3 6l8 4M${cx-14} ${y+3}l-10 5" fill="none" stroke="#3a3f4a" stroke-width="1.5"/>`;}
 else if(st===2)o+=`<path d="M${x1} ${y}H${cx-4}L${cx-12} ${y+22}L${x1} ${y+12}z" fill="url(#gTile)" stroke="#8d96a6" stroke-width="1.2"/><path d="M${cx+4} ${y}H${x2}V${y+12}L${cx+12} ${y+22}z" fill="url(#gTile)" stroke="#8d96a6" stroke-width="1.2"/>`;
 else [[-70,30,-25],[-40,34,18],[-8,36,-40],[22,34,30],[54,32,-15],[80,30,40],[-24,38,60]].forEach(([dx,dy,r])=>{o+=`<path d="M${cx+dx} ${y+dy}l14 -6l10 8l-12 8z" fill="url(#gTile)" stroke="#8d96a6" stroke-width="1" transform="rotate(${r} ${cx+dx} ${y+dy})"/>`;});
 return o;}
