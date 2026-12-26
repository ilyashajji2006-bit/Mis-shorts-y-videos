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
// ---------- protagonista original: Nico (sudadera mostaza, auriculares turquesa)
const face=mood=>tex(256,256,(g)=>{const skin='#c98d63',ink='#1d1420';g.fillStyle=skin;g.fillRect(0,0,256,256);g.fillStyle='rgba(190,80,60,.28)';g.fillRect(28,150,38,20);g.fillRect(190,150,38,20);
  const shut=mood=='cerrados'||mood=='risa',big=mood=='miedo'||mood=='grito';
  for(const x of[76,180]){const k=x<128?-1:1;
    if(shut){g.fillStyle=ink;if(mood=='risa'){g.save();g.translate(x,112);for(const q of[-1,1]){g.save();g.rotate(q*.5);g.fillRect(q<0?-26:0,-4,26,10);g.restore()}g.restore()}else{g.fillRect(x-24,112,48,9);g.fillRect(x-26,104,8,12);g.fillRect(x+18,104,8,12)}}
    else{const h=big?66:mood=='plano'?30:46;g.fillStyle='#fff';g.fillRect(x-24,114-h/2,48,h);g.fillStyle=ink;const q=big?18:26,qy=mood=='plano'?122:114;g.fillRect(x-q/2,qy-q/2,q,mood=='plano'?16:q);if(mood=='plano'){g.fillStyle='#b57a52';g.fillRect(x-26,92,52,12)}else{g.fillStyle='#fff';g.fillRect(x-q/2+3,qy-q/2+3,6,6)}}
    g.save();g.translate(x,mood=='plano'?84:big?66:shut?80:78);g.rotate(k*(big?.28:mood=='firme'?-.34:mood=='cerrados'?-.28:mood=='risa'?.12:0));g.fillStyle='#17121c';g.fillRect(-29,-7,58,14);g.restore()}
  g.fillStyle='#4a1a1c';
  if(mood=='grito'){g.fillRect(86,168,84,70);g.fillStyle='#f5efe4';g.fillRect(94,168,68,13);g.fillStyle='#b8474a';g.fillRect(104,216,48,22)}
  else if(mood=='risa'){g.fillRect(72,168,112,44);g.fillStyle='#f5efe4';g.fillRect(80,168,96,14);g.fillStyle='#b8474a';g.fillRect(100,196,56,16)}
  else if(mood=='miedo')g.fillRect(108,182,40,26);
  else if(mood=='cerrados'){for(let i=0;i<5;i++)g.fillRect(88+i*16,186+(i%2)*7,16,9)}
  else if(mood=='plano'||mood=='firme')g.fillRect(96,190,64,8);else{g.fillRect(96,186,60,9);g.fillRect(152,179,10,10)}});
