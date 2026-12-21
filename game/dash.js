/* Deadline Dash: a 3D endless office runner (three.js) about creative work life.
   Loaded only when a visitor opens the game, so it costs nothing on page load. */
(()=>{
if(window.LDash)return;
const THREE_URL='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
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
const css2=`.dd-turn{position:absolute;left:50%;top:34%;transform:translate(-50%,-50%) scale(.6);opacity:0;font:800 clamp(34px,7vw,64px)/1 "Inter Tight",Inter,sans-serif;color:#fff;-webkit-text-stroke:2px #1d1630;text-shadow:0 5px 0 #1d1630;transition:.25s;pointer-events:none;z-index:2;white-space:nowrap}
.dd-turn.on{opacity:1;transform:translate(-50%,-50%) scale(1)}.dd-x2{background:#5cc8ff!important;color:#fff}@media(max-width:560px){.dd-ping{top:112px}}.dd-load{position:absolute;inset:0;display:grid;place-items:center;font:600 16px Inter,sans-serif;color:#1d1630}`;
const st=document.createElement('style');st.textContent=css+css2;document.head.appendChild(st);
const root=document.createElement('div');root.className='dd';root.style.background='#bfe8ff';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Deadline Dash, a small 3D game');
root.innerHTML='<div class="dd-load">Loading the office…</div><div class="dd-hud"><span>Leads<b id="dd-l">0</b></span><span>Distance<b id="dd-d">0m</b></span><span>Best<b id="dd-bs">0m</b></span><span class="dd-x2" id="dd-m" hidden>x2 leads</span></div><div class="dd-ping" id="dd-p"></div><div class="dd-turn" id="dd-t"></div><button class="dd-x" type="button" aria-label="Close the game">✕</button><div class="dd-card" id="dd-c" style="display:none"></div>';
document.body.appendChild(root);
const $=s=>root.querySelector(s),card=$('#dd-c'),ping=$('#dd-p'),lE=$('#dd-l'),dE=$('#dd-d'),bE=$('#dd-bs'),mE=$('#dd-m'),tE=$('#dd-t'),ldE=$('.dd-load');
let best=+(localStorage.getItem('dashBest')||0);bE.textContent=best+'m';

const WHY={box:['Buried under revisions.','v28 is already in your inbox.'],drop:['Hit by a falling box.','It was labelled "FINAL assets".'],wet:['Slipped on cold brew.','Someone\'s "creative fuel" is all over the floor.'],
 pop:['It didn\'t pop.','Neither did you. Maybe try more saturation?'],logo:['The logo got bigger.','So big it knocked you over.'],ooo:['Out of office.','Your face met the auto-reply sign.'],
 cowork:['"Got a sec?"','It was 45 minutes.'],client:['"Quick call?"','Two hours later, the brief changed again.'],walker:['Bumped into a coworker on a call.','"Sorry, you\'re on mute."'],
 printer:['Printer jam.','You are now IT support.'],chair:['Rolling chair ambush.','Classic office drift.'],wall:['Walked into the glass wall.','Again. Everyone saw.']};
const PINGS=[['Client','Can we see 3 more options? Same deadline.'],['Client','Love it! Can the white be more white?'],['Account manager','They want it to go viral. Organically. By Friday.'],['Client','Make the logo bigger. No, bigger.'],['Coworker','Who renamed the folder to "final_FINAL"?'],
 ['Client','Can we use Comic Sans? My nephew likes it.'],['Boss','Great work! Small tweak: everything.'],['Client','Can you just quickly…'],['Analytics','Your Reel hit 10K views. Nobody knows why.'],['Client','We loved version 1. Can we go back?'],['HR','Mandatory fun at 5 PM. Attendance tracked.'],['Kevin','Did someone eat my labelled yogurt?']];
const RANKS=[[0,'Unpaid "exposure" collector'],[10,'Junior pixel pusher'],[25,'Content machine'],[50,'Viral wizard'],[90,'Creative director'],[140,'Lucas-level legend']];
const THEMES=[
 {n:'open',name:'OPEN OFFICE',fl:['#ffd66b','#ffc94a'],wall:'#fff4dd',trim:'#ff8a5c'},
 {n:'meet',name:'MEETING ROOM',fl:['#9fd3ff','#8cc6f7'],wall:'#efe6ff',trim:'#8b6cf0'},
 {n:'pantry',name:'PANTRY',fl:['#b6f0cf','#9fe6bf'],wall:'#fff0e6',trim:'#ff6f9f'},
 {n:'studio',name:'PHOTO STUDIO',fl:['#ffc2d6','#ffb0c9'],wall:'#f2fbff',trim:'#30c48d'},
 {n:'print',name:'PRINT ROOM',fl:['#d9ccff','#cbbbff'],wall:'#fffbe8',trim:'#3aa0ff'}];

let T,R,scene,cam,clock,ready=false,loading=null;
const loadThree=()=>loading||(loading=new Promise((ok,no)=>{if(window.THREE)return ok();const s=document.createElement('script');s.src=THREE_URL;s.onload=ok;s.onerror=()=>{loading=null;no()};document.head.appendChild(s)}));

/* ---------- shared assets ---------- */
let BG,SG,CG,matC={},texC={};
const M=c=>matC[c]||(matC[c]=new T.MeshLambertMaterial({color:c}));
const canv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.lineJoin='round';g.lineCap='round';fn(g,w,h);return c};
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h)};
const textTex=(key,w,h,fn)=>{if(texC[key])return texC[key];const t=new T.CanvasTexture(canv(w,h,fn));t.anisotropy=4;return texC[key]=t};
const bubbleTex=txt=>textTex('b:'+txt,512,150,(g)=>{g.font='800 54px "Inter Tight",Inter,sans-serif';const w=Math.min(500,g.measureText(txt).width+60);g.fillStyle='#fff';g.strokeStyle='#1d1630';g.lineWidth=8;rr(g,256-w/2,8,w,100,40);g.fill();g.stroke();
 g.beginPath();g.moveTo(236,104);g.lineTo(256,140);g.lineTo(276,104);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(238,96,36,12);g.fillStyle='#1d1630';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,60)});
