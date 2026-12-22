/* Deadline Dash: a 2.5D painted endless office runner about creative work life.
   Loaded only when a visitor opens the game, so it costs nothing on page load. Art: game/art/*.webp */
(()=>{
if(window.LDash)return;
const BASE=(document.currentScript&&document.currentScript.src.replace(/dash\.js.*$/,''))||'game/';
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
const css2=`.dd-turn{position:absolute;left:50%;top:30%;transform:translate(-50%,-50%) scale(.6);opacity:0;font:800 clamp(34px,7vw,64px)/1 "Inter Tight",Inter,sans-serif;color:#fff;-webkit-text-stroke:2px #1d1630;text-shadow:0 5px 0 #1d1630;transition:.25s;pointer-events:none;z-index:2;white-space:nowrap}
.dd-turn.on{opacity:1;transform:translate(-50%,-50%) scale(1)}.dd-x2{background:#5cc8ff!important;color:#fff}.dd-load{position:absolute;inset:0;display:grid;place-items:center;font:600 16px Inter,sans-serif;color:#1d1630}
.dd-room{position:absolute;left:50%;top:18%;transform:translateX(-50%);background:#1d1630;color:#fff;border-radius:99px;padding:8px 18px;font:700 14px/1 Inter,sans-serif;letter-spacing:.08em;opacity:0;transition:.4s;pointer-events:none;z-index:2}.dd-room.on{opacity:1}
@media(max-width:560px){.dd-ping{top:112px}}
body .dd,body .dd *{cursor:default!important}body .dd button{cursor:pointer!important}body:has(.dd.on) .cur,body:has(.dd.on) .cur-d{opacity:0!important}`;
const st=document.createElement('style');st.textContent=css+css2;document.head.appendChild(st);
const root=document.createElement('div');root.className='dd';root.style.background='#f3e2cc';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Deadline Dash, a small game');
root.innerHTML='<canvas></canvas><div class="dd-load">Loading the office…</div><div class="dd-hud"><span>Leads<b id="dd-l">0</b></span><span>Distance<b id="dd-d">0m</b></span><span>Best<b id="dd-bs">0m</b></span><span class="dd-x2" id="dd-m" hidden>x2 leads</span></div><div class="dd-ping" id="dd-p"></div><div class="dd-room" id="dd-r"></div><div class="dd-turn" id="dd-t"></div><button class="dd-x" type="button" aria-label="Close the game">✕</button><div class="dd-card" id="dd-c" style="display:none"></div>';
document.body.appendChild(root);
const $=s=>root.querySelector(s),cv=$('canvas'),x=cv.getContext('2d'),card=$('#dd-c'),ping=$('#dd-p'),lE=$('#dd-l'),dE=$('#dd-d'),bE=$('#dd-bs'),mE=$('#dd-m'),tE=$('#dd-t'),rE=$('#dd-r'),ldE=$('.dd-load');
let best=+(localStorage.getItem('dashBest')||0);bE.textContent=best+'m';

const WHY={box:['Buried under revisions.','v28 is already in your inbox.'],finals:['Hit by the FINAL boxes.','They were not final.'],wet:['Slipped on cold brew.','Someone\'s "creative fuel" is all over the floor.'],
 pop:['It didn\'t pop.','Neither did you. Maybe try more saturation?'],logo:['The logo got bigger.','So big it knocked you over.'],ooo:['Out of office.','Your face met the auto-reply sign.'],
 cowork:['"Got a sec?"','It was 45 minutes.'],client:['"Quick call?"','Two hours later, the brief changed again.'],walker:['Bumped into a coworker on a call.','"Sorry, you\'re on mute."'],
 printer:['Printer jam.','You are now IT support.'],chair:['Rolling chair ambush.','Classic office drift.'],wall:['Walked into the wall.','Everyone saw. Someone filmed it for the team chat.']};
const PINGS=[['Client','Can we see 3 more options? Same deadline.'],['Client','Love it! Can the white be more white?'],['Account manager','They want it to go viral. Organically. By Friday.'],['Client','Make the logo bigger. No, bigger.'],['Coworker','Who renamed the folder to "final_FINAL"?'],
 ['Client','Can we use Comic Sans? My nephew likes it.'],['Boss','Great work! Small tweak: everything.'],['Client','Can you just quickly…'],['Analytics','Your Reel hit 10K views. Nobody knows why.'],['Client','We loved version 1. Can we go back?'],['HR','Mandatory fun at 5 PM. Attendance tracked.'],['Kevin','Did someone eat my labelled yogurt?']];
const RANKS=[[0,'Unpaid "exposure" collector'],[10,'Junior pixel pusher'],[25,'Content machine'],[50,'Viral wizard'],[90,'Creative director'],[140,'Lucas-level legend']];
const ROOMS=[{k:'office',name:'OPEN OFFICE',vp:[680,322],props:'desk',wall:['#f7d6b2','#e9b98e']},{k:'pantry',name:'PANTRY',vp:[690,305],props:'plant',wall:['#d9f2e3','#b6dfc6']},{k:'meet',name:'MEETING ROOMS',vp:[620,300],props:'plant',wall:['#dccbf5','#bfa8ea']},{k:'studio',name:'PHOTO STUDIO',vp:[675,320],props:'plant',wall:['#ffc2cf','#f39bb0']}];
const NAMES=['bg_office','bg_pantry','bg_meet','bg_studio','desk_a','desk_b','desk_c','desk_d','desk_e','plant','box','coin','cowork','wet','client','walker','printer','chair','finals','coffee','p_run0','p_run1','p_run2','p_slide','p_jump','p_fall','p_stars','p_win'];
const IMG={};let loaded=null;
const loadArt=()=>loaded||(loaded=Promise.all(NAMES.map(n=>new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>{IMG[n]=i;ok()};i.onerror=no;i.src=BASE+'art/'+n+'.webp'}))).catch(e=>{loaded=null;throw e}));
const pick=a=>a[(Math.random()*a.length)|0];

