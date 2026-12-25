import * as T from 'three';
const TL=await (await fetch('tl.json')).json(), L=TL.lines, W=1080,H=1920;
await document.fonts.load('80px P');
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.25;
const S=new T.Scene(),cam=new T.PerspectiveCamera(50,W/H,.05,160);
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const M={};const mat=(c,o={})=>{const k=c+JSON.stringify(o);return M[k]??=new T.MeshLambertMaterial({color:c,...o})};
const glow=(c)=>new T.MeshBasicMaterial({color:c,fog:false});
const box=(p,w,h,d,c,x=0,y=0,z=0,o)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),c.isMaterial?c:mat(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const radial=tex(128,128,(g)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const halo=(p,c,s,x,y,z,o=.8)=>{const m=new T.Sprite(new T.SpriteMaterial({map:radial,color:c,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:o,fog:false}));m.scale.setScalar(s);m.position.set(x,y,z);p.add(m);return m};
// ---------- personajes originales
function face(kind){return mood=>tex(256,256,(g)=>{
  const leo=kind=='leo';g.fillStyle=leo?'#d99a6c':'#b9a58e';g.fillRect(0,0,256,256);
  const open=mood=='grito',calm=mood=='calma',smile=mood=='sonrisa';
  if(leo){g.fillStyle='rgba(150,80,45,.5)';for(const[a,b]of[[60,150],[76,158],[50,164],[196,150],[180,158],[206,164]])g.fillRect(a,b,7,7)}
  else{g.fillStyle='#6d6a68';g.fillRect(0,165,256,91);g.fillRect(0,120,30,60);g.fillRect(226,120,30,60);g.fillStyle='#8f7b66';g.fillRect(112,112,32,44)}
  for(const x of[74,182]){g.fillStyle='#fff';const h=calm||smile?40:58;g.fillRect(x-24,112-h/2,48,h);g.fillStyle=leo?'#2b1a12':'#20303a';const q=calm||smile?28:20;g.fillRect(x-q/2,112-q/2,q,q);
   g.save();g.translate(x,112-h/2-16);g.rotate((x<128?-1:1)*(smile?-.25:.22));g.fillStyle=leo?'#4a2415':'#55524f';g.fillRect(-30,-7,60,14);g.restore()}
  g.fillStyle='#3a1512';if(open){g.fillRect(92,176,72,56);g.fillStyle='#f2ece0';g.fillRect(98,176,60,12);g.fillStyle='#a13c3c';g.fillRect(108,214,40,18)}
  else if(smile){g.fillRect(66,176,124,10);g.fillRect(56,164,14,16);g.fillRect(186,164,14,16);g.fillStyle='#f2ece0';g.fillRect(72,186,112,16)}
  else if(calm)g.fillRect(100,188,56,9);else{g.fillRect(104,184,48,24)}
})}
const faces={leo:{},vec:{}};for(const k of['leo','vec'])for(const m of['miedo','grito','calma','sonrisa'])faces[k][m]=new T.MeshLambertMaterial({map:face(k)(m)});
function person(kind){const leo=kind=='leo',g=new T.Group(),s=leo?1:1.28;const skin=leo?'#d99a6c':'#b9a58e',top=leo?'#12a08c':'#4b3a2a',leg=leo?'#2f3f73':'#23211f';
  const body=new T.Group();body.position.y=.62*s;g.add(body);
  box(body,.62,.68*s,.34,top,0,.34*s,0);
  if(leo){box(body,.44,.22,.1,'#0d7a6b',0,.2,.19);box(body,.66,.12,.4,'#f0b429',0,.44,0);box(body,.46,.18,.2,'#0d7a6b',0,.66,-.2)}
  else{box(body,.7,.55,.42,'#3e2f22',0,-.12,0);box(body,.05,.8,.02,'#1b1511',0,.35,.18);box(body,.72,.14,.44,'#2c2119',0,.82,0)}
  const head=new T.Group();head.position.y=.7*s+(leo?0:.02);body.add(head);
  const hm=box(head,.5,.5,.48,skin,0,.27,0);const f=new T.Mesh(new T.PlaneGeometry(.5,.5),faces[kind].miedo);f.position.set(0,.27,.2415);head.add(f);
  if(leo){const h='#5a2a17';box(head,.56,.16,.54,h,0,.55,-.01);box(head,.56,.42,.12,h,0,.36,-.24);box(head,.07,.24,.4,h,.27,.44,-.05);box(head,.07,.24,.4,h,-.27,.44,-.05);
    for(const[x,z,r]of[[-.17,.2,.3],[0,.22,-.2],[.17,.2,.25],[-.1,0,.4],[.13,-.05,-.4]]){const b=box(head,.17,.17,.17,h,x,.62,z);b.rotation.set(r,r*2,r)}}
  else{box(head,.86,.06,.82,'#1a1613',0,.54,0);box(head,.54,.26,.52,'#1a1613',0,.68,0);box(head,.55,.07,.53,'#6b2020',0,.6,0);box(head,.34,.2,.1,'#6d6a68',0,.0,.22)}
  const red=new T.Group();red.position.set(0,.2875,.25);head.add(red);for(const x of[-.105,.105]){const e=new T.Mesh(new T.BoxGeometry(.105,.09,.02),new T.MeshBasicMaterial({color:'#ff1408',fog:false,toneMapped:false}));e.position.x=x;red.add(e);halo(red,'#ff0a02',.36,x,0,.03,.4)}red.visible=false;
  const limb=(x,y,p,w,h,c,c2)=>{const a=new T.Group();a.position.set(x,y,0);p.add(a);box(a,w,h*.75,w*1.15,c,0,-h*.375,0);box(a,w*.98,h*.25,w*1.13,c2,0,-h*.875,0);return a};
  const aL=limb(.41,.64*s,body,.2,.66*s,top,skin),aR=limb(-.41,.64*s,body,.2,.66*s,top,skin),lL=limb(.16,.62*s,g,.27,.62*s,leg,leo?'#e8e2d6':'#14110f'),lR=limb(-.16,.62*s,g,.27,.62*s,leg,leo?'#e8e2d6':'#14110f');
  const P={g,body,head,f,red,aL,aR,lL,lR,mood:m=>f.material=faces[kind][m],
   walk(t,a=.6,sp=8){const q=Math.sin(t*sp)*a;aL.rotation.x=q;aR.rotation.x=-q;lL.rotation.x=-q;lR.rotation.x=q;body.position.y=.62*s+Math.abs(Math.cos(t*sp))*.05*a},
   idle(t){aL.rotation.set(0,0,.05+.02*Math.sin(t*2));aR.rotation.set(0,0,-.05-.02*Math.sin(t*2));lL.rotation.x=lR.rotation.x=0;body.rotation.set(0,0,0);body.position.y=.62*s+.008*Math.sin(t*3);head.rotation.set(0,0,0)},
   at(x,y,z,r){g.position.set(x,y,z);g.rotation.y=r}};
  if(!leo){const sh=new T.Group();sh.position.y=-.66*s;aR.add(sh);box(sh,.06,1.7,.06,'#7a5a35',0,-.1,.05);box(sh,.3,.42,.05,'#8d959c',0,-1.1,.05);box(sh,.26,.07,.08,'#5a4226',0,.76,.05);P.shovel=sh;
    const la=new T.Group();la.position.y=-.72*s;aL.add(la);box(la,.2,.05,.2,'#222',0,0,0);box(la,.15,.2,.15,glow('#ffc060'),0,-.12,0);box(la,.2,.05,.2,'#222',0,-.24,0);halo(la,'#ff9a30',1.6,0,-.12,.1,.6);P.lamp=la}
  S.add(g);return P}
const leo=person('leo'),vec=person('vec'),ref=person('leo');
// ---------- decorados
const st=new T.Group(),bs=new T.Group(),bd=new T.Group();S.add(st,bs,bd);
{ box(st,120,.2,160,'#24402c',0,-.1,0);box(st,7,.06,160,'#2a2c35',0,.0,0);for(const x of[-4.5,4.5])box(st,2,.14,160,'#6a6d76',x,.0,0);
  for(let z=-78;z<80;z+=4)box(st,.16,.02,1.8,'#b9a75a',0,.035,z);
  const winT=who=>tex(128,160,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#ffcf70');q.addColorStop(1,'#e8872c');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#b4502a';g.fillRect(0,0,20,h);g.fillRect(w-20,0,20,h);
    if(who){g.fillStyle='#140c12';g.fillRect(43,62,42,42);g.fillRect(40,54,48,16);g.fillRect(48,46,12,14);g.fillRect(66,48,12,12);g.fillRect(34,106,60,54)}g.fillStyle='#3a2a22';g.fillRect(w/2-3,0,6,who?46:h);if(!who)g.fillRect(0,h/2-3,w,6)});
  const lit=new T.MeshBasicMaterial({map:winT(0)}),litL=new T.MeshBasicMaterial({map:winT(1)}),dark=mat('#131b2b');
  const house=(x,z,ry,c,r,on)=>{const h=new T.Group();h.position.set(x,0,z);h.rotation.y=ry;st.add(h);box(h,8,5.6,7,c,0,2.8,0);box(h,8.2,.2,7.2,'#d8d2c4',0,2.8,0);
    const sh=new T.Shape([[-4.7,0],[4.7,0],[0,3.2]].map(a=>new T.Vector2(...a)));const ro=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:8,bevelEnabled:false}),mat(r));ro.position.set(0,5.6,-4);ro.castShadow=true;h.add(ro);box(h,.8,2,.8,'#6b4438',2.4,7.8,-1);
    box(h,1.2,2.2,.12,'#5b2d22',0,1.1,3.52);box(h,.1,.1,.1,'#e0b54a',.4,1.1,3.62);box(h,2.6,.2,1.6,'#8b8478',0,.1,4.2);box(h,2.8,.15,1.7,r,0,2.6,4.2);for(const a of[-1.2,1.2])box(h,.14,2.5,.14,'#d8d2c4',a,1.3,4.9);
    [[-2.5,1.5],[2.5,1.5],[-2.3,4.2],[2.3,4.2],[0,4.2]].forEach(([a,b],i)=>{const o=on==='leo'?i==4:on&&i==on;box(h,1.44,1.74,.1,'#e6e0d2',a,b,3.5);const p=new T.Mesh(new T.PlaneGeometry(1.2,1.5),o?(on==='leo'?litL:lit):dark);p.position.set(a,b,3.57);h.add(p);if(o)halo(h,'#ff9a40',4.5,a,b,3.9,.35)});return h};
  house(-13,0,Math.PI/2,'#54708c','#3a2b3a','leo');house(13,3,-Math.PI/2,'#5c5a52','#241f1f',0);
  const cs=['#7c5a55','#5d7a62','#8a7a58','#66608a','#7a6a70'];for(let i=0;i<5;i++){house(-13,-13-i*12,Math.PI/2,cs[i],'#33272c',i%2?3:0);house(13,-10-i*12,-Math.PI/2,cs[(i+2)%5],'#2a2830',i%2?0:2)}
  for(let i=0;i<3;i++){house(-13,13+i*12,Math.PI/2,cs[4-i],'#33272c',i==1?2:0);house(13,16+i*12,-Math.PI/2,cs[i],'#2a2830',i?3:0)}
  const tree=(x,z,k=1)=>{const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(k);st.add(g);box(g,.5,2.4,.5,'#4a3222',0,1.2,0);box(g,2.6,1.4,2.6,'#1f5138',0,2.9,0);box(g,2,1.2,2,'#286445',.1,4.1,0);box(g,1.1,1,1.1,'#317551',0,5.1,.1)};
  for(const[x,z]of[[-7.4,7],[7.6,-4],[-7.5,-6.5],[7.5,-16],[-7.4,-20],[7.6,10],[-7.4,20],[7.6,-28],[-7.4,-33],[7.5,22]])tree(x,z,.85+rnd()*.35);
  for(const z of[-40,-28,-16,-4,8,20,32])for(const x of[z%8?-3.9:3.9]){box(st,.16,5,.16,'#1c1f26',x,2.5,z);box(st,1.1,.12,.16,'#1c1f26',x-Math.sign(x)*.5,5,z);box(st,.5,.12,.3,glow('#ffd890'),x-Math.sign(x)*.95,4.92,z);halo(st,'#ffb050',3.6,x-Math.sign(x)*.95,4.85,z,.7);
    const c=new T.Mesh(new T.ConeGeometry(2.3,4.9,20,1,true),new T.MeshBasicMaterial({color:'#ffb050',transparent:true,opacity:.055,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));c.position.set(x-Math.sign(x)*.95,2.45,z);st.add(c)}
  for(let z=-3;z<9;z+=.55)if(Math.abs(z-3)>1){box(st,.09,.9,.34,'#8d8577',6.1,.5,z);}
  const m=new T.Mesh(new T.CircleGeometry(5,40),glow('#e9edff'));m.position.set(-16,46,-95);st.add(m);halo(st,'#8fa8ff',36,-16,46,-94,.5);
  const sp=new Float32Array(900);for(let i=0;i<300;i++){sp[i*3]=(rnd()-.5)*200;sp[i*3+1]=14+rnd()*75;sp[i*3+2]=-100+rnd()*4}const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));st.add(new T.Points(sg,new T.PointsMaterial({color:'#cfd8ff',size:2.6,sizeAttenuation:false,fog:false})));
  // hoyo
  box(st,1.5,.04,2.5,'#0a0706',8,.03,6.2);for(let i=0;i<46;i++){const a=rnd()*6.28,b=box(st,.2+rnd()*.35,.2+rnd()*.3,.2+rnd()*.35,['#4a3222','#3a2719','#5a3e2a'][i%3],8+Math.cos(a)*(.95+rnd()*.3),.1,6.2+Math.sin(a)*(1.45+rnd()*.3));b.rotation.set(rnd(),rnd()*3,rnd())}
  box(st,.7,1.0,.16,'#7b8088',8,.5,4.5);}