const signTex=(txt,bg,fg,w,h,size)=>textTex('s:'+txt+bg+w,w,h,(g)=>{g.fillStyle=bg;rr(g,0,0,w,h,28);g.fill();g.strokeStyle='#1d1630';g.lineWidth=12;rr(g,6,6,w-12,h-12,24);g.stroke();g.fillStyle=fg;g.font='800 '+(size||70)+'px "Inter Tight",Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';
 const L=txt.split('|');L.forEach((s,i)=>g.fillText(s,w/2,h/2+(i-(L.length-1)/2)*(size||70)*1.1))});
const arrowTex=d=>textTex('ar'+d,256,128,(g)=>{g.fillStyle='rgba(255,79,123,.85)';g.translate(128,64);g.scale(d,1);g.beginPath();g.moveTo(110,0);g.lineTo(30,-56);g.lineTo(30,-24);g.lineTo(-110,-24);g.lineTo(-110,24);g.lineTo(30,24);g.lineTo(30,56);g.closePath();g.fill()});
const box=(p,w,h,d,c,x,y,z,mat)=>{const m=new T.Mesh(BG,mat||M(c));m.scale.set(w,h,d);m.position.set(x,y+h/2,z);p.add(m);return m};
const ball=(p,r,c,x,y,z,sx,sy,sz)=>{const m=new T.Mesh(SG,M(c));m.scale.set(r*(sx||1),r*(sy||1),r*(sz||1));m.position.set(x,y,z);p.add(m);return m};
const cyl=(p,r,h,c,x,y,z)=>{const m=new T.Mesh(CG,M(c));m.scale.set(r,Math.abs(h),r);m.position.set(x,y+h/2,z);p.add(m);return m};
const plane=(p,w,h,tex,x,y,z,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true}));m.position.set(x,y,z);m.rotation.y=ry||0;p.add(m);return m};
const sprite=(p,tex,w,h,x,y,z)=>{const s=new T.Sprite(new T.SpriteMaterial({map:tex,depthWrite:false}));s.scale.set(w,h,1);s.position.set(x,y,z);p.add(s);return s};
let shadowTex;const blob=(p,r,x,z)=>{const m=new T.Mesh(new T.PlaneGeometry(r*2,r*2),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.02,z);p.add(m);return m};

/* a cute person facing +z (toward the runner) */
const SHIRTS=['#ff8a5c','#5cc8ff','#8b6cf0','#30c48d','#ff6f9f','#ffc94a'],SKINS=['#f6d0b1','#e8b48f','#c98e6a','#8d5a3c'],HAIR=['#2a1d18','#4a3426','#7a4a2a','#1d1630','#c9773a'];
const pick=a=>a[(Math.random()*a.length)|0];
const person=(o)=>{const g=new T.Group(),sh=o.shirt||pick(SHIRTS),sk=o.skin||pick(SKINS),hr=o.hair||pick(HAIR),sit=o.sit;
 if(!sit){g.userData.legL=cyl(g,.13,.75,'#3a3150',-.17,0,0);g.userData.legR=cyl(g,.13,.75,'#3a3150',.17,0,0)}
 const body=cyl(g,.38,.8,sh,0,sit?.55:.7,0);body.scale.x=.4;body.scale.z=.32;
 ball(g,.4,sh,0,sit?1.35:1.5,0,1,.55,.85);
 const head=new T.Group();head.position.set(0,sit?1.85:2.0,0);g.add(head);g.userData.head=head;
 ball(head,.36,sk,0,0,0);ball(head,.37,hr,0,.08,-.05,1,.85,1);
 ball(head,.05,'#1d1630',-.13,0,.33);ball(head,.05,'#1d1630',.13,0,.33);ball(head,.06,'#ff9ab0',-.22,-.08,.29,1,.6,.5);ball(head,.06,'#ff9ab0',.22,-.08,.29,1,.6,.5);
 if(o.glasses){box(head,.5,.04,.02,'#1d1630',0,0,.36)}
 const armL=new T.Group(),armR=new T.Group();armL.position.set(-.42,sit?1.45:1.62,0);armR.position.set(.42,sit?1.45:1.62,0);g.add(armL,armR);
 cyl(armL,.09,-.6,sh,0,0,0);cyl(armR,.09,-.6,sh,0,0,0);ball(armL,.1,sk,0,-.62,0);ball(armR,.1,sk,0,-.62,0);g.userData.armL=armL;g.userData.armR=armR;
 if(o.mug){const m=cyl(armR,.11,.2,'#fff',0,-.75,.08);m.rotation.x=0}
 if(o.phone){armR.rotation.x=-2.3;box(armR,.12,.22,.04,'#1d1630',0,-.7,0)}
 if(o.tie)box(g,.08,.45,.02,'#ff4f7b',0,1.05,.32);
 return g};