/* ---------- projection ---------- */
let W=0,H=0,DPR=1,bs=1,bx=0,by=0,F=900,VX=0,VY=0,portrait=false;
const PZ=2.05,LW=.6,PH=.62;
const size=()=>{DPR=Math.min(devicePixelRatio||1,1.75);W=innerWidth;H=innerHeight;cv.width=W*DPR|0;cv.height=H*DPR|0;x.setTransform(DPR,0,0,DPR,0,0);x.imageSmoothingQuality='high';portrait=W<H*1.1;layout()};
const layout=()=>{const vp=room.vp;bs=Math.max(W/1344,H/768);bx=W/2-vp[0]*bs;bx=Math.min(0,Math.max(W-1344*bs,bx));by=H-768*bs;VX=bx+vp[0]*bs;VY=by+vp[1]*bs;F=portrait?Math.min(903*bs,W*PZ*.55):903*bs};
const sx=(wx,z)=>VX+wx*F/z,sy=(wy,z)=>VY+(1-wy)*F/z*(portrait?(H-VY)/(F/PZ)/1.06:1);

/* ---------- state ---------- */
let room=ROOMS[0],nextRoom=ROOMS[1],roomLeft=0,turnDir=1,turnQ=0,state='menu',spd=0,dist=0,leads=0,shield=0,mult=0,pingT=6,why='',time=0,shake=0,lane=0,lat=0,py=0,vy=0,slideT=0,objs=[],props=[],nextRow=0,nextProp=0,phase=0,pan=null,deadT=0,roomsDone=0;
const ROOMLEN=110;
const OB={box:'low',finals:'low',wet:'low',pop:'high',logo:'high',ooo:'high',cowork:'wall',client:'wall',printer:'wall',chair:'wall',walker:'move'};
const OH={box:.42,finals:.5,wet:.42,cowork:.62,client:.66,printer:.5,chair:.5,walker:.6,coin:.22,coffee:.28};
const BUB={cowork:'Got a sec? 👀',client:'Quick call? 📞',printer:'PAPER JAM',walker:'Sorry, on a call!',finals:'Oops! 📦',chair:'*squeak*'};
const BAN={pop:['MAKE IT POP!','#e84a6a','#fff3e8'],logo:['LOGO BIGGER?','#ffc83d','#2a1d18'],ooo:['OUT OF OFFICE','#4fb4f0','#ffffff']};
const pickRoom=()=>{let r;do r=pick(ROOMS);while(r===room);return r};
const reset=()=>{room=ROOMS[0];nextRoom=pickRoom();roomLeft=ROOMLEN;turnDir=Math.random()<.5?1:-1;turnQ=0;spd=4.6;dist=0;leads=0;shield=0;mult=0;pingT=6;shake=0;lane=0;lat=0;py=0;vy=0;slideT=0;objs=[];props=[];nextRow=9;nextProp=1;phase=0;pan=null;roomsDone=0;
 lE.textContent=0;dE.textContent='0m';mE.hidden=true;tE.classList.remove('on');layout();fillProps()};