const dirt=[...Array(16)].map((_,i)=>box(st,.12,.12,.12,'#5a3e2a'));
// sótano: muro de fotos en z=-3
let photos=[];
{ box(bs,10,.2,9,'#3b3a3d',0,-.1,0);box(bs,10,.2,9,'#2a2523',0,3.3,0);box(bs,10,3.4,.2,'#5a5149',0,1.6,-3);box(bs,.2,3.4,9,'#4b443e',-3.4,1.6,0);box(bs,.2,3.4,9,'#4b443e',3.4,1.6,0);box(bs,10,3.4,.2,'#4b443e',0,1.6,4.4);
  for(let i=0;i<5;i++)box(bs,.16,.22,9,'#3a2a1c',-2.8+i*1.4,3.12,0);
  const ph=k=>new T.MeshLambertMaterial({map:tex(180,216,(g)=>{g.fillStyle='#e9e4d8';g.fillRect(0,0,180,216);g.fillStyle=['#7fa3b8','#a8906c','#5d7f62','#3c4a68','#94707c'][k%5];g.fillRect(12,12,156,156);g.save();g.beginPath();g.rect(12,12,156,156);g.clip();g.translate(90+(k%3-1)*18,95);const s=k%4==0?1.45:1;g.scale(s,s);
     g.fillStyle='#12a08c';g.fillRect(-34,30,68,70);g.fillStyle='#d99a6c';g.fillRect(-26,-26,52,54);g.fillStyle='#5a2a17';g.fillRect(-29,-36,58,18);g.fillRect(-20,-44,14,12);g.fillRect(6,-43,15,12);g.fillRect(-29,-20,6,24);g.fillRect(23,-20,6,24);
     g.fillStyle='#fff';g.fillRect(-18,-8,13,12);g.fillRect(5,-8,13,12);g.fillStyle='#22140e';g.fillRect(-14,-5,7,7);g.fillRect(8,-5,7,7);g.fillRect(-10,14,20,4);g.restore();
     if(k%3==1){g.strokeStyle='#c81e1e';g.lineWidth=7;g.beginPath();g.ellipse(90+(k%3-1)*18,92,52,56,.1,0,7);g.stroke()}if(k%5==3){g.strokeStyle='#c81e1e';g.lineWidth=8;g.beginPath();g.moveTo(30,30);g.lineTo(150,150);g.moveTo(150,30);g.lineTo(30,150);g.stroke()}})});
  const ps=[...Array(15)].map((_,i)=>ph(i));let n=0;for(let r=0;r<4;r++)for(let c=0;c<8;c++){const x=-2.45+c*.7+(rnd()-.5)*.1,y=.75+r*.62+(rnd()-.5)*.08;const m=new T.Mesh(new T.PlaneGeometry(.48,.576),ps[n++*7%15]);m.position.set(x,y,-2.885+rnd()*.02);m.rotation.z=(rnd()-.5)*.22;m.receiveShadow=true;bs.add(m);box(bs,.04,.04,.03,'#d02020',x,y+.24,-2.86);photos.push([x,y])}
  for(let i=0;i<12;i++){const a=photos[(i*5)%32],b=photos[(i*11+3)%32],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<.2)continue;const m=box(bs,d,.012,.012,'#c01818',(a[0]+b[0])/2,(a[1]+b[1])/2+.24,-2.84);m.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0])}
  box(bs,1,1,1,'#6b4d2d',-2.7,.5,-2.1);box(bs,.8,.8,.8,'#7a5a35',-2.65,1.4,-2.2);box(bs,.9,.9,.9,'#6b4d2d',2.75,.45,-1.9);box(bs,.03,.7,.03,'#111',0,2.9,-1.2)}