/* ---------- player: a creative in a beanie with a camera backpack ---------- */
let P3;const buildPlayer=()=>{const g=new T.Group(),u=g.userData;
 const hip=new T.Group();hip.position.y=.75;g.add(hip);
 u.legL=new T.Group();u.legR=new T.Group();u.legL.position.set(-.2,.75,0);u.legR.position.set(.2,.75,0);g.add(u.legL,u.legR);
 for(const L of [u.legL,u.legR]){cyl(L,.14,-.65,'#3a3150',0,0,0);box(L,.26,.16,.38,'#ffffff',0,-.78,-.05)}
 const torso=new T.Group();torso.position.y=.75;g.add(torso);u.torso=torso;
 ball(torso,.52,'#ff8a5c',0,.42,0,1,1.05,.85);
 box(torso,.62,.62,.28,'#6ee7a8',0,.2,.42);box(torso,.36,.2,.06,'#30c48d',0,.42,.57);
 cyl(torso,.04,.7,'#1d1630',.22,.45,.5).rotation.z=-.25;box(torso,.34,.2,.22,'#1d1630',.32,1.02,.5);ball(torso,.07,'#5cc8ff',.32,1.12,.42);
 u.armL=new T.Group();u.armR=new T.Group();u.armL.position.set(-.5,.75,0);u.armR.position.set(.5,.75,0);torso.add(u.armL,u.armR);
 for(const A of [u.armL,u.armR]){cyl(A,.12,-.55,'#ff8a5c',0,0,0);ball(A,.12,'#f6d0b1',0,-.6,0)}
 const head=new T.Group();head.position.y=1.68;torso.add(head);u.head=head;
 ball(head,.48,'#f6d0b1',0,0,0);ball(head,.47,'#3b2a20',0,-.04,.08,1,.9,1);
 const bn=ball(head,.53,'#ffd166',0,.16,0,1,.85,1);ball(head,.16,'#ff4f7b',0,.6,0);cyl(head,.53,.1,'#ffb02e',0,.02,0);
 ball(head,.09,'#f6d0b1',-.48,-.02,0);ball(head,.09,'#f6d0b1',.48,-.02,0);
 u.sh=blob(g,.6,0,0);g.scale.setScalar(.9);return g};