const fillProps=()=>{const lim=Math.min(dist+46,dist+roomLeft+PZ-1.2);while(nextProp<lim){const z=nextProp;if(room.props==='desk'){props.push({k:pick(['desk_a','desk_b','desk_c','desk_d','desk_e']),wx:-1.42,z,h:.82});props.push({k:pick(['desk_a','desk_b','desk_c','desk_d','desk_e']),wx:1.42,z:z+1.35,h:.82,flip:1});nextProp+=2.7}
 else{props.push({k:'plant',wx:-1.6,z,h:.6});props.push({k:'plant',wx:1.6,z:z+2.5,h:.6,flip:1});nextProp+=5}}};
const spawnRow=z=>{const kinds=Object.keys(OB),n=Math.random()<.3+Math.min(.35,dist/1500)?2:1,used=new Set();
 for(let i=0;i<n;i++){let l;do l=((Math.random()*3)|0)-1;while(used.has(l));used.add(l);let k=pick(kinds);if(k==='walker'){if(n>1)k='cowork';else{used.add(-1);used.add(0);used.add(1)}}
  const o={k,c:OB[k],l,lat:l*LW,z,y:0,ph:Math.random()*6};if(k==='finals')o.y=1.6;objs.push(o)}
 const free=[-1,0,1].filter(l=>!used.has(l)),fl=free.length?pick(free):0,r=Math.random();
 if(r<.08)objs.push({k:'coffee',c:'get',l:fl,lat:fl*LW,z:z+1.6,y:.18});else if(r<.14)objs.push({k:'x2',c:'get',l:fl,lat:fl*LW,z:z+1.6,y:.2});
 else for(let i=0;i<5;i++)objs.push({k:'coin',c:'get',l:fl,lat:fl*LW,z:z-1.2+i*.75,y:.2})};

/* ---------- drawing ---------- */
const quad=(c,a,b,d,e)=>{x.fillStyle=c;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(d[0],d[1]);x.lineTo(e[0],e[1]);x.closePath();x.fill()};
const laneQ=(cx,w,col,z1,z2)=>quad(col,[sx(cx-w/2,z1),sy(0,z1)],[sx(cx+w/2,z1),sy(0,z1)],[sx(cx+w/2,z2),sy(0,z2)],[sx(cx-w/2,z2),sy(0,z2)]);
const LC=[['rgba(60,200,140,.82)',-LW],['rgba(242,98,90,.85)',0],['rgba(160,120,236,.82)',LW]];
const drawBg=(r,off)=>{const vp=r.vp,s=Math.max(W/1344,H/768);let ox=W/2-vp[0]*s;ox=Math.min(0,Math.max(W-1344*s,ox));x.drawImage(IMG['bg_'+r.k],ox+(off||0),H-768*s,1344*s,768*s)};
const drawLanes=()=>{const zEnd=state==='run'||state==='dead'?Math.min(60,roomLeft+PZ-.15):60;
 for(const [c,cx] of LC){laneQ(cx,LW*.94,c,.9,zEnd);for(let z=.9-(phase%1.4);z<zEnd;z+=1.4){const a=Math.max(.9,z),b=Math.min(zEnd,z+.7);if(b>a)laneQ(cx,LW*.94,'rgba(255,255,255,.08)',a,b)}}
 for(const cx of [-1.5*LW,-.5*LW,.5*LW,1.5*LW])laneQ(cx,.03,'rgba(255,255,255,.9)',.9,zEnd)};
