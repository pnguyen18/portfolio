/* Deadline Dash: a 2.5D three-lane runner about creative work life.
   Loaded only when a visitor opens the game, so it costs nothing on page load. */
(()=>{
if(window.LDash)return;
const css=`.dd{position:fixed;inset:0;z-index:9999;background:#8fd3ff;display:none;font-family:Inter,system-ui,sans-serif;color:#1d1630;touch-action:none;user-select:none;-webkit-user-select:none}
.dd.on{display:block}.dd canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.dd-x{position:absolute;top:14px;right:14px;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#1d1630;font:700 20px/1 Inter,sans-serif;cursor:pointer;box-shadow:0 4px 0 #1d163033;z-index:3}
.dd-hud{position:absolute;top:14px;left:14px;display:flex;gap:8px;z-index:2;pointer-events:none;flex-wrap:wrap;max-width:calc(100% - 80px)}
.dd-hud span{background:#fff;border-radius:99px;padding:8px 14px;font:600 14px/1 Inter,sans-serif;box-shadow:0 4px 0 #1d163022}.dd-hud b{font-family:"Inter Tight",Inter,sans-serif;font-size:17px;margin-left:5px}
.dd-ping{position:absolute;top:66px;left:50%;transform:translate(-50%,-20px);opacity:0;background:#1d1630;color:#fff;border-radius:14px;padding:10px 16px;font:500 14px/1.35 Inter,sans-serif;max-width:min(420px,86vw);transition:.35s;pointer-events:none;z-index:2;text-align:left}
.dd-ping.on{opacity:1;transform:translate(-50%,0)}.dd-ping i{font-style:normal;color:#6ee7a8;font-weight:600;display:block;font-size:12px;margin-bottom:2px}
.dd-card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(460px,90vw);background:#fff;border-radius:26px;padding:28px 26px 24px;text-align:center;box-shadow:0 10px 0 #1d163022,0 30px 80px #1d163040;z-index:3}
.dd-card h2{font:700 clamp(30px,6vw,42px)/1 "Inter Tight",Inter,sans-serif;letter-spacing:-.04em;margin:0 0 10px}.dd-card h2 em{font-style:normal;color:#ff5d8f}
.dd-card p{margin:0 0 14px;font-size:15px;line-height:1.45;color:#4a4060}.dd-card .k{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:0 0 18px}
.dd-card .k span{font-size:12.5px;background:#f3eefc;border-radius:99px;padding:6px 10px;color:#3a3150}
.dd-card .r{display:flex;justify-content:center;gap:22px;margin:4px 0 16px}.dd-card .r b{display:block;font:700 28px/1 "Inter Tight",sans-serif}.dd-card .r small{font-size:12px;color:#7a7090}
.dd-card .t{display:inline-block;background:#ffd166;border-radius:99px;padding:6px 14px;font-weight:600;font-size:14px;margin-bottom:14px}
.dd-b{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.dd-b button{min-height:48px;padding:0 22px;border-radius:99px;border:2px solid #1d1630;background:#fff;color:#1d1630;font:600 15px/1 Inter,sans-serif;cursor:pointer}
.dd-b button.p{background:#ff5d8f;border-color:#ff5d8f;color:#fff;box-shadow:0 4px 0 #c93a6a}.dd-b button:active{transform:translateY(2px)}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const root=document.createElement('div');root.className='dd';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Deadline Dash, a small game');
root.innerHTML='<canvas></canvas><div class="dd-hud"><span>Leads<b id="dd-l">0</b></span><span>Distance<b id="dd-d">0m</b></span><span>Best<b id="dd-bs">0m</b></span></div><div class="dd-ping" id="dd-p"></div><button class="dd-x" type="button" aria-label="Close the game">✕</button><div class="dd-card" id="dd-c"></div>';
document.body.appendChild(root);
const cv=root.querySelector('canvas'),x=cv.getContext('2d'),card=root.querySelector('#dd-c'),ping=root.querySelector('#dd-p');
const lE=root.querySelector('#dd-l'),dE=root.querySelector('#dd-d'),bE=root.querySelector('#dd-bs');
let best=+(localStorage.getItem('dashBest')||0);bE.textContent=best+'m';

/* ---------- helpers ---------- */
const rr=(c,X,Y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(X,Y,w,h,r):c.rect(X,Y,w,h)};
const mk=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.lineJoin='round';g.lineCap='round';fn(g,w,h);return c};
const bubble=(g,cx,y,txt,bg,fg)=>{g.font='700 26px "Inter Tight",Inter,sans-serif';const w=g.measureText(txt).width+30;g.fillStyle=bg;rr(g,cx-w/2,y,w,46,18);g.fill();g.beginPath();g.moveTo(cx-10,y+44);g.lineTo(cx,y+60);g.lineTo(cx+10,y+44);g.fill();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,cx,y+24)};
const face=(g,cx,cy,r,skin,hair,mood)=>{g.fillStyle=skin;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.fillStyle=hair;g.beginPath();g.arc(cx,cy-4,r,Math.PI*1.05,Math.PI*1.95);g.fill();
 g.fillStyle='#1d1630';g.beginPath();g.arc(cx-r*.38,cy+2,4.5,0,7);g.arc(cx+r*.38,cy+2,4.5,0,7);g.fill();g.fillStyle='#ff9ab0';g.globalAlpha=.6;g.beginPath();g.arc(cx-r*.6,cy+12,6,0,7);g.arc(cx+r*.6,cy+12,6,0,7);g.fill();g.globalAlpha=1;
 g.strokeStyle='#1d1630';g.lineWidth=3.5;g.beginPath();if(mood==='o')g.arc(cx,cy+15,5,0,7);else g.arc(cx,cy+10,8,.2,Math.PI-.2);g.stroke()};

/* ---------- sprites (drawn once, 200px per world unit) ---------- */
const K=200,S={};
S.revis=mk(260,200,(g)=>{const c=['#fff','#f7f3ea','#fff','#eef6ff','#fff','#fff7e0'];for(let i=0;i<6;i++){g.save();g.translate(130,180-i*20);g.rotate((i%2?1:-1)*.05*(i%3));g.fillStyle=c[i];g.strokeStyle='#1d1630';g.lineWidth=4;rr(g,-105,-18,210,26,6);g.fill();g.stroke();g.restore()}
 g.save();g.translate(130,58);g.rotate(-.06);g.fillStyle='#ffd166';g.strokeStyle='#1d1630';g.lineWidth=4;rr(g,-112,-30,224,46,8);g.fill();g.stroke();g.fillStyle='#1d1630';g.font='700 22px "Inter Tight",Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('v27_FINAL_final2.psd',0,-7);g.restore()});
S.creep=mk(260,190,(g)=>{g.fillStyle='#a78bfa';g.strokeStyle='#1d1630';g.lineWidth=5;g.beginPath();g.moveTo(20,180);g.bezierCurveTo(10,90,80,60,130,62);g.bezierCurveTo(190,60,250,90,240,180);g.closePath();g.fill();g.stroke();
 for(const [ex,r] of [[95,20],[160,15]]){g.fillStyle='#fff';g.beginPath();g.arc(ex,115,r,0,7);g.fill();g.stroke();g.fillStyle='#1d1630';g.beginPath();g.arc(ex+5,119,r*.45,0,7);g.fill()}
 g.strokeStyle='#1d1630';g.beginPath();g.arc(128,150,14,.1,Math.PI-.1);g.stroke();bubble(g,130,0,'SCOPE CREEP','#1d1630','#c4b5fd')});
const banner=(txt,bg,fg)=>mk(320,470,(g)=>{g.fillStyle='#5b4d7a';g.strokeStyle='#1d1630';g.lineWidth=5;rr(g,22,30,16,440,6);g.fill();g.stroke();rr(g,282,30,16,440,6);g.fill();g.stroke();
 g.fillStyle=bg;rr(g,10,40,300,150,18);g.fill();g.stroke();g.fillStyle=fg;g.font='800 44px "Inter Tight",Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';const t=txt.split('|');t.forEach((s,i)=>g.fillText(s,160,115+(i-(t.length-1)/2)*48));
 g.fillStyle='#fff';for(const [a,b] of [[30,50],[290,180],[300,60]]){g.beginPath();g.arc(a,b,6,0,7);g.fill()}});
S.pop=banner('MAKE IT|POP! ✨','#ff5d8f','#fff');S.logo=banner('LOGO|BIGGER?','#ffd166','#1d1630');
const npc=(top,body,skin,hair,say,prop)=>mk(260,430,(g)=>{g.strokeStyle='#1d1630';g.lineWidth=5;
 g.fillStyle='#3a3150';rr(g,92,330,30,95,12);g.fill();g.stroke();rr(g,138,330,30,95,12);g.fill();g.stroke();
 g.fillStyle=body;rr(g,72,210,116,140,34);g.fill();g.stroke();if(top==='tie'){g.fillStyle='#ff5d8f';g.beginPath();g.moveTo(122,215);g.lineTo(138,215);g.lineTo(134,280);g.lineTo(130,292);g.lineTo(126,280);g.closePath();g.fill();g.stroke()}
 g.fillStyle=skin;g.beginPath();g.arc(130,165,52,0,7);g.fill();g.stroke();face(g,130,165,50,skin,hair,top==='tie'?'o':'s');
 if(top==='glasses'){g.lineWidth=4;g.beginPath();g.arc(110,167,15,0,7);g.moveTo(165,167);g.arc(150,167,15,0,7);g.moveTo(125,167);g.lineTo(135,167);g.stroke()}
 prop(g);bubble(g,130,10,say,'#fff','#1d1630')});
S.cowork=npc('glasses','#6ee7a8','#f2c6a0','#4a3426','Got a sec? 👀',g=>{g.fillStyle='#fff';g.strokeStyle='#1d1630';g.lineWidth=5;rr(g,186,250,40,48,8);g.fill();g.stroke();g.beginPath();g.arc(228,274,12,-1.4,1.4);g.stroke()});
S.client=npc('tie','#5cc8ff','#c98e6a','#2a1d18','Quick call? 📞',g=>{g.fillStyle='#1d1630';rr(g,190,200,28,52,6);g.fill();g.fillStyle='#ffd166';g.fillRect(195,207,18,30)});
S.meet=mk(300,420,(g)=>{g.strokeStyle='#1d1630';g.lineWidth=5;g.fillStyle='#8a7aa8';g.beginPath();g.moveTo(70,410);g.lineTo(120,250);g.moveTo(230,410);g.lineTo(180,250);g.stroke();
 g.fillStyle='#fff';rr(g,20,60,260,220,18);g.fill();g.stroke();g.fillStyle='#ff5d5d';rr(g,20,60,260,58,[18,18,0,0]);g.fill();g.stroke();g.fillStyle='#fff';g.font='800 30px "Inter Tight",Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('FRI 4:59 PM',150,90);
 g.fillStyle='#1d1630';g.font='700 27px "Inter Tight",Inter,sans-serif';g.fillText('Sync about',150,160);g.fillText('the sync',150,195);g.font='500 20px Inter,sans-serif';g.fillStyle='#7a7090';g.fillText('(could be an email)',150,240)});
S.lead=mk(150,120,(g)=>{g.strokeStyle='#1d1630';g.lineWidth=5;g.fillStyle='#fff';g.beginPath();g.moveTo(10,60);g.lineTo(140,12);g.lineTo(95,108);g.lineTo(70,74);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(140,12);g.lineTo(70,74);g.lineTo(62,104);g.stroke();
 g.fillStyle='#ff5d8f';g.beginPath();const hx=92,hy=52;g.moveTo(hx,hy+10);g.bezierCurveTo(hx-22,hy-4,hx-8,hy-20,hx,hy-8);g.bezierCurveTo(hx+8,hy-20,hx+22,hy-4,hx,hy+10);g.fill()});
S.coffee=mk(140,170,(g)=>{g.strokeStyle='#1d1630';g.lineWidth=5;g.strokeStyle='#ffffffcc';g.lineWidth=6;for(const a of [50,72,94]){g.beginPath();g.moveTo(a,40);g.bezierCurveTo(a-12,25,a+12,18,a,0);g.stroke()}
 g.strokeStyle='#1d1630';g.lineWidth=5;g.fillStyle='#fff';g.beginPath();g.moveTo(25,55);g.lineTo(115,55);g.lineTo(104,165);g.lineTo(36,165);g.closePath();g.fill();g.stroke();g.fillStyle='#6ee7a8';g.fillRect(31,90,78,40);g.strokeRect(31,90,78,40);
 g.fillStyle='#1d1630';g.font='800 22px "Inter Tight",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('x3',70,111);g.fillStyle='#8b5e3c';rr(g,18,45,104,16,8);g.fill();g.stroke()});
S.ok=mk(170,170,(g)=>{g.strokeStyle='#1d1630';g.lineWidth=6;g.fillStyle='#22c55e';g.beginPath();g.arc(85,85,76,0,7);g.fill();g.stroke();g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(85,85,62,0,7);g.stroke();
 g.fillStyle='#fff';g.font='900 26px "Inter Tight",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('CLIENT',85,62);g.fillText('APPROVED',85,92);g.font='800 18px Inter,sans-serif';g.fillText('first try?!',85,120)});
const T={ /* kind, collision class, world height used for drawing */
 revis:{c:'low',w:1.3},creep:{c:'low',w:1.3},pop:{c:'high',w:1.6},logo:{c:'high',w:1.6},cowork:{c:'wall',w:1.3},client:{c:'wall',w:1.3},meet:{c:'wall',w:1.5},
 lead:{c:'get',w:.62},coffee:{c:'get',w:.55},ok:{c:'get',w:.75}};
const WHY={revis:['Buried under revisions.','v28 is already in your inbox.'],creep:['Scope creep got you.','The logo is now also a website, an app and a mascot.'],pop:['It didn\'t pop.','Neither did you. Maybe try more saturation?'],
 logo:['The logo got bigger.','So big it ran you over.'],cowork:['"Got a sec?"','It was 45 minutes.'],client:['"Quick call?"','Two hours later, the brief changed again.'],meet:['Pulled into a meeting.','About the meeting about the meeting.']};
const PINGS=[['Client','Can we see 3 more options? Same deadline.'],['Client','Love it! Can the white be more white?'],['Account manager','They want it to go viral. Organically. By Friday.'],['Client','Make the logo bigger. No, bigger.'],['Coworker','Who renamed the folder to "final_FINAL"?'],
 ['Client','Can we use Comic Sans? My nephew likes it.'],['Boss','Great work! Small tweak: everything.'],['Client','Can you just quickly…'],['Analytics','Your Reel hit 10K views. Nobody knows why.'],['Client','We loved version 1. Can we go back?']];
const RANKS=[[0,'Unpaid "exposure" collector'],[8,'Junior pixel pusher'],[20,'Content machine'],[40,'Viral wizard'],[70,'Creative director'],[110,'Lucas-level legend']];

/* ---------- world ---------- */
const LW=1.45,PZ=4.2,CY=2.25,FAR=75,PAL=[['#ffb4c8','#f08aa6'],['#ffe08a','#f0c25a'],['#9be8c3','#6cc99e'],['#c9b8ff','#a28ce8'],['#9fd8ff','#6fb8ea'],['#ffc99a','#f0a56a']];
const SIGNS=['PIXEL & CO','RENDER FARM','COFFEE ☕','AD AGENCY','STOCK PHOTOS','BRAND LAB','STUDIO 24/7','PRINT SHOP','KEYFRAME CAFE'];
const facade=(col,sign,h)=>mk(320,Math.round(h*80),(g,w,H)=>{g.fillStyle=col[0];g.fillRect(0,0,w,H);g.fillStyle='#ffffff';for(let r=0;r<Math.floor((H-120)/70);r++)for(let c=0;c<3;c++){g.globalAlpha=.75;rr(g,30+c*95,110+r*70,70,44,8);g.fill()}g.globalAlpha=1;
 g.fillStyle='#1d1630';rr(g,22,22,276,58,12);g.fill();g.fillStyle='#fff';g.font='800 30px "Inter Tight",Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(sign,160,52);g.strokeStyle='#1d163055';g.lineWidth=6;g.strokeRect(3,3,w-6,H-3)});
let W=0,H=0,DPR=1,f=1,hor=0,sky=null;
const size=()=>{DPR=Math.min(devicePixelRatio||1,1.75);W=innerWidth;H=innerHeight;cv.width=W*DPR|0;cv.height=H*DPR|0;x.setTransform(DPR,0,0,DPR,0,0);f=Math.min(H*.95,W*1.15);hor=H*.84-CY*f/PZ;
 sky=mk(Math.max(1,W*DPR|0),Math.max(1,(hor+2)*DPR|0),(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#6ec6ff');gr.addColorStop(1,'#fff1d6');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#fff3a6';g.beginPath();g.arc(w*.8,h*.3,Math.min(w,h)*.09,0,7);g.fill()})};
const sx=(wx,z)=>W/2+(wx-camX)*f/z,sy=(wy,z)=>hor+(CY-wy)*f/z;

let state='menu',dist=0,spd=0,leads=0,camX=0,raf=0,last=0,time=0,shake=0,shield=0,nextRow=0,pingT=6,why='',pops=[];
const P={lane:1,x:0,y:0,vy:0,slide:0,ph:0};
let objs=[],blds=[[],[]],clouds=[];
const reset=()=>{dist=0;spd=15;leads=0;camX=0;shake=0;shield=0;nextRow=26;objs=[];pops=[];P.lane=1;P.x=0;P.y=0;P.vy=0;P.slide=0;blds=[[],[]];pingT=5;lE.textContent=0;
 clouds=Array.from({length:6},(_,i)=>({x:Math.random(),y:.15+Math.random()*.5,s:.6+Math.random()*.8,v:.004+Math.random()*.006}))};
const fac=[];const getFac=i=>fac[i]||(fac[i]=facade(PAL[i%PAL.length],SIGNS[i%SIGNS.length],3.2+(i%3)*.9));
const fillB=()=>{for(const s of [0,1]){const L=blds[s];let end=L.length?L[L.length-1].z1:-2;while(end<dist+FAR+10){const len=3.5+Math.random()*3,i=(Math.random()*SIGNS.length)|0,img=getFac(i);L.push({z0:end+.4,z1:end+.4+len,h:img.height/80,img,col:PAL[i%PAL.length]});end+=len+.4}
 while(L.length&&L[0].z1<dist+.6)L.shift()}};
const lanesX=l=>(l-1)*LW;
const spawnRow=z=>{const kinds=['revis','creep','pop','logo','cowork','client','meet'],n=Math.random()<.35+Math.min(.35,dist/2500)?2:1,used=new Set();
 for(let i=0;i<n;i++){let l;do l=(Math.random()*3)|0;while(used.has(l));used.add(l);let k=kinds[(Math.random()*kinds.length)|0];objs.push({k,l,z,hit:0})}
 const free=[0,1,2].filter(l=>!used.has(l));const fl=free.length?free[(Math.random()*free.length)|0]:((Math.random()*3)|0);
 const r=Math.random();if(r<.05)objs.push({k:'ok',l:fl,z:z+3,y:.8});else if(r<.13)objs.push({k:'coffee',l:fl,z:z+3,y:.7});
 else for(let i=0;i<4;i++)objs.push({k:'lead',l:fl,z:z-2+i*1.4,y:.65})};

/* ---------- drawing ---------- */
const quad=(c,a,b,d,e)=>{x.fillStyle=c;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(d[0],d[1]);x.lineTo(e[0],e[1]);x.closePath();x.fill()};
const drawWorld=()=>{x.drawImage(sky,0,0,W,hor+2);
 for(const c of clouds){c.x=(c.x+c.v*.016)%1.2;const cx=(c.x-.1)*W,cy=c.y*hor,s=c.s*Math.min(W,900)*.06;x.fillStyle='#ffffffe6';x.beginPath();x.arc(cx,cy,s,0,7);x.arc(cx+s*1.1,cy+s*.2,s*.8,0,7);x.arc(cx-s*1.1,cy+s*.25,s*.7,0,7);x.fill()}
 x.fillStyle='#b5e39a';x.fillRect(0,hor,W,H-hor);
 const zn=.9,z0=Math.floor((zn+dist)/2);for(let k=Math.floor(FAR/2)+z0;k>=z0;k--){const za=Math.max(zn,k*2-dist),zb=k*2+2-dist;if(zb<=zn)continue;
  const road=k%2?'#6d6487':'#665d80',side=k%2?'#efe6ff':'#e3d9f7';
  quad(side,[sx(-3.3,za),sy(0,za)],[sx(3.3,za),sy(0,za)],[sx(3.3,zb),sy(0,zb)],[sx(-3.3,zb),sy(0,zb)]);
  quad(road,[sx(-2.2,za),sy(0,za)],[sx(2.2,za),sy(0,za)],[sx(2.2,zb),sy(0,zb)],[sx(-2.2,zb),sy(0,zb)]);
  if(k%2===0)for(const lx of [-LW/2,LW/2])quad('#ffffffd0',[sx(lx-.05,za),sy(0,za)],[sx(lx+.05,za),sy(0,za)],[sx(lx+.05,zb-.9),sy(0,zb-.9)],[sx(lx-.05,zb-.9),sy(0,zb-.9)])}};
const drawBld=b=>{const s=b._s,xi=s?3.4:-3.4,xo=s?7.6:-7.6,za=Math.max(.7,b.z0-dist),zb=b.z1-dist;if(zb<.7)return;
 quad(b.col[1],[sx(xi,za),sy(0,za)],[sx(xi,zb),sy(0,zb)],[sx(xi,zb),sy(b.h,zb)],[sx(xi,za),sy(b.h,za)]);
 x.fillStyle='#ffffffb0';const n=Math.floor((b.z1-b.z0)/1.4);for(let r=0;r<Math.floor(b.h/1.3)-1;r++)for(let i=0;i<n;i++){const wa=b.z0+.45+i*1.4-dist,wb=wa+.8;if(wa<.8)continue;const y0=.9+r*1.25,y1=y0+.7;
  quad('#ffffffa8',[sx(xi,wa),sy(y0,wa)],[sx(xi,wb),sy(y0,wb)],[sx(xi,wb),sy(y1,wb)],[sx(xi,wa),sy(y1,wa)])}
 quad('#ffffff55',[sx(xi,za),sy(b.h,za)],[sx(xi,zb),sy(b.h,zb)],[sx(xo,zb),sy(b.h,zb)],[sx(xo,za),sy(b.h,za)]);
 if(b.z0-dist>.7){const L=sx(Math.min(xi,xo),za),R=sx(Math.max(xi,xo),za),T=sy(b.h,za),B=sy(0,za);x.drawImage(b.img,L,T,R-L,B-T)}};
const drawObj=o=>{const z=o.z-dist;if(z<.8)return;const t=T[o.k],img=S[o.k],w=t.w*f/z,h=w*img.height/img.width,X=sx(lanesX(o.l),z);let Y=sy(o.y||0,z);
 if(o.y)Y+=Math.sin(time*5+o.z)*.08*f/z;
 if(t.c!=='get'){x.fillStyle='#1d163030';x.beginPath();x.ellipse(X,sy(0,z),w*.42,w*.08,0,0,7);x.fill()}
 if(o.hit){x.save();x.translate(X,Y);x.rotate(o.hit*6);x.globalAlpha=Math.max(0,1-o.hit*2);x.drawImage(img,-w/2,-h-o.hit*f*.5/z,w,h);x.restore();return}
 x.drawImage(img,X-w/2,Y-(t.c==='get'?h/2:h),w,h)};
const drawPlayer=()=>{const X=sx(P.x,PZ),G=sy(0,PZ),u=f/PZ/100,Y=G-P.y*f/PZ,sl=P.slide>0,air=P.y>.02,ph=P.ph,sw=air?0:Math.sin(ph);
 x.fillStyle='#1d163033';x.beginPath();x.ellipse(X,G,30*u*(1-P.y*.2),8*u,0,0,7);x.fill();
 if(shield>0){x.fillStyle=`rgba(110,231,168,${.25+.1*Math.sin(time*12)})`;x.beginPath();x.ellipse(X,Y-55*u,62*u,72*u,0,0,7);x.fill()}
 x.save();x.translate(X,Y);x.lineJoin='round';x.lineCap='round';x.strokeStyle='#1d1630';x.lineWidth=4*u;if(sl){x.scale(1.15,.55)}else x.rotate((P.x-lanesX(P.lane))*-.15);
 const leg=(dx,lift)=>{x.fillStyle='#3a3150';rr(x,dx-8*u,-52*u-lift,16*u,44*u,7*u);x.fill();x.stroke();x.fillStyle='#fff';rr(x,dx-11*u,-12*u-lift,22*u,14*u,6*u);x.fill();x.stroke()};
 if(air){leg(-11*u,14*u);leg(11*u,8*u)}else{leg(-11*u,Math.max(0,sw)*14*u);leg(11*u,Math.max(0,-sw)*14*u)}
 const arm=(dx,a)=>{x.save();x.translate(dx,-86*u);x.rotate(a);x.fillStyle='#ff7a59';rr(x,-8*u,0,16*u,38*u,8*u);x.fill();x.stroke();x.fillStyle='#f2c6a0';x.beginPath();x.arc(0,40*u,7*u,0,7);x.fill();x.stroke();x.restore()};
 arm(-27*u,air?-2.4:.25+sw*.35);arm(27*u,air?2.4:-.25+sw*.35);
 x.fillStyle='#ff7a59';rr(x,-26*u,-100*u,52*u,56*u,18*u);x.fill();x.stroke();
 x.fillStyle='#6ee7a8';rr(x,-19*u,-96*u,38*u,40*u,10*u);x.fill();x.stroke();x.strokeStyle='#1d1630';x.beginPath();x.moveTo(8*u,-96*u);x.lineTo(14*u,-128*u);x.moveTo(13*u,-96*u);x.lineTo(24*u,-124*u);x.stroke();
 x.fillStyle='#1d1630';rr(x,6*u,-136*u,26*u,14*u,4*u);x.fill();
 x.fillStyle='#3b2a20';x.beginPath();x.arc(0,-118*u,21*u,0,7);x.fill();x.stroke();x.fillStyle='#ffd166';x.beginPath();x.arc(0,-123*u,21*u,Math.PI,0);x.closePath();x.fill();x.stroke();
 x.fillStyle='#ff5d8f';x.beginPath();x.arc(0,-146*u,7*u,0,7);x.fill();x.stroke();x.fillStyle='#f2c6a0';x.beginPath();x.arc(-21*u,-114*u,5*u,0,7);x.arc(21*u,-114*u,5*u,0,7);x.fill();
 x.restore()};
const drawPops=dt=>{x.textAlign='center';x.textBaseline='middle';for(const p of pops){p.t+=dt;p.y-=40*dt;x.globalAlpha=Math.max(0,1-p.t/1.1);x.font='800 '+p.s+'px "Inter Tight",Inter,sans-serif';x.lineWidth=5;x.strokeStyle='#1d1630';x.strokeText(p.txt,p.x,p.y);x.fillStyle=p.c;x.fillText(p.txt,p.x,p.y)}x.globalAlpha=1;pops=pops.filter(p=>p.t<1.1)};
const pop=(txt,c,s)=>pops.push({txt,c,s:s||24,x:sx(P.x,PZ),y:sy(1.9,PZ),t:0});

/* ---------- game flow ---------- */
const cardMenu=()=>{card.style.display='';card.innerHTML=`<h2>Deadline <em>Dash</em></h2><p>It's 4:59 PM on a Friday. The client wants "one small change". Grab every lead, dodge the chaos and make it to the weekend.</p>
 <div class="k"><span>← → switch lane</span><span>↑ / Space jump revisions</span><span>↓ slide under "make it pop"</span><span>☕ = 4s of super focus</span></div>
 <div class="dd-b"><button class="p" type="button" data-a="go">Start running</button></div><p style="margin:12px 0 0;font-size:12.5px">On a phone: swipe left, right, up or down.</p>`};
const rank=()=>{let r=RANKS[0][1];for(const [n,t] of RANKS)if(leads>=n)r=t;return r};
const cardOver=()=>{const m=Math.round(dist),w=WHY[why]||['Ouch.',''];if(m>best){best=m;localStorage.setItem('dashBest',best);bE.textContent=best+'m'}
 card.style.display='';card.innerHTML=`<h2>${w[0]}</h2><p>${w[1]}</p><div class="r"><div><b>${leads}</b><small>leads</small></div><div><b>${m}m</b><small>distance</small></div><div><b>${best}m</b><small>best</small></div></div>
 <div class="t">Your title: ${rank()}</div><div class="dd-b"><button class="p" type="button" data-a="go">Run again</button><button type="button" data-a="hire">Hire the real Lucas</button></div>`;
 card.querySelector('.p').focus({preventScroll:true})};
const go=()=>{reset();fillB();state='run';card.style.display='none'};
const over=k=>{why=k;state='dead';shake=.45;setTimeout(()=>{if(state==='dead'){state='over';cardOver()}},650)};
const showPing=()=>{const p=PINGS[(Math.random()*PINGS.length)|0];ping.innerHTML=`<i>New message · ${p[0]}</i>${p[1]}`;ping.classList.add('on');setTimeout(()=>ping.classList.remove('on'),3000)};
const move=d=>{if(state!=='run')return;P.lane=Math.max(0,Math.min(2,P.lane+d))};
const jump=()=>{if(state!=='run')return;if(P.y<.02){P.vy=8.6;P.slide=0}};
const slide=()=>{if(state!=='run')return;P.slide=.62;if(P.y>.02)P.vy=-14};

const step=dt=>{time+=dt;if(state==='run'){spd=Math.min(34,spd+dt*.32);dist+=spd*dt;P.ph+=dt*spd*.75;
  P.x+=(lanesX(P.lane)-P.x)*Math.min(1,dt*14);P.vy-=26*dt;P.y=Math.max(0,P.y+P.vy*dt);if(P.y===0)P.vy=0;if(P.slide>0)P.slide-=dt;if(shield>0)shield-=dt;
  while(nextRow<dist+FAR-5){spawnRow(nextRow);nextRow+=9+spd*.28}
  for(const o of objs){const z=o.z-dist;if(o.hit){o.hit+=dt;continue}if(Math.abs(z-PZ)>.55||Math.abs(lanesX(o.l)-P.x)>.75)continue;const c=T[o.k].c;
   if(c==='get'){o.hit=.0001;o.gone=1;if(o.k==='lead'){leads++;lE.textContent=leads;pop('+1 lead','#ff9ab0',22)}else if(o.k==='coffee'){shield=4;pop('Super focus! ☕','#6ee7a8',26)}else{leads+=10;lE.textContent=leads;pop('APPROVED! +10','#86efac',30)}continue}
   const hit=c==='low'?P.y<.62:c==='high'?P.slide<=0:true;if(!hit)continue;if(shield>0){o.hit=.0001;pop('BONK','#ffd166',30);continue}over(o.k);break}
  objs=objs.filter(o=>o.z-dist>.6&&!(o.gone&&o.hit>.05)&&!(o.hit>.6));fillB();dE.textContent=Math.round(dist)+'m';
  pingT-=dt;if(pingT<=0){pingT=7+Math.random()*6;showPing()}}
 else if(state==='menu'){dist+=4*dt;P.ph+=dt*3;fillB()}
 camX+=(P.x*.55-camX)*Math.min(1,dt*6);if(shake>0)shake-=dt};
const draw=dt=>{x.save();if(shake>0)x.translate((Math.random()-.5)*16*shake,(Math.random()-.5)*16*shake);drawWorld();
 const L=[];for(const s of [0,1])for(const b of blds[s]){b._s=s;L.push(['b',b.z0,b])}for(const o of objs)L.push(['o',o.z,o]);L.push(['p',dist+PZ,null]);
 L.sort((a,b)=>b[1]-a[1]);for(const [t,,v] of L)t==='b'?drawBld(v):t==='o'?drawObj(v):drawPlayer();drawPops(dt);x.restore()};
const tick=t=>{raf=0;if(!root.classList.contains('on'))return;const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;if(!document.hidden){step(dt);draw(dt)}raf=requestAnimationFrame(tick)};

/* ---------- input ---------- */
root.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='go')go();else{close();setTimeout(()=>{const b=document.querySelector('[data-contact]');b&&b.click()},50)}});
root.querySelector('.dd-x').addEventListener('click',()=>close());
const keys=e=>{if(!root.classList.contains('on'))return;const k=e.key;
 if(k==='Escape'){close();return}if(state!=='run'){if((k===' '||k==='Enter')&&!e.target.closest('button')){e.preventDefault();go()}return}
 if(k==='ArrowLeft'||k==='a'||k==='A')move(-1);else if(k==='ArrowRight'||k==='d'||k==='D')move(1);else if(k==='ArrowUp'||k===' '||k==='w'||k==='W')jump();else if(k==='ArrowDown'||k==='s'||k==='S')slide();else return;e.preventDefault()};
addEventListener('keydown',keys);
let t0=null;cv.addEventListener('pointerdown',e=>{t0={x:e.clientX,y:e.clientY}});
cv.addEventListener('pointerup',e=>{if(!t0)return;const dx=e.clientX-t0.x,dy=e.clientY-t0.y;t0=null;if(Math.max(Math.abs(dx),Math.abs(dy))<24){if(state==='run')jump();return}
 if(Math.abs(dx)>Math.abs(dy))move(dx>0?1:-1);else dy<0?jump():slide()});
addEventListener('resize',()=>{if(root.classList.contains('on'))size()});
let prevFocus=null;
const open=()=>{prevFocus=document.activeElement;root.classList.add('on');document.documentElement.style.overflow='hidden';size();reset();fillB();state='menu';cardMenu();last=0;if(!raf)raf=requestAnimationFrame(tick);
 const b=card.querySelector('.p');b&&b.focus({preventScroll:true})};
const close=()=>{root.classList.remove('on');document.documentElement.style.overflow='';state='menu';prevFocus&&prevFocus.focus&&prevFocus.focus({preventScroll:true})};
window.LDash={open,close};
})();