const bulb=box(bs,.13,.17,.13,glow('#ffe0a0'),0,2.5,-1.2),bulbH=halo(bs,'#ffb860',1.6,0,2.5,-1.2,.6);
// dormitorio: puerta en +x, espejo en -z, ventana en -x
const door=new T.Group();
{ const wall='#46587a';box(bd,6.4,.2,6.4,'#6b4a33',0,-.1,0);for(let i=0;i<8;i++)box(bd,.03,.01,6.4,'#4e3525',-2.8+i*.8,.005,0);box(bd,6.4,.2,6.4,'#2c3448',0,3.1,0);
  box(bd,.2,3.2,2.4,wall,3.1,1.5,-1.8);box(bd,.2,3.2,2.4,wall,3.1,1.5,1.8);box(bd,.2,.9,1.3,wall,3.1,2.65,0);
  box(bd,6.4,3.2,.2,wall,0,1.5,3.1);box(bd,.2,3.2,6.4,wall,-3.1,1.5,0);
  // pared del espejo con hueco (x -.6...6, y .35..2.35)
  box(bd,2.6,3.2,.2,wall,-1.9,1.5,-3);box(bd,2.6,3.2,.2,wall,1.9,1.5,-3);box(bd,1.2,.8,.2,wall,0,2.75,-3);box(bd,1.2,.45,.2,wall,0,.12,-3);
  const fr='#b98a3a';box(bd,.12,2.24,.12,fr,-.62,1.35,-2.88);box(bd,.12,2.24,.12,fr,.62,1.35,-2.88);box(bd,1.36,.12,.12,fr,0,2.41,-2.88);box(bd,1.36,.12,.12,fr,0,.29,-2.88);
  // cuarto reflejado
  box(bd,6.4,3.2,.2,'#35435e',0,1.5,-9);box(bd,6.4,.2,6,'#54392a',0,-.1,-6);box(bd,1.6,.6,2,'#7d2f3a',1.9,.3,-7.4);
  const gl=new T.Mesh(new T.PlaneGeometry(1.2,2),new T.MeshBasicMaterial({color:'#6f8fc0',transparent:true,opacity:.09,depthWrite:false}));gl.position.set(0,1.35,-2.9);bd.add(gl);
  box(bd,1.8,.4,2.4,'#5b3b26',-2.1,.2,1.7);box(bd,1.7,.25,2.3,'#7d2f3a',-2.1,.5,1.7);box(bd,1.3,.2,.5,'#dcd6c8',-2.1,.68,2.6);
  box(bd,.7,.7,.6,'#5b3b26',2.55,.35,-2.4);box(bd,.12,.35,.12,'#ddd',2.55,.88,-2.4);box(bd,.36,.3,.36,glow('#ffcf80'),2.55,1.2,-2.4);halo(bd,'#ff9a40',2,2.55,1.2,-2.3,.5);
  for(const[x,c]of[[-1.7,'#c9842e'],[1.75,'#3f8f86']]){box(bd,.7,.95,.03,c,x,1.9,-2.88);box(bd,.36,.36,.02,'#e8dfc8',x,1.95,-2.85)}
  door.position.set(3.05,0,.65);bd.add(door);box(door,.12,2.2,1.3,'#7a4b2c',0,1.1,-.65);for(const y of[.6,1.6])box(door,.03,.75,.9,'#653b21',-.07,y,-.65);box(door,.12,.1,.1,'#e0b54a',-.1,1.05,-1.12)}