const bubble=(cx,cy,txt,sz)=>{x.font='700 '+sz+'px Inter,sans-serif';const w=x.measureText(txt).width+sz*1.2,h=sz*1.8;x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(cx-w/2,cy-h,w,h,h/2):x.rect(cx-w/2,cy-h,w,h);x.fill();
 x.beginPath();x.moveTo(cx-sz*.35,cy-2);x.lineTo(cx,cy+sz*.5);x.lineTo(cx+sz*.35,cy-2);x.fill();x.fillStyle='#2a1d18';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,cx,cy-h/2)};
const shadow=(X,Y,w)=>{x.fillStyle='rgba(70,45,25,.22)';x.beginPath();x.ellipse(X,Y,w*.42,w*.08,0,0,7);x.fill()};
const drawSprite=(k,wx,z,h,y,flip,rot)=>{const img=IMG[k],s=F/z,hh=h*s,ww=hh*img.width/img.height,X=sx(wx,z),G=sy(0,z),Y=sy(y||0,z);shadow(X,G,ww);
 x.save();x.translate(X,Y);if(flip)x.scale(-1,1);if(rot)x.rotate(rot);x.drawImage(img,-ww/2,-hh,ww,hh);x.restore();return [X,Y-hh,ww,s]};
const drawObj=o=>{const z=o.z-dist;if(z<.75)return;
 if(o.fly){x.globalAlpha=Math.max(0,1-o.fly*2)}
 if(o.c==='high'){const t=BAN[o.k],L=sx(o.lat-.36,z),R=sx(o.lat+.36,z),T=sy(.95,z),B=sy(.58,z);x.strokeStyle='#5a4a40';x.lineWidth=Math.max(1,F/z*.006);x.beginPath();x.moveTo(L+3,T);x.lineTo(L+3,sy(1.8,z));x.moveTo(R-3,T);x.lineTo(R-3,sy(1.8,z));x.stroke();
  const g=x.createLinearGradient(0,T,0,B);g.addColorStop(0,t[1]);g.addColorStop(1,t[1]+'cc');x.fillStyle=g;x.beginPath();x.moveTo(L,T);x.lineTo(R,T);x.lineTo(R,B);x.quadraticCurveTo((L+R)/2,B+(B-T)*.18,L,B);x.closePath();x.fill();
  x.fillStyle=t[2];let fs=Math.max(6,(B-T)*.42);x.font='800 '+fs+'px "Inter Tight",Inter,sans-serif';const tw=x.measureText(t[0]).width;if(tw>(R-L)*.9){fs*=(R-L)*.9/tw;x.font='800 '+fs+'px "Inter Tight",Inter,sans-serif'}x.textAlign='center';x.textBaseline='middle';x.fillText(t[0],(L+R)/2,(T+B)/2+1);x.globalAlpha=1;return}
 if(o.k==='x2'){const X=sx(o.lat,z),Y=sy(o.y+.12+Math.sin(time*5+o.z)*.03,z),r=F/z*.11;shadow(X,sy(0,z),r*2);const g=x.createRadialGradient(X-r*.3,Y-r*.3,r*.1,X,Y,r);g.addColorStop(0,'#bfeaff');g.addColorStop(1,'#3aa0ff');x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill();
  x.fillStyle='#fff';x.font='800 '+r*.9+'px "Inter Tight",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('x2',X,Y+1);return}
 const yy=o.c==='get'?o.y+Math.sin(time*5+o.z)*.03:o.y;const flip=o.k==='walker'&&Math.cos(time*1.1+o.ph)<0;
 const r=drawSprite(o.k,o.lat,z,OH[o.k]||.5,yy,flip,o.fly?o.fly*4:o.k==='chair'?Math.sin(time*3+o.ph)*.06:0);
 if(BUB[o.k]&&z<16&&!o.fly&&(o.k!=='finals'||o.y>.05))bubble(r[0],r[1]-4,BUB[o.k],Math.max(9,Math.min(22,r[3]*.045)));x.globalAlpha=1};
const drawPlayer=()=>{const z=PZ,X=sx(lat,z),G=sy(0,z),s=F/z;let k,h=PH;
 if(state==='dead'||state==='over'){k='p_fall';h=PH*.62}else if(slideT>0){k='p_slide';h=PH*.66}else if(py>.02)k='p_jump';else k=['p_run0','p_run1','p_run2','p_run1'][((time*spd*1.9)|0)%4];
 if(state==='menu')k=['p_run0','p_run1'][((time*3)|0)%2];
 const img=IMG[k],hh=h*s,ww=hh*img.width/img.height,Y=sy(py,z);shadow(X,G,ww*(1-py*.4));
 if(shield>0){x.fillStyle=`rgba(110,231,168,${.22+.1*Math.sin(time*12)})`;x.beginPath();x.ellipse(X,Y-hh*.5,ww*.75,hh*.62,0,0,7);x.fill()}
 const tilt=(lane*LW-lat)*-.5;x.save();x.translate(X,Y);x.rotate(tilt);x.drawImage(img,-ww/2,-hh,ww,hh);x.restore();
 if(state==='dead'||state==='over'){const si=IMG.p_stars,sw=ww*.55,sh=sw*si.height/si.width;x.save();x.translate(X,Y-hh-sh*.2);x.rotate(Math.sin(time*6)*.15);x.drawImage(si,-sw/2,-sh/2,sw,sh);x.restore()}};
const P3=(wx,wy,z)=>[sx(wx,z),sy(wy,z)];
const drawEnd=()=>{if(state!=='run'&&state!=='dead')return;const z=roomLeft+PZ;if(z>62||z<.9)return;const zb=z+1.5,d=turnDir,c=room.wall;x.globalAlpha=Math.min(1,(62-z)/14);
 /* floor of the junction */
 quad('#efe6dc',P3(-2.1,0,Math.max(.9,z-.15)),P3(2.1,0,Math.max(.9,z-.15)),P3(2.1,0,zb),P3(-2.1,0,zb));
 for(let i=0;i<3;i++){const cx=d*(.2+i*.55),zc=z+.65;x.fillStyle='rgba(255,79,123,'+(.55+.15*Math.sin(time*8-i))+')';x.beginPath();const a1=P3(cx-d*.18,0,zc-.42),a2=P3(cx+d*.2,0,zc),a3=P3(cx-d*.18,0,zc+.42),a4=P3(cx-d*.02,0,zc);x.moveTo(...a1);x.lineTo(...a2);x.lineTo(...a3);x.lineTo(...a4);x.closePath();x.fill()}
 /* open doorway on the turn side, solid wall on the other */
 const g=x.createLinearGradient(sx(d*2.1,z),0,sx(d*2.1,zb),0);g.addColorStop(0,'#fffdf6');g.addColorStop(1,'#ffe9c8');
 quad(g,P3(d*2.1,0,Math.max(.9,z-.15)),P3(d*2.1,0,zb),P3(d*2.1,2.6,zb),P3(d*2.1,2.6,Math.max(.9,z-.15)));
 quad(c[1],P3(-d*2.1,0,Math.max(.9,z-.15)),P3(-d*2.1,0,zb),P3(-d*2.1,2.6,zb),P3(-d*2.1,2.6,Math.max(.9,z-.15)));
 /* back wall */
 const L=sx(-2.1,zb),R=sx(2.1,zb),T=sy(3.4,zb),B=sy(0,zb),wg=x.createLinearGradient(0,T,0,B);wg.addColorStop(0,c[1]);wg.addColorStop(.55,c[0]);wg.addColorStop(1,c[0]);x.fillStyle=wg;x.fillRect(L,T,R-L,B-T);
 x.fillStyle='rgba(0,0,0,.08)';x.fillRect(L,B-(B-T)*.03,R-L,(B-T)*.03);
 /* the sign that names the next room */
 const s2=F/zb,h=s2*.34,lab=d>0?nextRoom.name+'  →':'←  '+nextRoom.name;x.font='800 '+h*.5+'px "Inter Tight",Inter,sans-serif';const w=x.measureText(lab).width+h*1.2,X=sx(d*.15,zb),Y=sy(1.25,zb);x.fillStyle='#ff4f7b';x.beginPath();x.roundRect?x.roundRect(X-w/2,Y-h/2,w,h,h*.25):x.rect(X-w/2,Y-h/2,w,h);x.fill();
 x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(lab,X,Y+1);
 const pw=s2*.7,ph=s2*.5,PX=sx(-d*1.25,zb),PY=sy(1.45,zb);x.fillStyle='#fff';x.fillRect(PX-pw/2,PY-ph/2,pw,ph);x.fillStyle='#1d1630';x.font='800 '+ph*.2+'px "Inter Tight",Inter,sans-serif';x.fillText('DEADLINE',PX,PY-ph*.14);x.fillStyle='#ff4f7b';x.fillText('TODAY 5PM',PX,PY+ph*.16);
 x.globalAlpha=1};
const draw=()=>{x.save();if(shake>0)x.translate((Math.random()-.5)*14*shake,(Math.random()-.5)*14*shake);
 if(pan){const e=pan.t<.5?2*pan.t*pan.t:1-Math.pow(-2*pan.t+2,2)/2,d=pan.dir;x.filter='blur('+(Math.sin(pan.t*Math.PI)*6|0)+'px)';drawBg(pan.from,-d*W*e);drawBg(room,d*W*(1-e));x.filter='none';x.restore();drawPlayer();return}
 drawBg(room);drawEnd();drawLanes();
 const L=[];for(const p of props){const z=p.z-dist;if(z>.75&&z<46)L.push([z,0,p])}for(const o of objs){const z=o.z-dist;if(z>.75&&z<46)L.push([z,1,o])}L.push([PZ,2,null]);L.sort((a,b)=>b[0]-a[0]);
 for(const [z,t,v] of L){if(t===0)drawSprite(v.k,v.wx,z,v.h,0,v.flip);else if(t===1)drawObj(v);else drawPlayer()}x.restore()};

/* ---------- flow ---------- */
const rank=()=>{let r=RANKS[0][1];for(const [n,t] of RANKS)if(leads>=n)r=t;return r};
const cardMenu=()=>{card.style.display='';card.innerHTML=`<h2>Deadline <em>Dash</em></h2><p>It's 4:59 PM on a Friday and the office never ends. Grab every lead, dodge your coworkers and their "quick questions", turn at every corner and make it to the weekend.</p>
 <div class="k"><span>← → change lane, turn at corners</span><span>↑ / Space jump boxes</span><span>↓ slide under banners</span><span>☕ 4s super focus · 🔵 x2 leads</span></div>
 <div class="dd-b"><button class="p" type="button" data-a="go">Start running</button></div><p style="margin:12px 0 0;font-size:12.5px">On a phone: swipe left, right, up or down.</p>`;card.querySelector('.p').focus({preventScroll:true})};
const cardOver=()=>{const m=meters(),w=WHY[why]||['Ouch.',''];if(m>best){best=m;localStorage.setItem('dashBest',best);bE.textContent=best+'m'}
 card.style.display='';card.innerHTML=`<h2>${w[0]}</h2><p>${w[1]}</p><div class="r"><div><b>${leads}</b><small>leads</small></div><div><b>${m}m</b><small>distance</small></div><div><b>${best}m</b><small>best</small></div></div>
 <div class="t">Your title: ${rank()}</div><div class="dd-b"><button class="p" type="button" data-a="go">Run again</button><button type="button" data-a="hire">Hire the real Lucas</button></div>`;card.querySelector('.p').focus({preventScroll:true})};
const showRoom=()=>{rE.textContent=room.name;rE.classList.add('on');setTimeout(()=>rE.classList.remove('on'),1600)};
const go=()=>{reset();state='run';card.style.display='none';showRoom()};
const meters=()=>Math.round(totalDist*2.2);
const over=k=>{if(state!=='run')return;why=k;state='dead';shake=.4;tE.classList.remove('on');setTimeout(()=>{if(state==='dead'){state='over';cardOver()}},900)};
const showPing=()=>{const p=pick(PINGS);ping.innerHTML=`<i>New message · ${p[0]}</i>${p[1]}`;ping.classList.add('on');setTimeout(()=>ping.classList.remove('on'),3000)};
const popTxt=(t,c)=>{const e=document.createElement('div');e.textContent=t;e.style.cssText=`position:absolute;left:50%;top:50%;transform:translate(-50%,0);font:800 26px "Inter Tight",Inter,sans-serif;color:${c};-webkit-text-stroke:1.5px #1d1630;pointer-events:none;z-index:2;transition:1s ease-out;white-space:nowrap`;root.appendChild(e);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transform='translate(-50%,-90px)';e.style.opacity=0}));setTimeout(()=>e.remove(),1000)};
const COARSE=matchMedia('(pointer:coarse)').matches;
const inTurn=()=>roomLeft<9;
const side=d=>{if(state!=='run'||pan)return;if(inTurn()&&d===turnDir&&!turnQ){turnQ=d;return}lane=Math.max(-1,Math.min(1,lane+d))};
const jump=()=>{if(state!=='run'||pan)return;if(py<.02){vy=3.1;slideT=0}};
const slide=()=>{if(state!=='run'||pan)return;slideT=.62;if(py>.02)vy=-6};
const startTurn=()=>{const from=room;room=nextRoom;nextRoom=pickRoom();layout();pan={from,dir:turnQ,t:0};roomsDone++;
 objs=[];props=[];dist=0;nextRow=10;nextProp=1;fillProps();roomLeft=ROOMLEN+roomsDone*10;turnDir=Math.random()<.5?1:-1;turnQ=0;tE.classList.remove('on')};