/* ---------- world ---------- */
const CW=10,LANE=2,WH=4.2,D=[[0,-1],[1,0],[0,1],[-1,0]];
let segs=[],cur=0,S=0,lat=0,lane=0,py=0,vy=0,slideT=0,spd=0,dist=0,leads=0,state='menu',shield=0,mult=0,pingT=6,why='',time=0,turnQ=0,heading=0,rHead=0,shake=0,pops=[];
const rPos={x:0,y:0,z:0};let decoAnim=[],segCount=0,lastTheme=-1;
const floorTex=(th,len)=>{const c=canv(128,128,(g)=>{g.fillStyle=th.fl[0];g.fillRect(0,0,128,128);g.fillStyle=th.fl[1];g.fillRect(0,0,64,64);g.fillRect(64,64,64,64);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;g.strokeRect(0,0,128,128);g.strokeRect(0,0,64,64);g.strokeRect(64,64,64,64)});
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(CW/2,len/2);t.anisotropy=4;return t};
const POSTERS=[['HUSTLE|(gently)','#ff6f9f','#fff'],['DEADLINE IS A|STATE OF MIND','#1d1630','#ffd166'],['BRAND GUIDE|v12 (final)','#5cc8ff','#fff'],['THINK|OUTSIDE|THE GRID','#ffd166','#1d1630'],['CTR ↑|VIBES ↑','#30c48d','#fff'],['SHIP IT','#8b6cf0','#fff'],['NO MEETING|WEDNESDAY*|*cancelled','#ff8a5c','#fff']];
const QUIPS=['Ship it!','Who moved my stapler?','Exporting… 99%','Ctrl+S Ctrl+S','Is it Friday?','Rendering…','Nice shoes!','Per my last email…','Lunch?','Coffee run?'];
const addSeg=()=>{const prev=segs[segs.length-1];let sx=0,sz=0,d=0,th=heading;if(prev){const E=[prev.sx+D[prev.d][0]*prev.L,prev.sz+D[prev.d][1]*prev.L];sx=E[0];sz=E[1];d=(prev.d+(prev.turn>0?1:3))%4}
 let ti;do ti=(Math.random()*THEMES.length)|0;while(ti===lastTheme);lastTheme=ti;const theme=segCount===0?THEMES[0]:THEMES[ti];
 const L=segCount===0?70:44+Math.random()*30,turn=Math.random()<.5?1:-1,g=new T.Group();g.position.set(sx,0,sz);g.rotation.y=-d*Math.PI/2;scene.add(g);
 const s0=segCount===0?-14:CW/2,seg={sx,sz,d,L,turn,g,theme,objs:[],idx:segCount++,anim:[]};
 /* floor */ const fl=new T.Mesh(new T.PlaneGeometry(CW,L+CW/2-s0),new T.MeshLambertMaterial({map:floorTex(theme,L+CW/2-s0)}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,-(s0+L+CW/2)/2);g.add(fl);seg.fl=fl;
 /* walls: inner side stops at the corner, outer side and end wall close it */
 const wallM=M(theme.wall),inner=turn>0?1:-1;
 for(const side of [-1,1]){const e=side===inner?L-CW/2:L+CW/2,len=e-s0;box(g,.3,WH,len,null,side*(CW/2+.15),0,-(s0+e)/2,wallM);box(g,.34,.35,len,theme.trim,side*(CW/2+.15),WH,-(s0+e)/2)}
 box(g,CW+.6,WH,.3,null,0,0,-(L+CW/2+.15),wallM);box(g,CW+.6,.35,.34,theme.trim,0,WH,-(L+CW/2+.15));
 /* turn arrows: on the end wall and on the floor */
 const arrow=turn>0?'→':'←';plane(g,3.2,1.6,signTex(arrow+' TURN','#ff4f7b','#fff',512,256,110),0,2.2,-(L+CW/2-.02));
 for(const k of [10,6])plane(g,2.2,1.1,arrowTex(turn),0,.03,-(L-k)).rotation.set(-Math.PI/2,0,0);
 /* doorway with the room name */
 if(segCount>1){box(g,.4,WH,.4,theme.trim,-CW/2+.2,0,-s0-.2);box(g,.4,WH,.4,theme.trim,CW/2-.2,0,-s0-.2);box(g,CW,.5,.4,theme.trim,0,WH-.5,-s0-.2);plane(g,3.6,.9,signTex(theme.name,theme.trim,'#fff',720,180,80),0,WH+.25,-s0-.39).rotation.y=0}
 else{plane(g,4.6,1.15,signTex('DEADLINE DASH HQ','#ff4f7b','#fff',920,230,90),0,WH+.4,-s0)}
 deco(seg,s0);spawnObs(seg);segs.push(seg)};
const wallDeco=(seg,side,s,kind)=>{const g=seg.g,th=seg.theme,x=side*(CW/2-.6);
 if(kind==='desk'){box(g,1.1,.75,1.6,'#fff',x,0,-s);const mon=box(g,.08,.6,.9,'#1d1630',x+side*.25,.75,-s);box(g,.06,.5,.8,pick(['#5cc8ff','#ffd166','#ff6f9f','#30c48d']),x+side*.2,.8,-s,null).material=new T.MeshBasicMaterial({color:pick(['#8fe3ff','#ffe28a','#ffb3cc','#9ff0cf'])});
  const p=person({sit:1,glasses:Math.random()<.3});p.position.set(x-side*.75,0,-s);p.rotation.y=side>0?Math.PI/2:-Math.PI/2;g.add(p);box(g,.6,.5,.6,'#3a3150',x-side*.75,0,-s);seg.anim.push({t:'type',p,ph:Math.random()*6});
  if(Math.random()<.35)seg.anim.push({t:'quip',s:sprite(g,bubbleTex(pick(QUIPS)),1.9,.56,x-side*.75,2.8,-s),ph:Math.random()*6})}
 else if(kind==='plant'){cyl(g,.35,.6,'#ff8a5c',x,0,-s);ball(g,.6,'#30c48d',x,1.1,-s,1,1.2,1);ball(g,.4,'#4fd69c',x-.1,1.6,-s-.2)}
 else if(kind==='poster'){const P=pick(POSTERS);plane(g,1.6,1.6,signTex(P[0],P[1],P[2],400,400,P[0].length>14?46:60),side*(CW/2-.01),1.9,-s,-side*Math.PI/2)}
 else if(kind==='window'){plane(g,2.4,1.5,textTex('win',256,160,(c)=>{const gr=c.createLinearGradient(0,0,0,160);gr.addColorStop(0,'#7fd0ff');gr.addColorStop(1,'#d9f3ff');c.fillStyle=gr;c.fillRect(0,0,256,160);c.fillStyle='#fff';c.beginPath();c.arc(70,60,26,0,7);c.arc(100,66,22,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=12;c.strokeRect(6,6,244,148);c.beginPath();c.moveTo(128,0);c.lineTo(128,160);c.stroke()}),side*(CW/2-.01),1.9,-s,-side*Math.PI/2)}
 else if(kind==='coffee'){box(g,1,.95,2.4,'#fff',x,0,-s);box(g,1.05,.08,2.45,th.trim,x,.95,-s);box(g,.5,.7,.5,'#3a3150',x,1.03,-s-.6);ball(g,.12,'#ff4f7b',x-side*.26,1.5,-s-.6);cyl(g,.1,.18,'#fff',x,1.03,-s+.3);cyl(g,.1,.18,'#ffd166',x,1.03,-s+.6)}
 else if(kind==='fridge'){box(g,1,2.3,1,'#e8f6ff',x,0,-s);box(g,.05,.6,.06,'#9aa',x-side*.52,1.3,-s+.3);plane(g,.9,.4,signTex('LABEL YOUR|FOOD, KEVIN','#fff','#1d1630',360,160,44),x-side*.52,1.85,-s,side>0?-Math.PI/2:Math.PI/2)}
 else if(kind==='softbox'){cyl(g,.04,1.8,'#3a3150',x,0,-s);const b=box(g,.9,.9,.3,'#fff',x,1.6,-s);b.rotation.y=side*.6;b.material=new T.MeshBasicMaterial({color:'#fffbe8'})}
 else if(kind==='tripod'){cyl(g,.04,1.3,'#1d1630',x,0,-s);box(g,.5,.35,.3,'#1d1630',x,1.3,-s);cyl(g,.12,.25,'#5cc8ff',x-side*.3,1.36,-s).rotation.z=Math.PI/2}
 else if(kind==='green'){plane(g,3,2.6,textTex('gs',64,64,(c)=>{c.fillStyle='#38d27a';c.fillRect(0,0,64,64)}),side*(CW/2-.02),1.4,-s,-side*Math.PI/2)}
 else if(kind==='printer'){box(g,1,.8,1.2,'#d9d9e6',x,0,-s);box(g,1.05,.4,1.25,'#fff',x,.8,-s);box(g,.6,.04,.8,'#fff',x,1.25,-s);seg.anim.push({t:'paper',m:box(g,.5,.02,.7,'#fff',x,1.3,-s),y:1.3,ph:Math.random()*6})}
 else if(kind==='table'){box(g,1.2,.8,4,'#fff',x,0,-s);for(const k of [-1.2,0,1.2]){box(g,.5,.5,.5,'#8b6cf0',x-side*.85,0,-s+k)}plane(g,3,1.6,signTex('Q4 SYNERGY ↗|(???)','#fff','#1d1630',600,320,64),side*(CW/2-.01),2,-s,-side*Math.PI/2)}};
const deco=(seg,s0)=>{const n=seg.theme.n,K={open:['desk','desk','poster','plant','window','desk'],meet:['table','plant','window','poster'],pantry:['coffee','fridge','plant','poster','window'],studio:['softbox','tripod','green','plant','poster'],print:['printer','printer','poster','plant','window']}[n];
 for(const side of [-1,1]){let s=s0+2.5;const end=seg.L-(side===(seg.turn>0?1:-1)?CW/2+1:-CW/2+1.5);while(s<end){const k=pick(K);wallDeco(seg,side,s,k);s+=k==='table'?5.5:k==='coffee'?3.6:k==='desk'?3.4:3}}};

/* obstacles and pickups */
const OB={box:'low',drop:'low',wet:'low',pop:'high',logo:'high',ooo:'high',cowork:'wall',client:'wall',printer:'wall',chair:'wall',walker:'move'};
const makeOb=(k,g)=>{const o=new T.Group();g.add(o);
 if(k==='box'||k==='drop'){box(o,1.2,.7,.9,'#e2b07a',0,0,0);box(o,1.22,.06,.92,'#c98e55',0,.68,0);plane(o,1.1,.3,signTex(k==='box'?'REVISIONS':'FINAL assets','#fff','#1d1630',440,120,58),0,.38,.46);
  if(k==='drop')o.userData.b=sprite(o,bubbleTex('Oops! 📦'),1.7,.5,0,1.5,0)}
 else if(k==='wet'){const c=new T.Mesh(new T.CircleGeometry(.85,20),new T.MeshBasicMaterial({color:'#8b5e3c',transparent:true,opacity:.75}));c.rotation.x=-Math.PI/2;c.position.y=.03;o.add(c);
  const a=box(o,.7,.9,.06,'#ffd166',0,0,-.1);a.rotation.x=-.2;plane(o,.6,.4,signTex('WET|FLOOR','#ffd166','#1d1630',240,160,52),0,.5,0)}
 else if(k==='pop'||k==='logo'||k==='ooo'){const t={pop:['MAKE IT POP! ✨','#ff4f7b','#fff'],logo:['LOGO BIGGER?','#ffd166','#1d1630'],ooo:['OUT OF OFFICE','#5cc8ff','#fff']}[k];
  plane(o,1.9,.95,signTex(t[0],t[1],t[2],600,300,t[0].length>12?60:72),0,1.85,0);cyl(o,.02,1.1,'#3a3150',-.8,2.3,0);cyl(o,.02,1.1,'#3a3150',.8,2.3,0)}
 else if(k==='cowork'){const p=person({mug:1,glasses:1});o.add(p);o.userData.p=p;sprite(o,bubbleTex('Got a sec? 👀'),2,.6,0,2.9,0)}
 else if(k==='client'){const p=person({tie:1,phone:1,shirt:'#3a5bd9'});o.add(p);o.userData.p=p;sprite(o,bubbleTex('Quick call? 📞'),2,.6,0,2.9,0)}
 else if(k==='walker'){const p=person({phone:1});o.add(p);o.userData.p=p;p.rotation.y=Math.PI/2;sprite(o,bubbleTex('Sorry, on a call!'),2.1,.6,0,2.9,0)}
 else if(k==='printer'){box(o,1.3,1.1,1,'#d9d9e6',0,0,0);box(o,1.35,.3,1.05,'#fff',0,1.1,0);plane(o,1.2,.4,signTex('PAPER JAM','#ff4f7b','#fff',480,160,70),0,.7,.51);o.userData.pp=[];for(let i=0;i<3;i++){const m=box(o,.4,.02,.55,'#fff',0,1.5,0);o.userData.pp.push(m)}}
 else if(k==='chair'){cyl(o,.06,.5,'#1d1630',0,0,0);box(o,.8,.15,.8,'#8b6cf0',0,.5,0);box(o,.8,.8,.12,'#8b6cf0',0,.65,-.35);sprite(o,bubbleTex('*squeak*'),1.4,.42,0,1.9,0)}
 blob(o,.75,0,0);return o};
const makeGet=(k,g)=>{const o=new T.Group();g.add(o);
 if(k==='lead'){const c=new T.Mesh(CG,M('#ffc93c'));c.scale.set(.42,.1,.42);c.rotation.x=Math.PI/2;o.add(c);plane(o,.5,.5,textTex('heart',128,128,(c)=>{c.fillStyle='#ff4f7b';c.beginPath();c.moveTo(64,104);c.bezierCurveTo(4,60,30,8,64,38);c.bezierCurveTo(98,8,124,60,64,104);c.fill()}),0,0,.06)}
 else if(k==='coffee'){cyl(o,.25,.6,'#fff',0,-.3,0);cyl(o,.27,.22,'#30c48d',0,-.12,0);cyl(o,.28,.08,'#8b5e3c',0,.3,0)}
 else if(k==='x2'){const s=ball(o,.42,'#5cc8ff',0,0,0);s.material=new T.MeshLambertMaterial({color:'#5cc8ff',transparent:true,opacity:.85});sprite(o,signTex('x2','#ffffff00','#fff',256,256,150),.7,.7,0,0,.1)}
 else{sprite(o,textTex('ok',256,256,(c)=>{c.fillStyle='#22c55e';c.beginPath();c.arc(128,128,120,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=10;c.beginPath();c.arc(128,128,100,0,7);c.stroke();c.fillStyle='#fff';c.font='900 40px "Inter Tight",sans-serif';c.textAlign='center';c.fillText('CLIENT',128,110);c.fillText('APPROVED',128,150);c.font='700 26px Inter';c.fillText('first try?!',128,188)}),1.3,1.3,0,0,0)}
 return o};
const spawnObs=seg=>{if(seg.idx===0&&state!=='run'&&false)return;let s=seg.idx===0?28:14;const end=seg.L-14,gap=()=>10+spd*.35+Math.random()*4;
 while(s<end){const kinds=Object.keys(OB),n=Math.random()<.3+Math.min(.35,dist/3000)?2:1,used=new Set();
  for(let i=0;i<n;i++){let l;do l=((Math.random()*3)|0)-1;while(used.has(l));used.add(l);let k=pick(kinds);if(k==='walker'){if(n>1)k='cowork';else{used.add(-1);used.add(0);used.add(1)}}
   const m=makeOb(k,seg.g);m.position.set(l*LANE,0,-s);if(k==='walker'){m.userData.ph=Math.random()*6}if(k==='drop'){m.position.y=4.2}seg.objs.push({k,c:OB[k],l,s,m,lat:l*LANE})}
  const free=[-1,0,1].filter(l=>!used.has(l)),fl=free.length?pick(free):0,r=Math.random();
  if(r<.04)seg.objs.push(getOb('ok',seg,fl,s+5,1.2));else if(r<.11)seg.objs.push(getOb('coffee',seg,fl,s+5,.9));else if(r<.17)seg.objs.push(getOb('x2',seg,fl,s+5,1));
  else for(let i=0;i<5;i++)if(s-4+i*1.8<end)seg.objs.push(getOb('lead',seg,fl,s-3+i*1.8,.9));
  s+=gap()}};
const getOb=(k,seg,l,s,y)=>{const m=makeGet(k,seg.g);m.position.set(l*LANE,y,-s);return{k,c:'get',l,s,m,lat:l*LANE,y}};
const disposeSeg=seg=>{scene.remove(seg.g);seg.fl.material.map.dispose();seg.fl.geometry.dispose();seg.g.traverse(o=>{if(o.geometry&&o.geometry!==BG&&o.geometry!==SG&&o.geometry!==CG)o.geometry.dispose();if(o.material&&!Object.values(matC).includes(o.material)){if(o.material.map&&!Object.values(texC).includes(o.material.map))o.material.map.dispose();o.material.dispose()}})};

/* ---------- setup ---------- */
const init=()=>{T=window.THREE;BG=new T.BoxGeometry(1,1,1);SG=new T.SphereGeometry(1,18,14);CG=new T.CylinderGeometry(1,1,1,18);
 shadowTex=new T.CanvasTexture(canv(64,64,(g)=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(29,22,48,.45)');r.addColorStop(1,'rgba(29,22,48,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}));
 R=new T.WebGLRenderer({antialias:devicePixelRatio<2,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));R.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';root.insertBefore(R.domElement,root.firstChild);
 scene=new T.Scene();scene.background=new T.Color('#bfe8ff');scene.fog=new T.Fog('#d8f0ff',38,85);
 scene.add(new T.HemisphereLight('#fff6e8','#ffc9a8',.82));const sun=new T.DirectionalLight('#ffffff',.45);sun.position.set(3,8,4);scene.add(sun);
 cam=new T.PerspectiveCamera(62,1,.1,120);clock=new T.Clock();P3=buildPlayer();scene.add(P3);ready=true;ldE.remove();size()};
const size=()=>{if(!ready)return;const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?72:60;cam.updateProjectionMatrix()};
const reset=()=>{for(const s of segs)disposeSeg(s);segs=[];segCount=0;lastTheme=-1;cur=0;S=0;lat=0;lane=0;py=0;vy=0;slideT=0;spd=13;dist=0;leads=0;shield=0;mult=0;pingT=6;turnQ=0;heading=0;rHead=0;shake=0;lE.textContent=0;dE.textContent='0m';mE.hidden=true;
 for(let i=0;i<4;i++)addSeg();rPos.x=0;rPos.z=0;tE.classList.remove('on')};

/* ---------- flow ---------- */
const rank=()=>{let r=RANKS[0][1];for(const [n,t] of RANKS)if(leads>=n)r=t;return r};
const cardMenu=()=>{card.style.display='';card.innerHTML=`<h2>Deadline <em>Dash</em></h2><p>It's 4:59 PM on a Friday and the office never ends. Grab every lead, dodge your coworkers and their "quick questions", and make it to the weekend.</p>
 <div class="k"><span>← → change lane, turn at corners</span><span>↑ / Space jump boxes</span><span>↓ slide under banners</span><span>☕ 4s super focus · 🔵 x2 leads</span></div>
 <div class="dd-b"><button class="p" type="button" data-a="go">Start running</button></div><p style="margin:12px 0 0;font-size:12.5px">On a phone: swipe left, right, up or down.</p>`;card.querySelector('.p').focus({preventScroll:true})};
const cardOver=()=>{const m=Math.round(dist),w=WHY[why]||['Ouch.',''];if(m>best){best=m;localStorage.setItem('dashBest',best);bE.textContent=best+'m'}
 card.style.display='';card.innerHTML=`<h2>${w[0]}</h2><p>${w[1]}</p><div class="r"><div><b>${leads}</b><small>leads</small></div><div><b>${m}m</b><small>distance</small></div><div><b>${best}m</b><small>best</small></div></div>
 <div class="t">Your title: ${rank()}</div><div class="dd-b"><button class="p" type="button" data-a="go">Run again</button><button type="button" data-a="hire">Hire the real Lucas</button></div>`;card.querySelector('.p').focus({preventScroll:true})};
const go=()=>{reset();state='run';card.style.display='none'};
const over=k=>{if(state!=='run')return;why=k;state='dead';shake=.4;tE.classList.remove('on');setTimeout(()=>{if(state==='dead'){state='over';cardOver()}},800)};
const showPing=()=>{const p=pick(PINGS);ping.innerHTML=`<i>New message · ${p[0]}</i>${p[1]}`;ping.classList.add('on');setTimeout(()=>ping.classList.remove('on'),3000)};
const popTxt=(t,c)=>{const e=document.createElement('div');e.textContent=t;e.style.cssText=`position:absolute;left:50%;top:52%;transform:translate(-50%,0);font:800 26px "Inter Tight",Inter,sans-serif;color:${c};-webkit-text-stroke:1.5px #1d1630;pointer-events:none;z-index:2;transition:1s ease-out;white-space:nowrap`;root.appendChild(e);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transform='translate(-50%,-90px)';e.style.opacity=0}));setTimeout(()=>e.remove(),1000)};
const inTurn=()=>{const s=segs[cur];return s&&S>s.L-16};
const side=d=>{if(state!=='run')return;const s=segs[cur];if(inTurn()&&d===s.turn&&!turnQ){turnQ=d;return}lane=Math.max(-1,Math.min(1,lane+d))};
const jump=()=>{if(state!=='run')return;if(py<.02){vy=9.2;slideT=0}};
const slide=()=>{if(state!=='run')return;slideT=.65;if(py>.02)vy=-16};