// luces
const hemi=new T.HemisphereLight('#7f95d8','#1b2030',1),key=new T.SpotLight('#fff',0,40,.7,.6,1.3),pA=new T.PointLight('#fff',0,18,1.4),pB=new T.PointLight('#fff',0,14,1.4),moon=new T.DirectionalLight('#8ea6ff',0);
key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.002;key.shadow.normalBias=.03;moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:90});moon.shadow.bias=-.0015;moon.shadow.normalBias=.04;S.add(hemi,key,key.target,pA,pB,moon,moon.target);
const light=(l,c,i,x,y,z,tx,ty,tz)=>{l.color.set(c);l.intensity=i;l.position.set(x,y,z);if(tx!==undefined){l.target.position.set(tx,ty,tz);l.target.updateMatrixWorld()}};
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),es=t=>{t=cl(t);return t*t*(3-2*t)};
let shake=0;const C=(x,y,z,tx,ty,tz,f,t,roll=0)=>{const n=(k)=>Math.sin(t*k*7.3+k)*.6+Math.sin(t*k*13.1)*.4;cam.fov=f;cam.position.set(x+n(1)*shake,y+n(1.3)*shake,z);cam.lookAt(tx+n(.8)*shake,ty+n(1.1)*shake,tz);cam.rotateZ(roll);cam.updateProjectionMatrix()};
function base(set){for(const g of[st,bs,bd])g.visible=g===set;for(const p of[leo,vec,ref]){p.g.visible=false;p.red.visible=false;p.idle(0);p.g.rotation.set(0,0,0)}vec.shovel.rotation.set(0,0,0);vec.shovel.visible=true;vec.lamp.visible=false;for(const l of[key,pA,pB,moon])l.intensity=0;key.angle=.7;dirt.forEach(d=>d.visible=false);bulb.visible=bulbH.visible=true;door.rotation.y=0;shake=.012;
  if(set===st){S.fog=new T.Fog('#141c3a',16,75);S.background=new T.Color('#0d1330');hemi.color.set('#7f95d8');hemi.intensity=.85;light(moon,'#8ea6ff',1.5,-14,30,-26,0,0,0)}else{S.fog=null;S.background=new T.Color('#000');hemi.intensity=.35}}