/* ---------- loop ---------- */
let totalDist=0;
const step=dt=>{time+=dt;
 if(pan){pan.t+=dt/.55;if(pan.t>=1){pan=null;showRoom()}return}
 if(state==='run'){spd=Math.min(10.5,spd+dt*.06);const d=spd*dt;dist+=d;totalDist+=d;roomLeft-=d;phase+=d;
  lat+=(lane*LW-lat)*Math.min(1,dt*13);vy-=10*dt;py=Math.max(0,py+vy*dt);if(py===0)vy=0;if(slideT>0)slideT-=dt;if(shield>0)shield-=dt;if(mult>0){mult-=dt;if(mult<=0)mE.hidden=true}
  if(inTurn()&&!turnQ&&roomsDone<3){tE.textContent=COARSE?(turnDir>0?'Swipe right →':'← Swipe left'):(turnDir>0?'Turn: press →':'Turn: press ←');tE.classList.add('on')}else tE.classList.remove('on');
  if(roomLeft<=0){if(turnQ){startTurn();return}if(roomLeft<-.6){over('wall');return}}
  while(nextRow<dist+40&&nextRow<dist+roomLeft-6){spawnRow(nextRow);nextRow+=3.4+spd*.22+Math.random()*1.4}
  fillProps();
  for(const o of objs){if(o.dead)continue;const z=o.z-dist;
   if(o.k==='walker'){o.lat=Math.sin(time*1.1+o.ph)*.8}
   if(o.k==='finals'&&z<11&&o.y>0)o.y=Math.max(0,o.y-dt*3.2);
   if(o.k==='chair')o.z-=dt*.6;
   if(Math.abs(z-PZ)>.22||Math.abs(o.lat-lat)>(o.c==='get'?.42:.4))continue;
   if(o.c==='get'){o.dead=1;if(o.k==='coin'){leads+=mult>0?2:1;lE.textContent=leads;popTxt(mult>0?'+2 leads':'+1 lead','#ff9ab0')}else if(o.k==='coffee'){shield=Math.max(shield,4);popTxt('Super focus! ☕','#6ee7a8')}else{mult=8;mE.hidden=false;popTxt('x2 leads!','#5cc8ff')}continue}
   if(o.k==='finals'&&o.y>.3)continue;
   const hit=o.c==='low'?py<.36:o.c==='high'?slideT<=0:true;if(!hit)continue;if(shield>0){o.dead=1;o.fly=.001;popTxt('BONK','#ffd166');continue}over(o.k);break}
  for(const o of objs)if(o.fly)o.fly+=dt;
  objs=objs.filter(o=>o.z-dist>.6&&!(o.dead&&!o.fly)&&!(o.fly>.5));props=props.filter(p=>p.z-dist>.6);
  dE.textContent=meters()+'m';pingT-=dt;if(pingT<=0){pingT=8+Math.random()*6;showPing()}}
 else if(state==='menu'){phase+=dt*1.2}
 if(shake>0)shake-=dt};