const faces={};for(const m of['firme','normal','miedo','grito','risa','cerrados','plano'])faces[m]=new T.MeshLambertMaterial({map:face(m)});
const phoneMesh=()=>{const p=new T.Group();box(p,.15,.28,.03,'#15151c');const q=new T.Mesh(new T.PlaneGeometry(.125,.245),new T.MeshBasicMaterial({map:tex(64,128,(g)=>{const l=g.createLinearGradient(0,0,64,128);l.addColorStop(0,'#58d6ff');l.addColorStop(1,'#7a5cff');g.fillStyle=l;g.fillRect(0,0,64,128);g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<4;i++)g.fillRect(i%2?22:8,18+i*24,34,14)}),fog:false}));q.position.z=.017;p.add(q);return p};
const persona=(top,dk,leg,hair,tq,hp=true)=>{const g=new T.Group(),skin='#c98d63';const body=new T.Group();body.position.y=.62;g.add(body);
  box(body,.62,.68,.34,top,0,.34,0);box(body,.42,.2,.08,dk,0,.17,.19);box(body,.64,.08,.36,dk,0,.04,0);box(body,.5,.17,.22,dk,0,.65,-.17);for(const x of[-.09,.09])box(body,.025,.2,.02,'#fff4dc',x,.52,.18);
  const head=new T.Group();head.position.y=.7;body.add(head);box(head,.5,.5,.48,skin,0,.27,0);const f=new T.Mesh(new T.PlaneGeometry(.5,.5),faces.normal);f.position.set(0,.27,.2415);head.add(f);
  box(head,.55,.15,.53,hair,0,.56,-.01);box(head,.55,.44,.12,hair,0,.36,-.23);for(const x of[-.265,.265])box(head,.06,.2,.34,hair,x,.45,-.06);
  for(const[x,y,z,r]of[[-.18,.6,.2,.35],[-.02,.62,.23,.2],[.15,.61,.21,-.3],[-.12,.67,.02,.3],[.12,.67,-.04,-.25],[0,.66,-.18,.5]]){const b=box(head,.2,.13,.18,hair,x,y,z);b.rotation.set(r*.6,r,r)}
  if(hp){box(head,.66,.06,.1,tq,0,.7,-.02);for(const x of[-.32,.32]){box(head,.05,.42,.09,tq,x,.5,-.02);box(head,.09,.24,.22,tq,x,.27,-.02);box(head,.03,.15,.13,'#0c5f58',x+Math.sign(x)*.055,.27,-.02)}}
  const limb=(x,y,p,w,h,c,c2)=>{const a=new T.Group();a.position.set(x,y,0);p.add(a);box(a,w,h*.75,w*1.15,c,0,-h*.375,0);box(a,w*.98,h*.25,w*1.13,c2,0,-h*.875,0);return a};
  const aL=limb(.41,.64,body,.2,.66,top,skin),aR=limb(-.41,.64,body,.2,.66,top,skin),lL=limb(.16,.62,g,.27,.62,leg,'#f3f0ea'),lR=limb(-.16,.62,g,.27,.62,leg,'#f3f0ea');
  const ph=phoneMesh();ph.position.set(.06,-.66,.16);ph.rotation.set(1.9,Math.PI,0);aR.add(ph);
  const P={g,body,head,aL,aR,lL,lR,ph,mood:m=>f.material=faces[m],
   walk(t,a=.6,sp=8){const q=Math.sin(t*sp)*a;aL.rotation.x=q;aR.rotation.x=-q;lL.rotation.x=-q;lR.rotation.x=q;body.position.y=.62+Math.abs(Math.cos(t*sp))*.05*a},
   idle(t){for(const a of[aL,aR,lL,lR])a.rotation.set(0,0,0);aL.rotation.z=.05+.02*Math.sin(t*2);aR.rotation.z=-aL.rotation.z;body.rotation.set(0,0,0);body.position.set(0,.62+.008*Math.sin(t*3),0);head.rotation.set(0,0,0);head.position.y=.7},
   hold(){aR.rotation.set(-1.15,0,.42);aL.rotation.set(-1.15,0,-.42);head.rotation.x=.3},
   dance(t){const w=t*Math.PI*2*1.07,q=Math.sin(w),k=Math.abs(Math.sin(w));body.rotation.z=.14*q;body.rotation.y=.3*q;body.position.x=.1*q;body.position.y=.55+.08*k;head.rotation.z=-.2*q;head.rotation.x=.12*Math.cos(w*2);
     const m=Math.floor(t*1.07)%2;if(m){aL.rotation.set(-2.6-.35*q,0,.35);aR.rotation.set(-2.6+.35*q,0,-.35)}else{aL.rotation.set(-.9,0,q>0?1.5:.5);aR.rotation.set(-.9,0,q>0?-.5:-1.5)}lL.rotation.z=.12+.16*q;lR.rotation.z=-.12+.16*q;lL.rotation.x=-.5*Math.max(0,q);lR.rotation.x=-.5*Math.max(0,-q)},
   at(x,y,z,r){g.position.set(x,y,z);g.rotation.y=r}};S.add(g);return P};
const nico=persona('#e8a317','#c98508','#28304f','#17121c','#19c4b2'),chico=persona('#b5483c','#8c332a','#3a3a40','#6b3d22','#fff',false);
const phone=phoneMesh();S.add(phone);
// silueta del pasillo
const som=(()=>{const g=new T.Group(),k='#040406';box(g,.46,1.15,.26,k,0,1.75,0);box(g,.16,1.3,.18,k,-.14,.62,0);box(g,.16,1.3,.18,k,.14,.62,0);const h=new T.Group();h.position.set(0,2.36,0);g.add(h);box(h,.38,.46,.34,k,0,.2,0);
  const ey=new T.Group();h.add(ey);for(const x of[-.09,.09]){const e=new T.Mesh(new T.BoxGeometry(.075,.075,.02),new T.MeshBasicMaterial({color:'#ffffff',fog:false,toneMapped:false}));e.position.set(x,.24,.18);ey.add(e);halo(ey,'#bcd4ff',.34,x,.24,.2,.5)}
  const arms=[-1,1].map(d=>{const a=new T.Group();a.position.set(d*.3,2.25,0);g.add(a);box(a,.12,1.75,.12,k,0,-.85,0);for(let i=-1;i<2;i++)box(a,.03,.34,.03,k,i*.045,-1.85,0);return a});const hp=new T.Group();h.add(hp);box(hp,.5,.06,.1,'#19c4b2',0,.47,0);for(const x of[-.24,.24]){box(hp,.05,.3,.09,'#19c4b2',x,.33,0);box(hp,.09,.24,.2,'#19c4b2',x,.2,0)}S.add(g);return{g,h,ey,arms,hp}})();