const dig=(t)=>{const p=(t*1.05)%1,q=p<.45?es(p/.45):1-es((p-.45)/.55);vec.body.rotation.x=lerp(.75,.1,q);vec.aR.rotation.x=lerp(-.55,-1.5,q);vec.aL.rotation.x=lerp(-.75,-1.65,q);vec.shovel.rotation.x=lerp(.1,1.0,q);
  dirt.forEach((d,i)=>{const u=p-.32-i*.006;d.visible=u>0&&u<.5;const a=u*1.9;d.position.set(8+(i%4-1.5)*.18-a*1.6*(.6+(i%5)*.15),.8+a*(3.4+(i%3)*.5)-a*a*4.4,6.2+(i%3-1)*.2+a*.9);d.rotation.set(a*7+i,a*5,i)})};
const s=i=>L[i].s,e=i=>L[i].e;
const shots=[
[0,(t,d)=>{base(st);const k=es(t/d);C(lerp(1.5,-4.2,k),lerp(1.6,3.7,k),lerp(4.5,1.1,k),-9.5,lerp(4.1,4.25,k),0,46,t);light(pA,'#ffb060',14,-5,4.6,-3)}],
[1.62,(t,d)=>{base(st);const k=t/d;vec.g.visible=true;vec.at(2.95,.07,8,-Math.PI/2-.35);vec.head.rotation.x=-.28;vec.shovel.rotation.x=.0;vec.aR.rotation.x=-.08;vec.mood('calma');light(key,'#ffbe70',75,2.95,5,8.05,2.95,0,8);C(lerp(-3.6,-1.1,k),lerp(2.0,1.5,k),lerp(7,7.5,k),2.95,1.5,8,40,t)}],
[s(1)-.12,(t)=>{base(st);vec.g.visible=true;vec.at(8.9,.05,6.6,-1.95);dig(t);light(key,'#ffb660',60,5.6,3.4,8.8,8.2,.6,6.2);C(lerp(3.7,4.5,t/1.6),1.8,lerp(10.4,9.6,t/1.6),8.2,1.15,6.2,42,t)}],
[4.75,(t)=>{base(st);vec.g.visible=true;vec.at(8.3,.05,7.35,Math.PI);dig(t+.42);vec.mood('miedo');light(key,'#ffb660',50,5.8,3,4.6,8.1,1,6.6);pB.color.set('#5f80ff');pB.intensity=10;pB.position.set(10,3,8.6);C(7.6,.32,4.75,8.25,1.35,7.2,58,t,.05)}],
[s(2)-.12,(t,d)=>{base(st);const z=6-t*1.7;leo.g.visible=vec.g.visible=true;vec.at(.95,.05,z-6.8,Math.PI);vec.walk(t,.42,6);vec.lamp.visible=true;vec.aL.rotation.x=-.5;light(pA,'#ff9d40',26,.4,1.4,z-6.2);leo.at(-.72,.05,z,Math.PI);leo.body.rotation.x=.22;leo.walk(t+.2,.45,8);leo.head.rotation.x=-.2;light(key,'#7f9cff',50,-5,6,z+4,-.2,1,z);C(-.3,1.7,z+3.3,-.1,1.15,z-6,48,t)}],
[7.3,(t,d)=>{base(st);const z=-1-t*1.7;leo.g.visible=true;leo.at(0,.05,z,Math.PI);leo.walk(t,.4,8);leo.mood('miedo');leo.head.rotation.y=.25*Math.sin(t*3);light(key,'#ff9d40',34,1.4,1.1,z-4,0,1.3,z);light(pB,'#6f8cff',9,-1.6,2.4,z+1);C(.35,1.35,z-2.0,0,1.38,z,42,t)}],
[s(3)-.15,(t,d)=>{base(bs);leo.g.visible=true;leo.at(.35,0,lerp(.9,.2,es(t/d)),Math.PI);leo.walk(t,.25*(1-t/d),7);leo.aR.rotation.x=-1.35;light(key,'#fff0cf',38,.75,1.05,-.2,lerp(-1.3,.9,es(t/d)),1.75,-3);key.angle=.62;light(pA,'#ffb050',5,0,2.4,-1.2);C(lerp(-1.1,-.6,t/d),1.95,lerp(3.9,2.9,t/d),.1,1.5,-3,56,t)}],
[s(4)-.15,(t,d)=>{base(bs);const x=lerp(-1.75,.95,t/d);light(key,'#fff0cf',14,x+.2,1.7,-.6,x,1.7,-3);key.angle=.5;light(pA,'#ffb050',3,0,2.4,-1.2);C(x-.25,1.7,lerp(-1.25,-1.45,t/d),x,1.7,-3,50,t,.03)}],
[s(5)-.2,(t)=>{base(bs);const on=t<.55?1:t<1.15?(Math.sin(t*47)>0?1:.08):0;leo.g.visible=true;leo.at(0,0,0,.0);leo.mood(on>.5?'miedo':'grito');leo.head.rotation.y=.35*Math.sin(t*2.2);light(pA,'#ffb050',9*on,.5,2.4,1);light(pB,'#8094ff',.9,-1.2,1.6,1.3);hemi.intensity=.3*on+.05;bulb.visible=bulbH.visible=on>.5;C(0,1.5,lerp(2.1,1.7,t/2),0,1.42,0,42,t)}],
[14.95,(t,d)=>{base(bs);bulb.visible=bulbH.visible=false;hemi.intensity=.05;ref.g.visible=true;ref.at(0,0,-.5,0);ref.mood('calma');ref.red.visible=t>.28;ref.red.scale.setScalar(1);ref.head.rotation.z=.22*es((t-.6)/.8);light(pB,'#4a5cff',.55,-1.5,2.4,-1.6);if(t>.28)light(pA,'#ff1505',.07,0,1.5,.1);C(0,1.45,lerp(2.6,1.25,es(t/d)),0,1.45,-.5,44,t)}],
[s(6)-.15,(t)=>{base(st);const z=-16+t*6.2;leo.g.visible=vec.g.visible=true;leo.at(-.2,.05,z,0);leo.mood('grito');leo.walk(t,1.15,15);leo.body.rotation.x=.22;leo.head.rotation.x=-.2;vec.at(.3,.05,z-3.6,0);vec.mood('grito');vec.walk(t,.9,12);vec.body.rotation.x=.25;vec.lamp.visible=true;vec.aR.rotation.x=-2.5;vec.shovel.rotation.x=2.2;light(pA,'#ff9230',30,.9,1.5,z-2.6);light(key,'#9db4ff',46,2.5,4,z+5,0,1.2,z);shake=.05;C(.75,1.05,z+2.7,-.25,1.35,z-1,56,t,.04*Math.sin(t*9))}],
[18.05,(t)=>{base(st);const z=-8+t*7;leo.g.visible=vec.g.visible=true;leo.at(-1,.05,z,0);leo.walk(t,1.15,15);leo.body.rotation.x=.25;vec.at(-1.1,.05,z-2.3,0);vec.walk(t,.95,12);vec.body.rotation.x=.3;vec.mood('grito');vec.lamp.visible=true;vec.aR.rotation.x=-2.5;vec.shovel.rotation.x=2.2;light(pA,'#ff9230',30,-.2,1.5,z-1.7);light(key,'#8ea6ff',55,5,6,z,-1,1,z-1);shake=.05;C(5.7,1.2,z-.6,-1,1.3,z-1.1,54,t)}],
[s(7)-.2,(t)=>{base(bd);const k=es(t/.28);door.rotation.y=lerp(-1.1,0,k);leo.g.visible=true;leo.at(lerp(2.3,2.55,k),0,0,-Math.PI/2);leo.mood('grito');leo.aL.rotation.x=lerp(-1.2,.35,k);leo.aR.rotation.x=lerp(-1.2,.35,k);leo.body.rotation.x=.06*Math.sin(t*11);light(key,'#ffc27a',26,-.6,2.6,-2,2.6,1,0);light(pB,'#6f8cff',6,-1.5,2,1.8);pA.color.set('#ffb060');pA.intensity=5;pA.position.set(2,1.4,-2);shake=.012+.09*Math.exp(-Math.max(0,t-.22)*7)*(t>.22);C(-.6,1.5,.75,2.7,1.2,-.05,56,t)}],
[20.45,(t,d)=>{base(bd);leo.g.visible=true;leo.at(2.5,0,0,-Math.PI/2);leo.mood('calma');leo.body.rotation.x=.04*Math.sin(t*7);leo.head.rotation.x=.12-.12*es(t);light(key,'#ffc27a',20,.4,2.2,-1.6,2.6,1.4,0);light(pB,'#6f8cff',5,.6,1.6,1.7);C(lerp(.45,.65,t/d),1.42,.35,2.5,1.4,0,44,t)}],
[s(8)-.15,(t,d)=>{base(st);vec.g.visible=true;vec.at(-3,.07,.4,-Math.PI/2);vec.lamp.visible=true;vec.aL.rotation.x=-1.7+.12*Math.sin(t*9);vec.aR.rotation.x=-.2;vec.head.rotation.x=-.45;vec.mood('grito');light(pA,'#ff9d40',13,-4.3,2.4,.9);C(lerp(-8.4,-8.0,t/d),5.2,.1,-2.6,.9,.4,46,t,.02)}],
[s(9)-.08,(t,d)=>{base(st);vec.g.visible=true;vec.at(-3,.07,.4,-Math.PI/2);vec.lamp.visible=true;vec.aL.rotation.x=-1.5+.1*Math.sin(t*8);vec.head.rotation.x=-.25+.06*Math.sin(t*13);vec.head.rotation.y=.08*Math.sin(t*6);vec.mood(Math.sin(t*17)>-.45?'grito':'miedo');light(pA,'#ff9d40',16,-4.4,1.6,1.3);light(pB,'#6f8cff',10,-2,3,-1.2);shake=.018;C(lerp(-5.9,-4.75,es(t/d)),1.75,.55,-3,1.82,.4,44,t,-.05)}],
[s(10)-.3,(t,d)=>{base(bd);const k=es(t/1.9),z=lerp(-.3,-1.5,k),blk=t>4.05;leo.g.visible=ref.g.visible=true;leo.at(0,0,z,Math.PI);leo.walk(t,.28*(1-k),7);ref.at(0,0,-5.8-z,0);ref.walk(t,-.28*(1-k),7);const r=t>1.75;ref.mood(t>2.55?'sonrisa':'calma');ref.red.visible=r;ref.head.rotation.z=t>2.55?-.2*es((t-2.55)/.7):0;light(key,'#ffc27a',r?2.5:18,1.6,2.6,.6,0,1.2,-3);light(pB,'#7f98ff',r?1.6:7,.7,2.0,-3.6);if(r)light(pA,'#ff1505',.5,0,1.45,-3.35);hemi.intensity=r?.12:.3;shake=r?.02:.008;const q=es((t-1.75)/2.1);C(lerp(1.05,.95,k)*(1-q),lerp(1.75,1.62,k),lerp(lerp(2.1,.45,k),-1.95,q),0,lerp(1.4,1.46,q),-4.3,46,t);if(q>.35)leo.g.visible=false;if(blk){for(const g of[st,bs,bd,leo.g,ref.g])g.visible=false;S.background=new T.Color('#000')}}],
];
window.STARTS=shots.map(x=>x[0]);window.DUR=TL.dur;
// ---------- subtítulos y acabado
const caps=[];const RED={test:w=>TL.rojas.some(r=>w.includes(r))};
L.forEach((l,i)=>{const w=l.text.split(' '),tot=l.text.length;let c=[],p=0,st0=0;w.forEach((x,j)=>{c.push(x);p+=x.length+1;if(c.length>=3&&w.length-j-1!==1||/[,.!]$/.test(x)||j==w.length-1){caps.push({t:c,a:l.s+(l.e-l.s)*st0/tot,b:l.s+(l.e-l.s)*p/tot+(j==w.length-1?.2:0),n:l.personaje});c=[];st0=p}})});window.CAPS=caps;
const o=document.getElementById('o'),g=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sg=sm.getContext('2d');
const vg=document.createElement('canvas');vg.width=W;vg.height=H;{const q=vg.getContext('2d'),r=q.createRadialGradient(W/2,H*.47,H*.24,W/2,H/2,H*.62);r.addColorStop(0,'rgba(0,0,8,0)');r.addColorStop(1,'rgba(0,0,8,.72)');q.fillStyle=r;q.fillRect(0,0,W,H)}
window.draw=(t)=>{let i=shots.length-1;while(shots[i][0]>t+1e-4)i--;const a=shots[i][0],b=shots[i+1]?.[0]??TL.dur;shots[i][1](t-a,b-a);R.render(S,cam);
 g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 sg.filter='blur(4px)';sg.drawImage(R.domElement,0,0,135,240);g.globalCompositeOperation='screen';g.globalAlpha=.38;g.imageSmoothingQuality='high';g.drawImage(sm,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(vg,0,0);
 const c=caps.find(c=>t>=c.a&&t<c.b);if(c){const k=cl((t-c.a)/.1),z=lerp(.8,1,1-(1-k)*(1-k));g.save();g.translate(W/2,H*.665);g.scale(z,z);g.textBaseline='middle';g.lineJoin='round';let fs=92;g.font=fs+'px P';const sp=24;const lines=[c.t];const wd=l=>l.reduce((s,x)=>s+g.measureText(x.toUpperCase()).width+sp,-sp);if(wd(c.t)>900&&c.t.length>1){let best=1,bv=1e9;for(let j=1;j<c.t.length;j++){const v=Math.max(wd(c.t.slice(0,j)),wd(c.t.slice(j)));if(v<bv){bv=v;best=j}}lines.splice(0,1,c.t.slice(0,best),c.t.slice(best))}
  lines.forEach((l,j)=>{let x=-wd(l)/2,y=(j-(lines.length-1)/2)*108;for(const w of l){const u=w.toUpperCase();g.lineWidth=22;g.strokeStyle='#000';g.strokeText(u,x,y);g.fillStyle=RED.test(w)?'#ff3b30':c.n?'#ffc36b':'#fff';g.fillText(u,x,y);x+=g.measureText(u).width+sp}});g.restore()}
 if(t<.12){g.fillStyle=`rgba(0,0,0,${1-t/.12})`;g.fillRect(0,0,W,H)}};
window.ready=true;