let raf=0,last=0;const tick=t=>{raf=0;if(!root.classList.contains('on'))return;const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;if(!document.hidden&&ready){step(dt);draw()}raf=requestAnimationFrame(tick)};
let ready=false;

/* ---------- input ---------- */
root.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='go'){totalDist=0;go()}else{close();setTimeout(()=>{const b=document.querySelector('[data-contact]');b&&b.click()},50)}});
$('.dd-x').addEventListener('click',()=>close());
addEventListener('keydown',e=>{if(!root.classList.contains('on'))return;const k=e.key;if(k==='Escape'){close();return}
 if(state!=='run'){if((k===' '||k==='Enter')&&!e.target.closest('button')&&state!=='dead'&&ready){e.preventDefault();totalDist=0;go()}return}
 if(k==='ArrowLeft'||k==='a'||k==='A')side(-1);else if(k==='ArrowRight'||k==='d'||k==='D')side(1);else if(k==='ArrowUp'||k===' '||k==='w'||k==='W')jump();else if(k==='ArrowDown'||k==='s'||k==='S')slide();else return;e.preventDefault()});
let t0=null;root.addEventListener('pointerdown',e=>{if(e.target.closest('button,.dd-card'))return;t0={x:e.clientX,y:e.clientY}});
root.addEventListener('pointerup',e=>{if(!t0)return;const dx=e.clientX-t0.x,dy=e.clientY-t0.y;t0=null;if(Math.max(Math.abs(dx),Math.abs(dy))<24){jump();return}if(Math.abs(dx)>Math.abs(dy))side(dx>0?1:-1);else dy<0?jump():slide()});
addEventListener('resize',()=>{if(root.classList.contains('on'))size()});
let prevFocus=null;
const open=()=>{prevFocus=document.activeElement;root.classList.add('on');document.documentElement.style.overflow='hidden';size();
 loadArt().then(()=>{ready=true;ldE.style.display='none';reset();state='menu';cardMenu();last=0;if(!raf)raf=requestAnimationFrame(tick)}).catch(()=>{ldE.textContent='Could not load the game. Check your connection and try again.'})};
const close=()=>{root.classList.remove('on');document.documentElement.style.overflow='';state='menu';card.style.display='none';prevFocus&&prevFocus.focus&&prevFocus.focus({preventScroll:true})};
window.LDash={open,close,god:()=>{shield=1e9}};
})();
