import * as T from 'three';
const S=await (await fetch('story.json')).json(), ENV=await (await fetch('envelope.json')).json();
const W=S.width||1920,Hh=S.height||1080,FPS=S.fps||30;
const cl=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=cl(x);return x*x*(3-2*x)};
let seed=11;const R=()=>(seed=seed*16807%2147483647)/2147483647;
const cache={};export const M=(c,r=.65,o={})=>cache[c+r+JSON.stringify(o)]||=new T.MeshStandardMaterial({color:c,roughness:r,...o});
export function add(p,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,typeof m==='string'?M(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
export const Sp=(r,a=28,b=20)=>new T.SphereGeometry(r,a,b),Box=(a,b,c)=>new T.BoxGeometry(a,b,c),Cy=(a,b,h)=>new T.CylinderGeometry(a,b,h,28),Cap=(r,l)=>new T.CapsuleGeometry(r,l,6,14),Tor=(r,t,a=6.283)=>new T.TorusGeometry(r,t,10,36,a),Cone=(r,h)=>new T.ConeGeometry(r,h,24);
// ---------- characters (all look comes from story.json)
const AGE={child:{k:.75,head:1.08,leg:.8},adult:{k:1,head:1,leg:1},elder:{k:.95,head:1,leg:.9}};
export function character(c={}){
 const a=AGE[c.age]||AGE.adult,g=new T.Group(),body=new T.Group(),head=new T.Group();g.add(body);
 const skin=M(c.skin||'#dc9a6e',.55),top=c.top||'#2d6cdf',bot=c.bottom||'#2b2b3a',hair=M(c.hairColor||(c.age==='elder'?'#d8d8d8':'#241310'),.55),dk=M('#1d1016',.35),white=M('#ffffff',.3,{emissive:'#444444'});
 const skirt=c.outfit==='saree'||c.outfit==='dress'||c.outfit==='lehenga';
 for(const s of[-1,1]){add(body,Cap(.12,.34*a.leg),skirt?skin:M(bot),s*.18,.36,0);add(body,Sp(.14),'#3a2218',s*.18,.1,.07).scale.set(1,.6,1.4)}
 if(skirt){add(body,Cy(.3,.62,.9),top,0,.58,0).scale.z=.85;const rim=add(body,Tor(.61,.03),c.accent||'#e9b23c',0,.15,0);rim.rotation.x=Math.PI/2;rim.scale.y=.85}
 add(body,Cy(.3,c.outfit==='panjabi'?.46:.36,c.outfit==='panjabi'?.95:.66),top,0,c.outfit==='panjabi'?.93:1.08,0).scale.z=.82;
 add(body,Sp(.3),top,0,1.4,0).scale.set(1,.45,.82);
 if(c.outfit==='saree'){const p=add(body,Box(.2,1,.05),c.accent||'#e9b23c',-.08,1.05,.3);p.rotation.z=-.6}
 head.position.y=2.02;head.scale.setScalar(a.head);body.add(head);
 add(head,Sp(.6,40,30),skin).scale.set(1.03,.96,.95);
 for(const s of[-1,1])add(head,Sp(.11),skin,s*.62,-.04,0).scale.z=.6;
 const eyes=[],brows=[];
 for(const s of[-1,1]){const e=new T.Group();e.position.set(s*.21,-.02,.545);e.rotation.y=s*.3;head.add(e);
  add(e,Sp(.1),white,0,0,-.035).scale.set(1,1.15,.55);add(e,Sp(.064),dk,0,0,.018).scale.z=.5;add(e,Sp(.02),white,.022,.03,.055);eyes.push(e);
  const b=add(head,Box(.17,.033,.03),hair,s*.22,.16,.565);b.rotation.y=s*.34;brows.push({b,s});
  add(head,Sp(.09),M('#ee6f74',.8,{transparent:true,opacity:.45}),s*.35,-.18,.46).scale.set(1,.65,.25)}
 add(head,Sp(.052),skin,0,-.12,.585);
 const mouth=add(head,Sp(.085),M('#6d1222',.5),0,-.26,.535);mouth.scale.set(1,.3,.35);
 const smile=add(head,Tor(.11,.018,2.2),dk,0,-.17,.575);smile.rotation.z=Math.PI+.47;
 const st=c.hair||(c.gender==='female'?'long':'short');
 const cap=(ph,col,r=.625,tilt=-.45)=>{const m=add(head,new T.SphereGeometry(r,40,20,0,6.283,0,ph),col,0,.02,-.02);m.rotation.x=tilt;return m};
 if(st!=='bald'&&st!=='veil')cap(1.25,hair);
 if(st==='long')add(head,Sp(.55),hair,0,-.2,-.25).scale.set(1.08,1.25,.7);
 if(st==='bun')add(head,Sp(.26),hair,0,.3,-.55);
 if(st==='veil'){cap(1.2,hair,.62);const v=M(c.veilColor||top,.55,{side:T.DoubleSide});add(head,new T.SphereGeometry(.69,40,24,Math.PI/2+1.02,6.283-2.04,0,2.3),v,0,.03,-.03);cap(.6,v,.695,-.3)}
 if(st==='cap')cap(1.0,M(c.accent||'#ffffff'),.65,-.25);
 if(st==='turban'){const t=M(c.accent||'#c4163a',.5);cap(1.3,t,.66,-.15);for(let i=0;i<3;i++){const r=add(head,Tor(.58-i*.06,.08),t,0,.33+i*.1,-.04);r.rotation.x=Math.PI/2+(i%2?.14:-.14)}}
 if(c.glasses)for(const s of[-1,1]){const f=add(head,Tor(.135,.016),'#222222',s*.21,-.02,.64);f.rotation.y=s*.25}
 if(c.mustache)for(const s of[-1,1])add(head,Cap(.028,.09),hair,s*.075,-.19,.58).rotation.z=Math.PI/2+s*.3;
 if(c.beard)add(head,Sp(.3),hair,0,-.42,.3).scale.set(1.25,.75,.8);
 const arms=[-1,1].map(s=>{const sh=new T.Group();sh.position.set(s*.33,1.34,0);body.add(sh);add(sh,Cap(.095,.2),top,0,-.17,0);const el=new T.Group();el.position.y=-.33;sh.add(el);add(el,Cap(.078,.18),skin,0,-.13,0);add(el,Sp(.1),skin,0,-.32,0);return{sh,el,s}});
 g.scale.setScalar(a.k);g.userData={body,head,eyes,brows,mouth,smile,arms,k:a.k};return g}
export function act(ch,pose='idle',mood='happy',t=0,ph=0,open=0){
 const u=ch.userData,b=t*5+ph,w=t*7+ph,still=pose==='idle'||pose==='talk'||pose==='think'||pose==='sad'||pose==='sit';
 u.body.position.y=still?Math.sin(t*2+ph)*.012:Math.abs(Math.sin(b))*.07;if(pose==='sit')u.body.position.y-=.3;
 u.body.rotation.z=pose==='dance'?Math.sin(b)*.07:0;u.head.rotation.set(mood==='sad'?.22:0,0,Math.sin(t*1.7+ph)*.05+(pose==='think'?.15:0));
 u.arms.forEach(({sh,el,s})=>{let z=.3,e=.1,x=0;
  if(pose==='wave'&&s>0){z=1.95;e=.85+Math.sin(w)*.4}
  if(pose==='dance'){const q=Math.sin(b)*s;z=1.35+q*.7;e=.9-q*.5}
  if(pose==='cheer'){z=2.05+Math.sin(w)*.12;e=.55}
  if(pose==='talk'){z=.45+.2*Math.sin(t*3+s+ph);x=-.45-.25*Math.sin(t*2.3+s);e=.3}
  if(pose==='think'&&s>0){z=.5;x=-1.1;e=-.2;el.userData.x=-1.4}else el.userData.x=0;
  if(pose==='walk')x=Math.sin(t*8)*s*.7;
  if(pose==='point'&&s>0){z=1.5;e=0}
  sh.rotation.set(x,0,s*z);el.rotation.set(el.userData.x,0,s*e)});
 const blink=(t+ph*.4)%2.8<.11;u.eyes.forEach(e=>e.scale.y=blink?.1:(mood==='surprised'?1.2:1));
 u.brows.forEach(({b,s})=>{b.rotation.z=mood==='angry'?s*.38:mood==='sad'?-s*.3:0;b.position.y=mood==='surprised'?.21:.16});
 const talking=open>.04;u.mouth.visible=talking||mood!=='happy';u.smile.visible=!u.mouth.visible;
 u.mouth.scale.set(1,talking?.2+open*.9:mood==='surprised'?.9:.18,.35)}
// ---------- sets and props (add new ones in custom.js)
const SKY={day:['#7ec8ff','#dff3ff',2.2],evening:['#4b2a68','#ff9d6c',1.7],night:['#070b25','#26305f',.9],indoor:['#f3dcc0','#e9c7a0',1.8]};
export const PROPS={
 tree(g){add(g,Cy(.14,.2,1.6),'#7a4a2a',0,.8,0);for(const[x,y,z,r]of[[0,2.2,0,.9],[-.6,1.8,.1,.6],[.6,1.9,-.1,.65]])add(g,Sp(r),'#3f9a4a',x,y,z)},
 house(g){add(g,Box(2.6,1.7,1.8),'#e8c48a',0,.85,0);const r=add(g,Cone(2.1,1.2),'#a8452f',0,2.3,0);r.rotation.y=Math.PI/4;add(g,Box(.6,1,.05),'#6b3d22',0,.5,.92);for(const s of[-1,1])add(g,Box(.45,.45,.05),'#5aa9c9',s*.8,1,.92)},
 table(g){add(g,Box(1.6,.12,.8),'#8a5a34',0,.95,0);for(const x of[-.7,.7])for(const z of[-.3,.3])add(g,Box(.1,.9,.1),'#6b4226',x,.45,z)},
 chair(g){add(g,Box(.8,.1,.7),'#8a5a34',0,.6,0);add(g,Box(.8,.9,.1),'#8a5a34',0,1.1,-.32);for(const x of[-.33,.33])for(const z of[-.28,.28])add(g,Box(.08,.6,.08),'#6b4226',x,.3,z)},
 board(g){add(g,Box(4.4,2.2,.1),'#8a5a34',0,2.3,0);add(g,Box(4.15,1.95,.05),'#1f5c45',0,2.3,.07)},
 window(g){add(g,Box(1.9,1.6,.08),'#ffffff',0,2.4,0);add(g,Box(1.7,1.4,.05),M('#9fd8ff',.3,{emissive:'#35607a'}),0,2.4,.05);add(g,Box(.07,1.4,.04),'#ffffff',0,2.4,.09)},
 lamp(g){add(g,Cy(.05,.2,1.6),'#444444',0,.8,0);add(g,Cone(.42,.45),M('#ffd98a',.4,{emissive:'#c98a2a'}),0,1.75,0)},
 books(g){['#c0392b','#2980b9','#f1c40f'].forEach((c,i)=>add(g,Box(.6-i*.05,.13,.42),c,0,.08+i*.14,0))},
 building(g){const h=3+R()*2.5;add(g,Box(2,h,1.5),['#c97b63','#6c8ea8','#d8b26e'][(R()*3)|0],0,h/2,0);for(let y=.8;y<h-.4;y+=.8)for(const x of[-.55,0,.55])add(g,Box(.3,.4,.05),'#2d3f55',x,y,.77)}};
const at=(g,name,x,z,s=1)=>{const o=new T.Group();PROPS[name](o);o.position.set(x,0,z);o.scale.setScalar(s);g.add(o);return o};
export const SETS={
 village:{sky:'day',ground:'#76b450',build(g){at(g,'house',-4.6,-4);at(g,'house',5,-5.5,.9);for(const[x,z]of[[-7,-3],[-2,-7],[2,-6.5],[7,-3.5]])at(g,'tree',x,z,1+R()*.4);add(g,Box(2.4,.02,14),'#c9a36b',0,.01,-1)}},
 classroom:{sky:'indoor',ground:'#b98a5e',wall:'#f0d9a8',build(g){at(g,'board',0,-3.4);at(g,'window',-4.6,-3.4);at(g,'window',4.6,-3.4);at(g,'table',3.6,-1.6,.9);at(g,'books',3.6,-1.6).position.y=1}},
 room:{sky:'indoor',ground:'#8f5f45',wall:'#c98f7a',build(g){at(g,'window',-3,-3.4);at(g,'lamp',4,-2.4);at(g,'table',-4,-2);at(g,'books',-4,-2).position.y=1}},
 street:{sky:'evening',ground:'#55555f',build(g){for(let x=-8;x<=8;x+=2.4)at(g,'building',x,-6.5);for(const x of[-4.5,4.5])at(g,'lamp',x,-2.5,1.6)}},
 stage:{sky:'night',ground:'#5a0f2a',wall:'#4a0c32',build(g){add(g,Box(3,.03,12),'#b01030',0,.02,0);for(const x of[-4.5,0,4.5])for(let i=0;i<80;i++){const a=i/80*6.283;add(g,Sp(.12+R()*.08,8,6),['#ff4f7d','#fff0e6','#ffb347'][i%3],x+Math.cos(a)*1.9,2.1+Math.sin(a)*1.9,-3.6)}}}};
try{(await import('./custom.js')).default({T,SETS,PROPS,add,M,Sp,Box,Cy,Cap,Tor,Cone})}catch(e){if(!String(e).includes('Failed to fetch dynamically'))console.error(e.message)}
// ---------- world
const mk=(id,alpha)=>{const r=new T.WebGLRenderer({canvas:document.getElementById(id),antialias:true,alpha,preserveDrawingBuffer:true});r.setSize(W,Hh,false);r.toneMapping=T.ACESFilmicToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;return r};
const rb=mk('bg'),rf=mk('fg',true);
function lit(sky){const s=new T.Scene(),[,,k]=SKY[sky];s.add(new T.HemisphereLight('#fff2ea','#5a3a44',k*.6));const d=new T.DirectionalLight(sky==='night'?'#cfd6ff':'#fff0da',k);d.position.set(-4,7,6);d.castShadow=true;d.shadow.mapSize.set(1536,1536);Object.assign(d.shadow.camera,{left:-9,right:9,top:7,bottom:-4});s.add(d);const r=new T.DirectionalLight('#ff9ac0',.7);r.position.set(5,3,-4);s.add(r);return s}
const grad=([a,b])=>{const c=document.createElement('canvas');c.width=8;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,8,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const scenes=S.scenes.map(sc=>{const def=SETS[sc.set]||SETS.room,sky=sc.time||def.sky,bs=lit(sky),fs=lit(sky);bs.background=grad(SKY[sky]);
 const fl=add(bs,new T.PlaneGeometry(60,30),def.ground);fl.rotation.x=-Math.PI/2;if(def.wall)add(bs,Box(40,12,.3),def.wall,0,5,-3.8);def.build(bs,sc);
 (sc.props||[]).forEach(p=>at(bs,p.type,p.x||0,p.z??-2,p.scale||1));
 const sh=add(fs,new T.PlaneGeometry(40,20),new T.ShadowMaterial({opacity:.3}));sh.rotation.x=-Math.PI/2;sh.position.y=.005;
 const actors=(sc.actors||[]).map(a=>{const o=character({...S.characters[a.id],...a.look});fs.add(o);return{a,o}});
 return{sc,bs,fs,actors}});
const CAM={close:[6,1.9],medium:[9,1.8],wide:[13,1.8]};
const cam=new T.PerspectiveCamera(30,W/Hh,.1,90),ui=document.getElementById('ui'),ov=document.getElementById('ov');
let last=null;
window.info={fps:FPS,duration:S.duration,width:W,height:Hh};
window.renderAt=t=>{
 const i=Math.max(0,scenes.findIndex(q=>t>=q.sc.start&&t<q.sc.end)),{sc,bs,fs,actors}=scenes[i],lt=t-sc.start;
 const [d,y]=CAM[sc.camera||'medium'];
 if(last!==i){cam.position.set(0,y+d*.07,d);cam.lookAt(0,y,0);cam.updateMatrixWorld();rb.render(bs,cam);document.getElementById('bgw').style.filter=`blur(${sc.camera==='close'?7:sc.camera==='wide'?1:3}px)`;last=i}
 const open=ENV[Math.round(t*FPS)]||0;
 actors.forEach(({a,o},n)=>{const p=a.from!==undefined?ease(lt/(a.moveFor||1.2)):1,x=a.from!==undefined?a.from+(a.x-a.from)*p:a.x||0;
  o.position.set(x,0,a.z||0);o.rotation.y=a.turn??-x*.05;
  const talking=(a.talk||[]).some(([s,e])=>t>=s&&t<e);
  act(o,p<1?'walk':a.pose,a.mood,t,n*1.7,talking?open:0)});
 rf.render(fs,cam);
 const side=sc.shade;ov.style.background=side?`linear-gradient(to ${{left:'right',right:'left',bottom:'top',top:'bottom'}[side]},#000d 0%,#0009 28%,#0000 58%)`:'none';
 let h=(sc.texts||[]).map(q=>{const a=cl((lt-(q.at||0))/.3);return`<div class=t style="left:${q.x*100}%;top:${q.y*100}%;font-size:${q.size||80}px;color:${q.color||'#fff'};opacity:${a};scale:${.8+.2*ease(a)}">${q.text}</div>`}).join('');
 const c=(S.captions||[]).find(c=>t>=c.start&&t<c.end);if(c)h+=`<div class=t style="left:50%;top:90%;font-size:${S.captionSize||58}px;white-space:pre-wrap;width:88%">${c.text}</div>`;
 ui.innerHTML=h};
if(S.font){const f=new FontFace('F','url(font.ttf)');await f.load();document.fonts.add(f)}
window.ready=true;