/* ---------- loop ---------- */
const v3=(s,seg,l)=>[seg.sx+D[seg.d][0]*s+D[(seg.d+1)%4][0]*l,seg.sz+D[seg.d][1]*s+D[(seg.d+1)%4][1]*l];
const step=dt=>{time+=dt;const seg=segs[cur];
 if(state==='run'){spd=Math.min(27,spd+dt*.3);S+=spd*dt;dist+=spd*dt;lat+=(lane*LANE-lat)*Math.min(1,dt*13);vy-=30*dt;py=Math.max(0,py+vy*dt);if(py===0)vy=0;if(slideT>0)slideT-=dt;if(shield>0)shield-=dt;if(mult>0){mult-=dt;if(mult<=0)mE.hidden=true}
  if(inTurn()&&!turnQ&&seg.idx<4){tE.textContent=seg.turn>0?'Turn right →':'← Turn left';tE.classList.add('on')}else tE.classList.remove('on');
  if(S>=seg.L&&turnQ){S-=seg.L;cur++;heading+=turnQ*Math.PI/2;turnQ=0;lane=Math.round(lat/LANE);
   while(segs.length<cur+4)addSeg();while(cur>1){disposeSeg(segs.shift());cur--}}
  else if(S>=seg.L+CW/2-1.1){over('wall');S=seg.L+CW/2-1.1}
  const sg=segs[cur];for(const o of sg.objs){if(o.dead)continue;const dz=Math.abs(o.s-S);if(dz>.7)continue;if(Math.abs(o.lat-lat)>(o.c==='get'?1.1:1))continue;
   if(o.c==='get'){o.dead=1;sg.g.remove(o.m);if(o.k==='lead'){leads+=mult>0?2:1;lE.textContent=leads;popTxt(mult>0?'+2 leads':'+1 lead','#ff9ab0')}else if(o.k==='coffee'){shield=4;popTxt('Super focus! ☕','#6ee7a8')}else if(o.k==='x2'){mult=8;mE.hidden=false;popTxt('x2 leads!','#5cc8ff')}else{leads+=10;lE.textContent=leads;popTxt('APPROVED! +10','#86efac')}continue}
   if(o.k==='drop'&&o.m.position.y>.8)continue;
   const hit=o.c==='low'?py<.72:o.c==='high'?slideT<=0:true;if(!hit)continue;if(shield>0){o.dead=1;o.fly=1;popTxt('BONK','#ffd166');continue}over(o.k);break}
  dE.textContent=Math.round(dist)+'m';pingT-=dt;if(pingT<=0){pingT=8+Math.random()*6;showPing()}}
 else if(state==='menu'){S=Math.min(S+3*dt,20)}
 /* animate objects of nearby segments */
 for(let i=cur;i<Math.min(segs.length,cur+2);i++){const sg=segs[i];for(const o of sg.objs){const m=o.m;if(o.fly){m.position.y+=dt*6;m.rotation.x+=dt*8;m.scale.multiplyScalar(1-dt*1.5);continue}if(o.dead)continue;
   if(o.c==='get'){m.rotation.y+=dt*3;m.position.y=o.y+Math.sin(time*4+o.s)*.12}
   else if(o.k==='walker'){o.lat=Math.sin(time*1.1+m.userData.ph)*2.4;m.position.x=o.lat;const p=m.userData.p,c=Math.cos(time*1.1+m.userData.ph);p.rotation.y=c>0?Math.PI/2:-Math.PI/2;p.userData.legL.rotation.x=Math.sin(time*9)*.6;p.userData.legR.rotation.x=-Math.sin(time*9)*.6}
   else if(o.k==='drop'){if((i>cur||o.s-S<26)&&i===cur&&o.s-S<26){m.position.y=Math.max(0,m.position.y-dt*9);}}
   else if(m.userData.p){m.userData.p.userData.head.rotation.z=Math.sin(time*2+o.s)*.12}
   else if(o.k==='printer'){m.userData.pp.forEach((p,j)=>{const t=(time*1.3+j/3)%1;p.position.set(Math.sin(j*2+time)*.4,1.5+t*1.6,0);p.rotation.set(t*5,j,t*3)})}}
  for(const a of sg.anim){if(a.t==='type'){a.p.userData.armL.rotation.x=-1.2+Math.sin(time*14+a.ph)*.15;a.p.userData.armR.rotation.x=-1.2+Math.cos(time*13+a.ph)*.15;a.p.userData.head.rotation.y=Math.sin(time*.7+a.ph)*.4}
   else if(a.t==='quip'){a.s.position.y=2.8+Math.sin(time*2+a.ph)*.08}else if(a.t==='paper'){a.m.position.x+=0}}}
 /* player transform and pose */
 const s2=segs[cur],p=v3(S,s2,lat),k=Math.min(1,dt*12);rPos.x+=(p[0]-rPos.x)*k;rPos.z+=(p[1]-rPos.z)*k;rHead+=(heading-rHead)*Math.min(1,dt*9);
 const u=P3.userData,run=state==='run'&&py<.02&&slideT<=0,ph=time*spd*.9;P3.position.set(rPos.x,py,rPos.z);P3.rotation.y=-rHead;
 const sl=slideT>0&&state==='run';P3.scale.set(.9,sl?.5:.9,.9);u.torso.rotation.x=sl?-.6:run?-.12:0;
 const sw=run?Math.sin(ph):state==='menu'?Math.sin(time*6)*.5:0;u.legL.rotation.x=py>.02?-.9:sw*.9;u.legR.rotation.x=py>.02?.3:-sw*.9;u.armL.rotation.x=py>.02?-2.6:-sw*.8;u.armR.rotation.x=py>.02?-2.6:sw*.8;u.armL.rotation.z=-.15;u.armR.rotation.z=.15;
 u.head.position.y=1.68+(run?Math.abs(Math.sin(ph))*.06:0);u.sh.position.y=.02-py/.9;u.sh.scale.setScalar(1-py*.2);
 if(state==='dead'){P3.rotation.x=Math.min(1.4,(P3.rotation.x||0)+dt*4)}else P3.rotation.x=0;
 const pt=innerWidth<innerHeight,back=pt?8.6:6.2,fx=Math.sin(rHead),fz=-Math.cos(rHead),ch=(sl?3.8:4.3)+(pt?1.6:0);
 cam.position.set(rPos.x-fx*back,ch+py*.35,rPos.z-fz*back);if(shake>0){shake-=dt;cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake}
 cam.lookAt(rPos.x+fx*8,.2,rPos.z+fz*8)};
