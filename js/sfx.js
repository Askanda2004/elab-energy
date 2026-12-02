/* ---------- sound effects (Web Audio, no files) ---------- */
const SFX=(()=>{let ac=null,nb=null;const on=()=>S.sound!==false;
 const ctx=()=>{if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return null;}}if(ac.state==='suspended')ac.resume();return ac;};
 const noise=()=>{const c=ctx();if(!nb){nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}const s=c.createBufferSource();s.buffer=nb;return s;};
 const env=(g,t,a,peak,dec)=>{g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec);};
 const nz=(dur,{type='bandpass',f=1000,f2=null,q=1,peak=.4,a=.01,delay=0}={})=>{const c=ctx();if(!c)return;const t=c.currentTime+delay,s=noise(),fl=c.createBiquadFilter(),g=c.createGain();fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;env(g,t,a,peak,dur);s.connect(fl).connect(g).connect(c.destination);s.start(t);s.stop(t+a+dur+.05);};
 const tone=(dur,{type='sine',f=200,f2=null,peak=.3,a=.005,delay=0}={})=>{const c=ctx();if(!c)return;const t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);env(g,t,a,peak,dur);o.connect(g).connect(c.destination);o.start(t);o.stop(t+a+dur+.05);};
 return {
  whoosh(d=.6,up=false){if(!on())return;nz(d,{f:up?500:1800,f2:up?2200:400,q:.8,peak:.18,a:d*.4});},
  thud(k=1){if(!on())return;tone(.35,{f:120*k,f2:40,peak:.55});nz(.18,{type:'lowpass',f:600,peak:.25});},
  crack(lv=1){if(!on())return;nz(.12,{type:'highpass',f:2500,peak:.35});for(let i=0;i<lv*3;i++){tone(.08+Math.random()*.1,{type:'triangle',f:2500+Math.random()*3000,peak:.12,delay:.03+i*.045});nz(.06,{type:'highpass',f:4000,peak:.15,delay:.02+i*.05});}},
  engine(d=2,v=10){if(!on())return;const c=ctx();if(!c)return;const t=c.currentTime,o=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o2.type='square';const b=45+v*4;o.frequency.setValueAtTime(b*.7,t);o.frequency.linearRampToValueAtTime(b*1.3,t+d);o2.frequency.setValueAtTime(b*.35,t);o2.frequency.linearRampToValueAtTime(b*.65,t+d);f.type='lowpass';f.frequency.value=700;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.15);g.gain.setValueAtTime(.12,t+d-.05);g.gain.exponentialRampToValueAtTime(0.0001,t+d+.05);o.connect(f);o2.connect(f);f.connect(g).connect(c.destination);o.start(t);o2.start(t);o.stop(t+d+.1);o2.stop(t+d+.1);},
  crash(lv=1){if(!on())return;nz(.5+lv*.2,{type:'lowpass',f:2400,f2:300,peak:.5});tone(.4,{f:90,f2:35,peak:.5});tone(.25,{type:'square',f:420,f2:260,peak:.07,delay:.02});if(lv>=2)this.crack(2);},
  click(){if(!on())return;tone(.05,{type:'square',f:1200,peak:.06});},
  ok(){if(!on())return;tone(.12,{type:'sine',f:660,peak:.15});tone(.18,{type:'sine',f:990,peak:.15,delay:.1});},
  no(){if(!on())return;tone(.22,{type:'triangle',f:220,f2:160,peak:.15});}};})();