const fing=new T.Group();S.add(fing);for(let i=0;i<4;i++){box(fing,.34,.055,.06,'#040406',-.12,-i*.12,0);box(fing,.06,.055,.2,'#040406',-.28,-i*.12,-.1)}
// ---------- decorados: cabina (z -1.5..1.5) y pasillo (z 1.7..20)
const cab=new T.Group(),hall=new T.Group();S.add(cab,hall);const brass='#c08f3c';
const RTT=new T.WebGLRenderTarget(720,960,{type:T.HalfFloatType,samples:4}),tcam=new T.PerspectiveCamera(80,.75,.05,60);
const scr=new T.ShaderMaterial({uniforms:{m:{value:RTT.texture},t:{value:0},gl:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 u;uniform sampler2D m;uniform float t,gl;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
 void main(){vec2 p=u;float r=h(vec2(floor(p.y*24.),floor(t*15.)));p.x+=(r-.5)*.16*gl*step(.55,r);vec3 c=vec3(texture2D(m,p+vec2(.0025+.02*gl,0)).r,texture2D(m,p).g,texture2D(m,p-vec2(.0025+.02*gl,0)).b);
 c=c*2.1/(1.+c*1.25);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l)*vec3(.72,1.05,1.08),c,.5)+vec3(.012,.035,.045);
 c*=.9+.1*sin(p.y*760.);c*=1.+.07*sin((p.y+t*.23)*9.);c+=(h(floor(p*vec2(240.,320.))+floor(t*30.))-.5)*(.07+.25*gl);vec2 v=u-.5;c*=1.-1.1*dot(v,v);
 if(length((u-vec2(.1,.925))*vec2(.75,1.))<.017&&fract(t*1.1)<.6)c=vec3(1.,.05,.03);gl_FragColor=vec4(pow(max(c,0.),vec3(1.1)),1.);
 #include <colorspace_fragment>
 }`});
const screen=new T.Mesh(new T.PlaneGeometry(.95,1.27),scr);
const dL=new T.Group(),dR=new T.Group();let clight,panelLit;const btn=[];
{ const wall='#2a5a66',w2='#1f4650';box(cab,2.8,.2,3.2,'#2b2230',0,-.1,0);for(let i=0;i<5;i++)for(let j=0;j<6;j++)if((i+j)%2)box(cab,.52,.01,.5,'#8d7f73',-1.04+i*.52,.004,-1.25+j*.5);
  box(cab,2.8,.2,3.2,'#39313c',0,3.1,0);clight=box(cab,1.5,.05,1.7,new T.MeshBasicMaterial({color:'#fff1d0',fog:false}),0,2.985,0);box(cab,1.66,.04,1.86,brass,0,2.995,0);
  box(cab,2.8,3.2,.2,wall,0,1.5,-1.6);for(const d of[-1,1]){box(cab,.2,3.2,3.2,wall,d*1.4,1.5,0);for(const z of[-1,0,1])box(cab,.04,1.5,.82,w2,d*1.29,1.95,z);box(cab,.05,.8,3,'#5b3a2a',d*1.29,.45,0);box(cab,.07,.06,3,brass,d*1.27,.9,0);box(cab,.06,.06,2.6,brass,d*1.2,1.12,0)}
  box(cab,2.6,.8,.05,'#5b3a2a',0,.45,-1.48);box(cab,2.6,.06,.07,brass,0,.9,-1.46);
  box(cab,1.13,1.45,.07,'#0b0c10',0,1.95,-1.48);for(const x of[-.55,.55])box(cab,.035,1.47,.09,brass,x,1.95,-1.47);for(const y of[1.225,2.675])box(cab,1.13,.035,.09,brass,0,y,-1.47);screen.position.set(0,1.95,-1.438);cab.add(screen);
  box(cab,.2,.12,.14,'#101116',0,2.82,-1.42);box(cab,.08,.08,.05,'#30343c',0,2.8,-1.34);
  for(const z of[1.46,1.66]){const c=z<1.5?wall:'#8f5f38',W2=z<1.5?.62:1.0;for(const d of[-1,1])box(cab,W2,3.2,.06,c,d*(.75+W2/2),1.5,z);box(cab,1.5,.7,.06,c,0,2.75,z)}
  for(const d of[-1,1])box(cab,.09,2.45,.34,brass,d*.77,1.2,1.58);box(cab,1.63,.09,.34,brass,0,2.42,1.58);
  for(const[D,d]of[[dL,-1],[dR,1]]){cab.add(D);box(D,.75,2.4,.05,'#a9adb3',d*.375,1.2,1.56);box(D,.5,1.9,.02,'#8c9197',d*.375,1.25,1.528);box(D,.5,1.9,.02,'#8c9197',d*.375,1.25,1.592);box(D,.02,2.4,.06,'#5d6166',d*.01,1.2,1.56)}
  box(cab,.04,1.0,.34,brass,1.26,1.5,1.18);for(let i=0;i<8;i++){const m=new T.MeshBasicMaterial({color:'#6b5a38'});btn.push(m);const b=box(cab,.03,.075,.075,m,1.235,1.17+(i>>1)*.2,1.1+(i%2)*.16)}}
const LZ=[3.6,7.2,10.8,14.4,18],lampM=[],lampL=[],lampH=[];
{ box(hall,3.8,.2,19,'#4a3222',0,-.1,11.2);box(hall,1.9,.015,18.2,'#8e2430',0,.006,10.9);for(const x of[-.9,.9])box(hall,.07,.02,18.2,'#d9a441',x,.008,10.9);box(hall,3.8,.2,19,'#6e5a4c',0,3.1,11.2);
  for(const d of[-1,1]){box(hall,.2,3.2,19,'#b98355',d*1.85,1.5,11.2);box(hall,.06,1.0,19,'#5c3526',d*1.74,.5,11.2);box(hall,.09,.07,19,'#3f2219',d*1.73,1.03,11.2);
    for(let i=0;i<5;i++){const z=4.1+i*3.6;box(hall,.12,2.35,1.25,'#3f2219',d*1.72,1.17,z);box(hall,.14,2.2,1.05,i%2?'#2f6a63':'#7a3b2a',d*1.71,1.1,z);box(hall,.15,.8,.7,i%2?'#28574f':'#682f22',d*1.71,1.6,z);box(hall,.15,.6,.7,i%2?'#28574f':'#682f22',d*1.71,.6,z);box(hall,.18,.09,.09,'#e0b54a',d*1.7,1.05,z-.4);
      if(i<4){box(hall,.05,.7,.55,'#d9b25a',d*1.73,1.85,z+1.8);box(hall,.06,.58,.43,['#35587a','#7a5d8a','#4d7a55','#a5573f'][(i+(d>0?2:0))%4],d*1.725,1.85,z+1.8)}}}
  box(hall,3.8,3.2,.2,'#7d5536',0,1.5,20.2);
  for(const[x,z]of[[1.35,2.45],[-1.35,9.5]]){box(hall,.42,.5,.42,'#d8cfc0',x,.25,z);for(let i=0;i<9;i++){const l=box(hall,.12,.75,.05,i%2?'#2f8a55':'#237045',x+Math.cos(i*.7)*.12,.85,z+Math.sin(i*.7)*.12);l.rotation.set(Math.sin(i*.7)*.45,i,-Math.cos(i*.7)*.45)}}
  for(const z of LZ){const m=new T.MeshBasicMaterial({color:'#ffe2a8',fog:false});lampM.push(m);box(hall,.5,.1,.5,brass,0,2.96,z);const b=box(hall,.38,.16,.38,m,0,2.86,z);b.castShadow=false;lampH.push(halo(hall,'#ffb860',2,0,2.8,z,.45));const l=new T.PointLight('#ffc27a',0,7.5,1.3);l.position.set(0,2.55,z);S.add(l);lampL.push(l)}}

const hole=box(cab,1.5,.03,1.7,new T.MeshBasicMaterial({color:'#000'}),0,2.965,0);hole.castShadow=hole.receiveShadow=false;
const off=new T.Mesh(new T.PlaneGeometry(.95,1.27),new T.MeshBasicMaterial({color:'#07090c'}));off.position.set(0,1.95,-1.434);cab.add(off);
const crack=new T.Group();crack.position.set(.02,1.86,-1.428);cab.add(crack);for(let i=0;i<11;i++){const a=i*.571+rnd()*.3;let x=0,y=0,q=a;for(let j=0;j<3;j++){const l=.08+rnd()*.09,m=new T.Mesh(new T.PlaneGeometry(l,.009-.002*j),new T.MeshBasicMaterial({color:'#dff4ff'}));q+=(rnd()-.5)*.7;m.position.set(x+Math.cos(q)*l/2,y+Math.sin(q)*l/2,0);m.rotation.z=q;crack.add(m);x+=Math.cos(q)*l;y+=Math.sin(q)*l}}
const room=new T.Group();S.add(room);let tele;
{ const Z=-30,w='#5b4a7a';box(room,5.4,.2,6,'#6b4a33',0,-.1,Z);for(let i=0;i<9;i++)box(room,.03,.01,6,'#4e3525',-2.4+i*.6,.005,Z);box(room,5.4,.2,6,'#3b3350',0,3.1,Z);box(room,5.4,3.2,.2,w,0,1.5,Z-2.7);box(room,5.4,3.2,.2,w,0,1.5,Z+3);for(const d of[-1,1])box(room,.2,3.2,6,w,d*2.7,1.5,Z);
  box(room,2.6,.02,2,'#c46a3a',0,.01,Z-.6);box(room,2.3,.5,.5,'#4a2f22',0,.25,Z-2.3);box(room,2.26,1.56,.08,'#0b0c10',0,1.4,Z-2.52);tele=new T.Mesh(new T.PlaneGeometry(2.1,1.4),scr);tele.position.set(0,1.4,Z-2.47);room.add(tele);
  box(room,2,.42,.8,'#2f7a74',0,.25,Z+.5);box(room,2,.75,.25,'#27655f',0,.6,Z+.95);for(const d of[-1,1])box(room,.25,.6,.95,'#27655f',d*1.1,.4,Z+.55);
  box(room,.5,.55,.5,'#4a2f22',-1.75,.27,Z+.7);box(room,.1,.35,.1,'#ddd',-1.75,.72,Z+.7);box(room,.4,.32,.4,glow('#ffcf80'),-1.75,1.02,Z+.7);halo(room,'#ff9a40',1.8,-1.75,1.02,Z+.7,.45);
  for(const[x,c]of[[-1.75,'#d9843a'],[1.8,'#3f8f86']]){box(room,.7,.9,.03,c,x,1.75,Z-2.58);box(room,.36,.36,.02,'#e8dfc8',x,1.8,Z-2.56)}
  box(room,1.5,1.5,.04,'#1a2348',1.4,1.8,Z+2.88);box(room,1.6,.08,.08,'#d8cfc0',1.4,1.05,Z+2.86);box(room,1.6,.08,.08,'#d8cfc0',1.4,2.55,Z+2.86)}
// luces
const hemi=new T.HemisphereLight('#7f95d8','#1b2030',1),key=new T.SpotLight('#fff',0,40,.7,.6,1.3),pA=new T.PointLight('#fff',0,18,1.4),pB=new T.PointLight('#fff',0,14,1.4),moon=new T.DirectionalLight('#8ea6ff',0);
key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.002;key.shadow.normalBias=.03;moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:90});moon.shadow.bias=-.0015;moon.shadow.normalBias=.04;S.add(hemi,key,key.target,pA,pB,moon,moon.target);
const light=(l,c,i,x,y,z,tx,ty,tz)=>{l.color.set(c);l.intensity=i;l.position.set(x,y,z);if(tx!==undefined){l.target.position.set(tx,ty,tz);l.target.updateMatrixWorld()}};
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),es=t=>{t=cl(t);return t*t*(3-2*t)};
let shake=0;const C=(x,y,z,tx,ty,tz,f,t,roll=0)=>{const n=(k)=>Math.sin(t*k*7.3+k)*.6+Math.sin(t*k*13.1)*.4;cam.fov=f;cam.position.set(x+n(1)*shake,y+n(1.3)*shake,z);cam.lookAt(tx+n(.8)*shake,ty+n(1.1)*shake,tz);cam.rotateZ(roll);cam.updateProjectionMatrix()};
// lamps(a): intensidad 0..1 de cada lámpara del pasillo. cabLight(k): luz de la cabina
const lamps=(...a)=>LZ.forEach((_,i)=>{const k=a[i]??0;lampL[i].intensity=11*k;lampM[i].color.set('#ffe2a8').multiplyScalar(.05+.95*k);lampH[i].material.opacity=.45*k});
const cabLight=(k,c='#ffe9c4')=>{light(key,c,24*k,0,2.93,.15,0,0,.1);key.angle=1.15;light(pA,c,3.2*k,0,2.3,.5);clight.material.color.set('#fff1d0').multiplyScalar(.04+.96*k)};
const doors=k=>{dL.position.x=-.74*k;dR.position.x=.74*k};
function base(){nico.g.visible=true;nico.idle(0);nico.mood('normal');nico.ph.visible=false;nico.g.rotation.set(0,0,0);som.hp.visible=chico.g.visible=room.visible=hole.visible=off.visible=crack.visible=false;tele.visible=true;tcam.aspect=.75;tcam.fov=80;clight.position.x=0;som.arms.forEach(a=>a.visible=true);som.g.rotation.set(0,0,0);chico.idle(0);phone.visible=som.g.visible=fing.visible=false;som.h.rotation.set(0,0,0);som.arms.forEach((a,i)=>a.rotation.set(0,0,i?.05:-.05));hall.visible=false;for(const l of[key,pA,pB])l.intensity=0;lamps();doors(0);shake=.01;scr.uniforms.gl.value=0;S.background=new T.Color('#000');hemi.color.set('#b9c4e8');hemi.intensity=.45;btn.forEach((b,i)=>b.color.set(i==5?'#ffd257':'#8a7446'));cabLight(1);light(pB,'#7fe6ff',2.2,0,1.9,-.95)}
const open=(...a)=>{hall.visible=true;doors(1);lamps(...a)};
const s=i=>L[i].s,e=i=>L[i].e,PI=Math.PI,SX=-.42,SZ=-.05;
const stand=(t)=>{nico.at(SX,0,SZ,PI);nico.idle(t);nico.head.rotation.x=-.12};
const drop=(t,x,z)=>{phone.visible=t>0;phone.scale.setScalar(1);const T1=.42,y=t<T1?1.05-5.7*t*t:.03+Math.max(0,.42*Math.sin(Math.min(1,(t-T1)/.3)*PI)*.45);phone.position.set(x+.25*cl(t/.7),y,z-.12*cl(t/.7));const q=cl(t/.72);phone.rotation.set(-1.571*q-6.283*q,.6*q,.5*(1-q))};
const close=(z0,z1,k,t,x=0,r=0)=>C(x,1.95,lerp(z0,z1,k),x*.4,1.93,-1.45,50,t,r);
const F=s(3)+1.2,DO=s(9)-.38;
const sombra=(x,z,r,y=0)=>{som.g.visible=true;som.g.position.set(x,y,z);som.g.rotation.set(0,r,0)};
const gris=k=>{cabLight(k);light(pB,'#8fb4ff',2.6,.8,2.2,1.1);hemi.intensity=.5};
const casa=()=>{base();cab.visible=clight.visible=false;room.visible=true;hemi.intensity=.4;light(key,'#ffbf78',14,1.6,2.7,-28.6,-.2,.6,-30.2);key.angle=1;light(pA,'#ffb060',3,-1.7,1.5,-29);light(pB,'#c4dcff',3,.5,1.5,-31.7)};
const sofa=()=>{nico.at(0,-.08,-29.55,PI);nico.lL.rotation.x=nico.lR.rotation.x=-1.45;nico.aL.rotation.x=nico.aR.rotation.x=-.75};
const tv=t=>{base();open(1,1,1,1,1);tcam.aspect=1.5;tcam.fov=62;const z=lerp(5.2,.1,cl(t/1.5));if(z>.15){nico.at(0,0,z,PI);nico.walk(t,.5,8)}else{nico.at(0,0,.1,PI);nico.idle(t)}nico.mood('plano');nico.head.rotation.x=-.3};
const golpe=s(6)+.52;
const shots=[
[0,(t,d)=>{base();gris(.45);nico.g.visible=false;sombra(0,.05,0);som.h.rotation.x=.1;som.h.rotation.z=.3*es(t/d);som.arms.forEach((a,i)=>a.rotation.set(-.4*es(t/.9),0,i?.3:-.3));C(.1,1.95,lerp(1.2,1.42,t/d),0,2.25,0,58,t)}],
[s(0)+1.35,(t,d)=>{base();gris(.6);nico.at(-.32,0,.1,PI/2-.55);nico.mood(t<.55?'miedo':'normal');nico.head.rotation.x=-.18;sombra(.5,-.45,-.5,-.35);som.h.rotation.x=.2;C(.02,1.6,lerp(1.44,1.36,t/d),.05,1.66,0,74,t)}],
[s(1)-.12,(t,d)=>{base();nico.g.visible=false;close(.25,.02,t/d,t,.12,.02);scr.uniforms.gl.value=t<.12?.8:0},t=>{base();nico.at(.12,0,.1,PI);nico.hold();nico.ph.visible=t<.45;nico.head.rotation.x=.05;nico.mood(t<.45?'normal':'grito');drop((t-.45)*.9,-.62,.1);phone.scale.setScalar(1.6);phone.rotation.set(-1.15-.42*cl(t-.45),0,.4+4*cl((t-.45)/.9));if(t>.5){nico.aL.rotation.set(-1.5,0,.5);nico.aR.rotation.set(-1.5,0,-.5)}}],
[s(1)+1.4,(t,d)=>{base();nico.at(0,0,-.1,0);nico.mood(t>.2?'grito':'miedo');nico.hold();nico.ph.visible=t<.1;nico.head.rotation.x=.42;if(t>.1){nico.aL.rotation.set(-1.3,0,.45);nico.aR.rotation.set(-1.3,0,-.45)}drop(t-.1,0,.45);light(pB,'#ffe0b0',5,.4,.8,1.3);C(.42,.16,1.42,.02,.92,0,66,t,-.05)}],
[s(2)-.12,(t,d)=>{base();nico.g.visible=false;scr.uniforms.gl.value=t<.12?.8:0;close(.3,.05,t/d,t,-.1,-.02)},t=>{base();nico.at(0,0,.15,PI);nico.dance(t);nico.mood('risa');nico.head.rotation.x-=.3}],
[s(2)+1.02,(t,d)=>{base();nico.at(0,0,-.35,0);nico.dance(t+.3);nico.mood('plano');const b=Math.floor(t*2.14);cabLight(.55,['#ff5fa8','#5fd0ff','#ffd24a','#8dff7a'][b%4]);light(pB,['#5fd0ff','#ffd24a','#ff5fa8','#b07aff'][b%4],9,.9*(b%2?1:-1),1.4,.9);C(lerp(-.2,.2,t/d),1.05,1.44,0,1.12,-.35,72,t,.04*Math.sin(t*6.7))}],
[s(3)-.15,(t,d)=>{base();gris(.75);nico.at(-.5,0,-.05,PI);nico.head.rotation.x=-.12;nico.aR.rotation.z=nico.aL.rotation.z=.05;const u=es((t-.75)/.35);nico.aL.rotation.set(-1.9*u,0,.1);const k=es(t/d);C(lerp(.3,.34,k),1.84,lerp(1.44,1.12,k),lerp(-.16,-.1,k),1.8,-1.45,lerp(68,62,k),t)},t=>{base();nico.at(-.05,0,.1,PI);nico.idle(t);nico.head.rotation.x=-.35;nico.mood('plano');nico.aR.rotation.set(-2.7*es((t-.35)/.35),0,-.2)}],
[s(3)+1.6,(t,d)=>{base();gris(.4);nico.g.visible=false;scr.uniforms.gl.value=t<.12?.8:.05;close(0,-.45,es(t/d),t,0,.04)},t=>{base();cabLight(.8);nico.at(0,0,-.1,PI);nico.mood('plano');nico.head.rotation.x=-.5;nico.aR.rotation.set(-1.95,0,.18)}],
[s(4)-.15,(t,d)=>{base();gris(.4);nico.g.visible=false;scr.uniforms.gl.value=t<.45?.25:t<.62?.95:.05;close(.35,-.3,es(t/d),t,0,-.04)},t=>{base();cabLight(.9);if(t<.55){nico.at(0,0,.1,PI);nico.mood('risa');nico.head.rotation.x=-.4}else{nico.g.visible=false;sombra(0,.35,PI);som.hp.visible=true;som.h.rotation.x=.3;som.h.rotation.z=.25*es((t-.9)/.8)}}],
[s(4)+1.62,(t,d)=>{base();gris(.75);nico.at(0,0,0,PI);nico.mood('miedo');nico.head.rotation.x=-.05;nico.aL.rotation.set(-2.75*es(t/.35),0,.06);nico.aR.rotation.set(-2.75*es(t/.35),0,-.06);light(pB,'#cfe0ff',3,-.4,1.8,-1.0);C(0,1.62,lerp(-1.4,-1.2,t/d),0,1.5,0,56,t,.03)}],
[s(5)-.12,(t,d)=>{base();gris(.7);nico.at(0,0,.05,PI);nico.mood(t<.75?'miedo':'firme');nico.head.rotation.x=.12-.14*es((t-.6)/.4);light(pB,'#ffd8a8',4,-.6,1.7,-.8);C(lerp(.2,0,t/d),1.6,lerp(-1.38,-1.02,es(t/d)),0,1.52,0,52,t,-.03)}],
[s(6)-.12,(t,d)=>{base();gris(.8);nico.at(0,0,.55,PI);nico.mood('grito');const k=es((t-.25)/.18);nico.aR.rotation.set(lerp(-3.4,-1.2,k),0,-.1);nico.aL.rotation.x=-.7;nico.body.rotation.x=lerp(-.18,.3,k);nico.body.rotation.y=lerp(-.4,.3,k);nico.head.rotation.x=-.1;nico.ph.visible=t<.32;const u=(t-.32)/.26;phone.visible=u>0;phone.position.set(lerp(-.25,-.02,u),lerp(1.9,1.78,u),lerp(-.1,-1.2,u));phone.rotation.set(u*7,u*4,u*3);light(pB,'#ffe0b0',4,.5,1.8,-.8);C(.05,1.75,-1.36,0,1.45,.5,66,t)}],
[golpe,(t,d)=>{base();nico.g.visible=false;const f=t<.62?(Math.sin(t*60)>0?1:.45):0;cabLight(.7*f);hemi.intensity=.5*f+.03;shake=.05*Math.exp(-t*5)+.01;scr.uniforms.gl.value=1;crack.visible=true;off.visible=t>.3;crack.scale.setScalar(Math.min(1,.3+t*8));phone.visible=true;const y=1.8-4*t*t;phone.position.set(.05,Math.max(.05,y),-1.3+.5*t);phone.rotation.set(t*9,t*5,1);if(t<.3)light(pB,'#bff0ff',9,0,1.9,-1.0);C(.1,1.85,.1,0,1.9,-1.45,52,t,.05)},t=>{base();sombra(0,.35,PI);som.hp.visible=true;nico.g.visible=false}],
[s(7)-.1,(t,d)=>{base();const k=es((t-.85)/.6);open(1,1,1,1,1);doors(k);lamps(...[1,1,1,1,1].map(x=>x*cl((t-.8)*4)));cabLight(.02+.5*es((t-1.2)/.5));hemi.intensity=.06+.4*k;pB.intensity=0;off.visible=crack.visible=true;nico.at(-.35,0,.2,0);nico.head.rotation.x=-.05;C(.3,1.65,-1.35,-.02,1.45,4,60,t)}],
[s(8)-.15,(t,d)=>{base();open(1,1,1,1,1);off.visible=crack.visible=true;const b=t>.85;nico.at(-.55,0,.55,PI/2-.2);nico.mood(b?'miedo':'normal');nico.head.rotation.y=.2;chico.g.visible=true;chico.at(.5,0,.1,-.35);chico.idle(t);chico.mood(t<1.3?'normal':'risa');chico.head.rotation.x=t<.9?.25*(1-es(t/.8)):0;if(t>1.3)chico.aL.rotation.set(-2.8,0,.2+.3*Math.sin(t*12));light(pB,'#ffe2b8',4.5,.4,1.8,1.5);C(lerp(-.02,.04,t/d),1.6,lerp(3.3,3.0,t/d),-.02,1.45,0,56,t)}],
[s(9)-.2,(t,d)=>{casa();sofa();nico.mood('normal');nico.aR.rotation.x=-1.25;const on=t>.95;tele.visible=on;pB.intensity=on?7:0;C(1.1,1.75,lerp(-27.6,-27.9,t/d),-.1,1.2,-31.5,58,t)},t=>tv(-1)],
[s(9)+1.2,(t,d)=>{casa();sofa();nico.mood('normal');nico.head.rotation.x=.05;C(.25,1.35,lerp(-31.2,-30.9,t/d),0,1.3,-29.5,50,t)}],
[s(10)-.15,(t,d)=>{casa();nico.g.visible=false;scr.uniforms.gl.value=t<.12?.8:.04;C(lerp(.12,0,t/d),1.4,lerp(-29.6,-30.55,es(t/d)),0,1.4,-32.4,58,t)},t=>tv(t)],
[s(11)-.2,(t,d)=>{casa();const x=-.55+t*.85;nico.at(x,0,-30.5,PI/2);nico.walk(t,.6,7);C(x+.35,.32,-32.0,x+.1,.5,-30.5,56,t,.04)}],
[s(11)+.95,(t,d)=>{casa();const z=-30.95+t*.35;nico.at(.15,0,z,0);nico.walk(t,.6,7);nico.mood(t<.25?'miedo':'grito');nico.aL.rotation.set(-1.2,0,.4);nico.aR.rotation.set(-1.2,0,-.4);nico.head.rotation.y=.12*Math.sin(t*9);light(pA,'#ffc890',6,.9,1.8,z+1.5);C(.05,1.55,z+1.6,.1,1.42,z,56,t,.04*Math.sin(t*7));if(t>d-.5)room.visible=nico.g.visible=false},t=>tv(3)],
];
const DEF=t=>{if(t>s(9)-.3){tv(3);return}base();nico.at(-.05,0,.1,PI);nico.head.rotation.x=-.35;nico.mood('plano')};
window.STARTS=shots.map(x=>x[0]);window.DUR=TL.dur;
// ---------- subtítulos y acabado
const caps=[];const RED={test:w=>TL.rojas.some(r=>w.includes(r))};
L.forEach((l,i)=>{const w=l.text.split(' '),tot=l.text.length;let c=[],p=0,st0=0;w.forEach((x,j)=>{c.push(x);p+=x.length+1;if(c.length>=3&&w.length-j-1!==1||/[,.!]$/.test(x)||j==w.length-1){caps.push({t:c,a:l.s+(l.e-l.s)*st0/tot,b:l.s+(l.e-l.s)*p/tot+(j==w.length-1?.2:0),n:l.personaje});c=[];st0=p}})});window.CAPS=caps;
const o=document.getElementById('o'),g=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sg=sm.getContext('2d');
const vg=document.createElement('canvas');vg.width=W;vg.height=H;{const q=vg.getContext('2d'),r=q.createRadialGradient(W/2,H*.47,H*.24,W/2,H/2,H*.62);r.addColorStop(0,'rgba(0,0,8,0)');r.addColorStop(1,'rgba(0,0,8,.72)');q.fillStyle=r;q.fillRect(0,0,W,H)}
window.draw=(t)=>{let i=shots.length-1;while(shots[i][0]>t+1e-4)i--;const a=shots[i][0],b=shots[i+1]?.[0]??TL.dur;cab.visible=clight.visible=true;scr.uniforms.t.value=t;
 {shots[i][2]?shots[i][2](t-a,b-a):DEF(t);screen.visible=tele.visible=false;tcam.position.set(0,2.74,-1.3);tcam.lookAt(0,1.12,.75);tcam.updateProjectionMatrix();R.setRenderTarget(RTT);R.render(S,tcam);R.setRenderTarget(null);screen.visible=cab.visible=true;clight.visible=true}
 shots[i][1](t-a,b-a);R.render(S,cam);
 g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 sg.filter='blur(4px)';sg.drawImage(R.domElement,0,0,135,240);g.globalCompositeOperation='screen';g.globalAlpha=.38;g.imageSmoothingQuality='high';g.drawImage(sm,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(vg,0,0);
 const c=caps.find(c=>t>=c.a&&t<c.b);if(c){const k=cl((t-c.a)/.1),z=lerp(.8,1,1-(1-k)*(1-k));g.save();g.translate(W/2,H*.665);g.scale(z,z);g.textBaseline='middle';g.lineJoin='round';let fs=92;g.font=fs+'px P';const sp=24;const lines=[c.t];const wd=l=>l.reduce((s,x)=>s+g.measureText(x.toUpperCase()).width+sp,-sp);if(wd(c.t)>900&&c.t.length>1){let best=1,bv=1e9;for(let j=1;j<c.t.length;j++){const v=Math.max(wd(c.t.slice(0,j)),wd(c.t.slice(j)));if(v<bv){bv=v;best=j}}lines.splice(0,1,c.t.slice(0,best),c.t.slice(best))}
  lines.forEach((l,j)=>{let x=-wd(l)/2,y=(j-(lines.length-1)/2)*108;for(const w of l){const u=w.toUpperCase();g.lineWidth=22;g.strokeStyle='#000';g.strokeText(u,x,y);g.fillStyle=RED.test(w)?'#ff3b30':c.n?'#ffc36b':'#fff';g.fillText(u,x,y);x+=g.measureText(u).width+sp}});g.restore()}
 if(t<.12){g.fillStyle=`rgba(0,0,0,${1-t/.12})`;g.fillRect(0,0,W,H)}};
window.ready=true;