let raf=0;const tick=()=>{raf=0;if(!root.classList.contains('on'))return;const dt=Math.min(.05,clock.getDelta());if(!document.hidden&&ready){step(dt);R.render(scene,cam)}raf=requestAnimationFrame(tick)};

/* ---------- input ---------- */
root.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='go')go();else{close();setTimeout(()=>{const b=document.querySelector('[data-contact]');b&&b.click()},50)}});
$('.dd-x').addEventListener('click',()=>close());
addEventListener('keydown',e=>{if(!root.classList.contains('on'))return;const k=e.key;if(k==='Escape'){close();return}
 if(state!=='run'){if((k===' '||k==='Enter')&&!e.target.closest('button')&&state!=='dead'){e.preventDefault();go()}return}
 if(k==='ArrowLeft'||k==='a'||k==='A')side(-1);else if(k==='ArrowRight'||k==='d'||k==='D')side(1);else if(k==='ArrowUp'||k===' '||k==='w'||k==='W')jump();else if(k==='ArrowDown'||k==='s'||k==='S')slide();else return;e.preventDefault()});
let t0=null;root.addEventListener('pointerdown',e=>{if(e.target.closest('button,.dd-card'))return;t0={x:e.clientX,y:e.clientY}});
root.addEventListener('pointerup',e=>{if(!t0)return;const dx=e.clientX-t0.x,dy=e.clientY-t0.y;t0=null;if(Math.max(Math.abs(dx),Math.abs(dy))<24){jump();return}if(Math.abs(dx)>Math.abs(dy))side(dx>0?1:-1);else dy<0?jump():slide()});
addEventListener('resize',()=>{if(root.classList.contains('on'))size()});
let prevFocus=null;
const open=()=>{prevFocus=document.activeElement;root.classList.add('on');document.documentElement.style.overflow='hidden';
 loadThree().then(()=>{if(!ready)init();size();reset();state='menu';cardMenu();clock.getDelta();if(!raf)raf=requestAnimationFrame(tick)}).catch(()=>{ldE.textContent='Could not load the game. Check your connection and try again.'})};
const close=()=>{root.classList.remove('on');document.documentElement.style.overflow='';state='menu';card.style.display='none';prevFocus&&prevFocus.focus&&prevFocus.focus({preventScroll:true})};
window.LDash={open,close,god:()=>{shield=1e9}};
})();
