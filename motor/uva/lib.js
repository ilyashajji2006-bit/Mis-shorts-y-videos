// Motor de dibujo animado 3D: materiales planos, contorno negro, personajes articulados y caras dibujadas
import * as T from 'three';
import {RoundedBoxGeometry} from 'a/geometries/RoundedBoxGeometry.js';
export {T};
export const W=1080,H=1920,TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,sm=x=>{x=clamp(x);return x*x*(3-2*x)},pop=x=>{x=clamp(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)},S=Math.sin,C=Math.cos;
const gd=new T.DataTexture(new Uint8Array([105,200,255].flatMap(v=>[v,v,v,255])),3,1);gd.minFilter=gd.magFilter=T.NearestFilter;gd.needsUpdate=true;
const mc={};export const toon=(c,o={})=>{const k=c+JSON.stringify(Object.keys(o));if(!o.map&&mc[k])return mc[k];const m=new T.MeshToonMaterial({color:c,gradientMap:gd,...o});if(!o.map)mc[k]=m;return m};
export const flat=(c,op=1,o={})=>new T.MeshBasicMaterial({color:c,transparent:op<1,opacity:op,...o});
export const LW={value:1};
const ink=new T.MeshBasicMaterial({color:'#15101f',side:T.BackSide});
ink.onBeforeCompile=s=>{s.uniforms.lw=LW;s.vertexShader='attribute vec3 on;uniform float lw;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 vec3 nn=normalMatrix*on;vec2 q=(projectionMatrix*vec4(nn,0.)).xy*vec2(1080.,1920.);float px=clamp(34./gl_Position.w,1.1,7.5)*lw;q=normalize(q+1e-6);gl_Position.xy+=q*px*2./vec2(1080.,1920.)*gl_Position.w;gl_Position.z+=.0006*gl_Position.w;`)};
const smooth=g=>{if(g.attributes.on)return g;const p=g.attributes.position,n=g.attributes.normal,m=new Map(),K=[];for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*500)).join();K.push(k);const a=m.get(k)||[0,0,0];a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i);m.set(k,a)}const o=new Float32Array(p.count*3);K.forEach((k,i)=>{const a=m.get(k),l=Math.hypot(...a)||1;o[i*3]=a[0]/l;o[i*3+1]=a[1]/l;o[i*3+2]=a[2]/l});g.setAttribute('on',new T.BufferAttribute(o,3));return g};
// malla con contorno. o.no = sin contorno
export const mesh=(p,g,m,x=0,y=0,z=0,o={})=>{const q=new T.Mesh(g,m.isMaterial?m:toon(m));q.position.set(x,y,z);q.castShadow=!o.ns;q.receiveShadow=!o.nr;if(!o.no){const k=new T.Mesh(smooth(g),ink);q.add(k)}if(o.s)Array.isArray(o.s)?q.scale.set(...o.s):q.scale.setScalar(o.s);if(o.r)q.rotation.set(...o.r);p.add(q);return q};
const gc={},G=(k,f)=>gc[k]||(gc[k]=f());
export const box=(p,w,h,d,m,x,y,z,o={})=>mesh(p,G('b'+[w,h,d,o.b],()=>new RoundedBoxGeometry(w,h,d,3,Math.min(o.b??.05,w/2.01,h/2.01,d/2.01))),m,x,y,z,o);
export const ball=(p,r,m,x,y,z,o)=>mesh(p,G('s'+r,()=>new T.SphereGeometry(r,24,16)),m,x,y,z,o);
export const cyl=(p,a,b,h,m,x,y,z,o={})=>mesh(p,G('c'+[a,b,h,o.n],()=>new T.CylinderGeometry(a,b,h,o.n||20)),m,x,y,z,o);
export const cap=(p,r,h,m,x,y,z,o)=>mesh(p,G('k'+[r,h],()=>new T.CapsuleGeometry(r,h,6,14)),m,x,y,z,o);
export const tor=(p,r,t,m,x,y,z,o={})=>mesh(p,G('t'+[r,t,o.a],()=>new T.TorusGeometry(r,t,10,30,o.a||TAU)),m,x,y,z,o);
export const lathe=(p,pts,m,x,y,z,o)=>mesh(p,G('l'+pts,()=>new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),26)),m,x,y,z,o);
export const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p&&p.add(g);return g};
export const ctex=(w,h,f,rx,ry)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry)}return t};
export const stripes=(a,b,n)=>toon('#fff',{map:ctex(8,256,(g,w,h)=>{for(let i=0;i<n*2;i++){g.fillStyle=i%2?a:b;g.fillRect(0,i*h/n/2,w,h/n/2+1)}})});
// ---- cara dibujada en 2D sobre la cabeza
const IK='#1a1222';
export const drawFace=(g,f)=>{const o={eye:'n',px:0,py:0,brow:0,by:0,mouth:'smile',open:0,...f};g.clearRect(0,0,512,512);g.save();g.translate(256,256);g.lineCap=g.lineJoin='round';
 if(o.blink&&/^(n|half|angry|wide)$/.test(o.eye))o.eye='shut';const E=(x,y,a,b,c,l=0)=>{g.beginPath();g.ellipse(x,y,a,Math.max(.5,b),0,0,TAU);if(c){g.fillStyle=c;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=IK;g.stroke()}},L=(w,c,...p)=>{g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(p[0],p[1]);p.length==6?g.quadraticCurveTo(...p.slice(2)):g.lineTo(p[2],p[3]);g.stroke()};
 if(o.blush)for(const s of[-1,1])E(s*150,48,34,20,'rgba(255,90,90,.45)');
 if(o.bags)for(const s of[-1,1])E(s*74,18,56,42,'rgba(110,70,130,.55)');
 for(const s of[-1,1]){const X=s*74,Y=-36;
  if(o.eye=='happy')L(13,IK,X-42,Y+16,X,Y-46,X+42,Y+16);
  else if(o.eye=='squint'){L(13,IK,X-s*36,Y-26,X+s*-(-34),Y);L(13,IK,X-s*36,Y+26,X+s*34,Y)}
  else if(o.eye=='shut')L(13,IK,X-42,Y,X,Y+34,X+42,Y);
  else{const wd=o.eye=='wide',a=wd?62:54,b=wd?80:68,lid=o.eye=='half'?.46:o.eye=='angry'?.3:o.blink?1:0;E(X,Y,a,b,'#fff',10);g.save();g.beginPath();g.ellipse(X,Y,a-4,b-4,0,0,TAU);g.clip();
   if(o.eye=='heart'){g.fillStyle='#ff2f63';const k=1.5+.15*S((o.t||0)*9);g.beginPath();g.moveTo(X,Y+34*k*.8);g.bezierCurveTo(X-48*k,Y,X-30*k,Y-38*k,X,Y-14*k);g.bezierCurveTo(X+30*k,Y-38*k,X+48*k,Y,X,Y+34*k*.8);g.fill()}
   else{const r=wd?17:27,x=X-s*10+o.px*26,y=Y+o.py*34;E(x,y,r,r*1.12,IK);E(x+r*.34,y-r*.4,r*.33,r*.33,'#fff')}
   if(lid){g.fillStyle=o.lidc||'#e9a77f';g.beginPath();g.moveTo(X-a-9,Y-b-9);g.lineTo(X+a+9,Y-b-9);const k=o.eye=='angry'?s*18:0;g.lineTo(X+a+9,Y-b+lid*2*b-k);g.lineTo(X-a-9,Y-b+lid*2*b+k);g.fill();L(10,IK,X-a-9,Y-b+lid*2*b+k,X+a+9,Y-b+lid*2*b-k)}
   g.restore();E(X,Y,a,b,null,10)}
  const by=-134+o.by;if(!o.nob)L(17,o.bc||IK,X-s*46,by-o.brow*26,X-s*2,by-12,X+s*46,by+o.brow*22);
  if(o.tears){for(let i=0;i<3;i++){const k=((o.t||0)*1.6+i/3+(s>0?.17:0))%1;g.fillStyle='#59c8ff';E(X+s*20+s*k*26,Y+62+k*130,13,18,'#59c8ff',5)}}}
 const m=o.mouth,Y=112;
 if(m=='smile')L(13,IK,-46,Y-6,0,Y+38,46,Y-6);else if(m=='sad')L(13,IK,-42,Y+20,0,Y-24,42,Y+20);else if(m=='flat')L(13,IK,-34,Y,34,Y);else if(m=='wavy'){g.lineWidth=13;g.strokeStyle=IK;g.beginPath();for(let i=-50;i<=50;i+=5){const y=Y+9*S(i*.16+(o.t||0)*30);i==-50?g.moveTo(i,y):g.lineTo(i,y)}g.stroke()}
 else if(m=='teeth'){g.beginPath();g.roundRect(-58,Y-22,116,46,14);g.fillStyle='#fff';g.fill();g.lineWidth=10;g.strokeStyle=IK;g.stroke();for(const x of[-29,0,29])L(6,IK,x,Y-20,x,Y+22);L(6,IK,-56,Y,56,Y)}
 else if(m=='grin'){const p=new Path2D(`M-66 ${Y-22}Q0 ${Y-8} 66 ${Y-22}Q50 ${Y+56} 0 ${Y+56}Q-50 ${Y+56} -66 ${Y-22}Z`);g.fillStyle='#7c1026';g.fill(p);g.save();g.clip(p);g.fillStyle='#fff';g.fillRect(-70,Y-26,140,24);E(0,Y+54,34,22,'#ff6b78');g.restore();g.lineWidth=11;g.strokeStyle=IK;g.stroke(p)}
 else{const k=m=='o'?.35:m=='scream'?1.25:clamp(o.open*1.15),a=m=='o'?22:m=='scream'?64:52-10*k,b=8+58*k;if(k<.1&&m=='talk')L(13,IK,-32,Y,0,Y+(o.sadm?-14:12),32,Y);else{const y=Y+b*.35;E(0,y,a,b,'#7c1026');g.save();g.beginPath();g.ellipse(0,y,a,b,0,0,TAU);g.clip();if(b>26){g.fillStyle='#fff';g.fillRect(-80,y-b-4,160,18)}E(0,y+b*.85,a*.8,b*.5,'#ff6b78');g.restore();E(0,y,a,b,null,11)}}
 g.restore()};
export const facePatch=(p,R,sc=[1,1,1])=>{const c=document.createElement('canvas');c.width=c.height=512;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.SphereGeometry(R*1.012,30,30,Math.PI/2-1.12,2.24,Math.PI/2-1.12,2.24),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.scale.set(...sc);m.rotation.y=0;p.add(m);const g=c.getContext('2d');return{m,set:f=>{drawFace(g,f);t.needsUpdate=true}}};
// ---- brazos y piernas de goma
const UP=new T.Vector3(0,1,0),v1=new T.Vector3(),v2=new T.Vector3();
const seg=(m,a,b)=>{v1.subVectors(b,a);const l=v1.length()||1e-3;m.position.copy(a).addScaledVector(v1,.5);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(UP,v1.divideScalar(l))};
export const limb=(p,r,c1,c2,len)=>{const u=cyl(p,r,r,1,c1),l=cyl(p,r,r,1,c2),e=ball(p,r*1.02,c2,0,0,0),A=new T.Vector3(),B=new T.Vector3(),K=new T.Vector3();return(a,b,bend=[0,0,0])=>{A.set(...a);B.set(...b);const d=A.distanceTo(B),h=Math.sqrt(Math.max(0,len*len/4-d*d/4));K.addVectors(A,B).multiplyScalar(.5);const q=v2.set(...bend);const n=q.length();if(n)K.addScaledVector(q.divideScalar(n),h);seg(u,A,K);seg(l,K,B);e.position.copy(K)}};
export const person=(par,o)=>{const g=grp(par),leg=o.leg??.62,w=o.w??1,h=o.h??1,b=grp(g,0,leg,0),sk=o.skin;
 const sh=o.stripe?stripes(...o.stripe):o.shirt;
 lathe(b,[[0,.02],[.3*w,.02],[.4*w,.14],[.42*w,.3],[.36*w,.62*h],[.27*w,.86*h],[.16*w,.96*h],[0,.97*h]],sh);
 if(o.skirt)lathe(b,[[0,-.1],[.5*w,-.2],[.56*w,-.18],[.43*w,.32],[0,.33]],o.skirt);else lathe(b,[[0,-.1],[.24*w,-.08],[.39*w,.03],[.435*w,.16],[.435*w,.27],[0,.28]],o.pants||'#34406e');
 const hd=grp(b,0,.92*h,0),R=o.R??.52;const hs=[1,o.hy??1.04,.96];ball(hd,R,sk,0,R*.86,0,{s:hs,nr:1});for(const s of[-1,1])ball(hd,R*.2,sk,s*R*.98,R*.84,0,{s:[.7,1,.8]});
 const fg=grp(hd,0,R*.86,0),fc=facePatch(fg,R,hs);ball(hd,R*(o.nose??.17),o.nc||sk,0,R*.78,R*1.0,{s:[1,.85,.9],ns:1,nr:1});
 const hr=grp(hd,0,R*.86,0);o.hair&&o.hair(hr,R,hd);o.extra&&o.extra({b,hd,R,w,h});
 const aL=limb(b,.088,o.sleeve||(o.stripe?o.stripe[0]:o.shirt),o.sl2||sk,.86),aR=limb(b,.088,o.sleeve||(o.stripe?o.stripe[0]:o.shirt),o.sl2||sk,.86);
 const mk=()=>{const q=grp(b);ball(q,.135,o.glove||sk,0,0,0);ball(q,.06,o.glove||sk,0,.1,.07);return q},hL=mk(),hR=mk();
 const lL=limb(g,.095,o.legc||o.pants||'#34406e',o.leg2||sk,leg*1.02),lR=limb(g,.095,o.legc||o.pants||'#34406e',o.leg2||sk,leg*1.02);
 const ft=()=>{const q=grp(g);if(o.boots){cyl(q,.13,.12,.3,o.boots,0,.2,0);ball(q,.15,o.boots,0,.09,.07,{s:[1,.62,1.5]})}else ball(q,.15,o.shoe||'#2b2233',0,.08,.07,{s:[.95,.6,1.5]});return q},fL=ft(),fR=ft();
 const P={g,b,hd,hL,hR,o,fc,R};
 // pose: x,y,z,ry,s · lean,twist · hx,hy,hz cabeza · L,R manos (espacio del cuerpo) · fl,fr pies · sq aplastar · face
 P.pose=(q={})=>{g.visible=true;g.position.set(q.x||0,q.y||0,q.z||0);g.rotation.set(q.rx||0,q.ry||0,q.rz||0);g.scale.setScalar((o.s||1)*(q.s||1));const sq=q.sq||0;b.scale.set(1+sq*.5,1-sq,1+sq*.5);b.position.y=leg*(1-sq*.6)+(q.by||0);b.rotation.set(q.lean||0,q.twist||0,q.side||0);hd.rotation.set(q.hx||0,q.hy||0,q.hz||0);
  const L0=q.L||[-.52*w,.12,.12],R0=q.R||[.52*w,.12,.12];hL.position.set(...L0);hR.position.set(...R0);aL([-.27*w,.72*h,0],L0,q.bL||[-1,-.3,-.3]);aR([.27*w,.72*h,0],R0,q.bR||[1,-.3,-.3]);
  const a=q.fl||[-.18*w,0,0],c=q.fr||[.18*w,0,0];fL.position.set(...a);fR.position.set(...c);const y0=b.position.y;lL([-.17*w,y0,0],[a[0],a[1]+.12,a[2]],[0,0,1]);lR([.17*w,y0,0],[c[0],c[1]+.12,c[2]],[0,0,1]);fc.set({lidc:o.lid||sk,bc:o.browc,...q.face})};
 return P};
// ---- pelos
export const curls=(c,n=17,z=.34)=>(g,R)=>{for(let i=0;i<n;i++){const a=i*2.4,k=i/n,y=.98-k*.78,r=Math.sqrt(Math.max(0,1-y*y));const X=C(a)*r,Z=S(a)*r;if(Z>.5&&y<.62)continue;ball(g,R*z*(.85+.3*rnd(i)),c,X*R*.98,y*R*1.0+R*.08,Z*R*.86-R*.06,{ns:1})}};
export const helmet=(c,th=1.45)=>(g,R)=>{const m=mesh(g,new T.SphereGeometry(R*1.07,26,14,0,TAU,0,th),toon(c,{side:T.DoubleSide}),0,R*.03,-R*.05);m.rotation.x=-.42;return m};
// ---- tiempo atmosferico personal
export const cloud=(p,c='#fff',s=1)=>{const g=grp(p);[[0,.08,0,.42],[-.44,-.03,.02,.32],[.46,-.02,0,.34],[-.2,.2,-.1,.34],[.24,.24,-.06,.3],[-.75,-.09,0,.2],[.78,-.09,0,.21]].forEach(a=>ball(g,a[3],c,a[0],a[1],a[2],{ns:0}));g.scale.setScalar(s);return g};
export const rain=(p,n=34,w=.75,h=2.6,c='#4fb9f5')=>{const g=grp(p),m=[];for(let i=0;i<n;i++)m.push(mesh(g,G('gota',()=>new T.CapsuleGeometry(.018,.2,3,6)),flat(c),0,0,0,{no:1,ns:1}));g.tick=t=>m.forEach((q,i)=>{const k=(t*2.6+rnd(i))%1;q.position.set((rnd(i+.3)*2-1)*w,-k*h,(rnd(i+.6)*2-1)*w*.6)});return g};
export const bolt=(p,s=1)=>{const h=new T.Shape();[[0,0],[-.28,-.75],[-.05,-.72],[-.3,-1.5],[.3,-.55],[.08,-.58],[.3,0]].forEach((a,i)=>i?h.lineTo(...a):h.moveTo(...a));const g=new T.ExtrudeGeometry(h,{depth:.1,bevelEnabled:false});const m=mesh(p,g,flat('#ffe23a'),0,0,0,{ns:1});m.scale.setScalar(s);return m};
export const rainbow=(p,R=2,t=.1)=>{const g=grp(p);['#ff4b4b','#ff9f2e','#ffe23a','#49cf5a','#37a8ff','#8a5bff'].forEach((c,i)=>mesh(g,G('ar'+[R,i,t],()=>new T.TorusGeometry(R-i*t*1.9,t,8,50,Math.PI)),flat(c),0,0,0,{no:1,ns:1}));return g};
export const twister=(p,c=['#b9c3d6','#98a4bd'],n=9,H=2.4,R=.95)=>{const g=grp(p),q=[];for(let i=0;i<n;i++){const k=i/(n-1);q.push(tor(g,.12+R*k*k*.85+R*.15*k,.13+.13*k*R,c[i%2],0,.1+k*H,0,{r:[Math.PI/2,0,0]}))}g.tick=t=>q.forEach((m,i)=>{const k=i/(n-1);m.position.x=.16*R*S(t*9-i*.8)*(1+k);m.position.z=.16*R*C(t*9-i*.8)*(1+k);m.rotation.y=.16*S(t*11+i)});return g};
export const sunny=(p,R=.42)=>{const g=grp(p);ball(g,R,flat('#ffd428'),0,0,0,{ns:1});const r=grp(g);for(let i=0;i<10;i++){const a=i/10*TAU;mesh(r,G('ry'+R,()=>new T.ConeGeometry(R*.2,R*.55,8)),flat('#ffb21e'),C(a)*R*1.55,S(a)*R*1.55,0,{r:[0,0,a-Math.PI/2],ns:1})}g.tick=t=>{r.rotation.z=t*1.2;g.scale.setScalar(1+.05*S(t*6))};return g};
// ---- casas y calle
const wtex=ctex(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(120,90,70,.10)';for(let i=0;i<9;i++)g.fillRect(rnd(i)*230,rnd(i+9)*240,26+rnd(i+3)*30,9)});
export const win=(p,x,y,z,sc,o={})=>{const g=grp(p,x,y,z);box(g,.72,.95,.1,'#fff6e2',0,0,0);box(g,.54,.77,.06,flat(o.glass||'#9fdcf2'),0,0,.04,{no:1});box(g,.05,.77,.08,'#fff6e2',0,0,.05,{no:1});box(g,.54,.05,.08,'#fff6e2',0,.05,.05,{no:1});if(sc)for(const s of[-1,1]){box(g,.3,.95,.07,sc,s*.53,0,.03);for(let i=0;i<4;i++)box(g,.22,.035,.03,'#00000033'?flat('#000',.22):0,s*.53,-.3+i*.2,.075,{no:1,ns:1})}if(o.fl){box(g,.86,.17,.24,'#b8623a',0,-.56,.14);for(let i=0;i<5;i++)ball(g,.1,['#ff4f6e','#ffd23f','#ff8ac0','#fff'][i%4],-.32+i*.16,-.42+.03*(i%2),.17)}return g};
export const house=(p,x,z,ry,o)=>{const g=grp(p,x,o.y||0,z);g.rotation.y=ry;const{w=3.4,h=3.6,d=3,c='#fff3dc',rc='#e2603a',sc='#2f86c9',dc='#c8443a',fl=2}=o;box(g,w,h,d,toon(c),0,h/2,0,{b:.06});box(g,w+.06,.3,d+.06,o.base||'#d9c7a6',0,.15,0);
 if(o.dome){lathe(g,[[1.25,0],[1.2,.45],[.9,.95],[.45,1.22],[0,1.3]],rc,0,h,0);ball(g,.12,'#fff',0,h+1.38,0)}else if(o.flat){box(g,w+.25,.22,d+.25,rc,0,h+.08,0)}
 else if(!o.noroof){const s=new T.Shape();s.moveTo(-w/2-.35,0);s.lineTo(0,1.25);s.lineTo(w/2+.35,0);s.lineTo(w/2+.2,-.12);s.lineTo(-w/2-.2,-.12);const k=new T.ExtrudeGeometry(s,{depth:d+.5,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2});mesh(g,k,toon(rc),0,h+.1,-d/2-.25);for(let i=0;i<4;i++)for(const q of[-1,1])box(g,.05,.05,d+.56,flat('#000',.16),q*(w/2+.35)*(1-(i+.6)/4.6),h+.13+1.25*(i+.6)/4.6,0,{no:1,ns:1});box(g,.4,.9,.4,c,w*.27,h+1.05,-.4);box(g,.52,.14,.52,rc,w*.27,h+1.5,-.4)}
 const f=d/2;if(!o.nodoor){box(g,1.02,1.75,.1,'#fff6e2',o.dx||0,.88,f,{b:.3});box(g,.8,1.55,.12,dc,o.dx||0,.8,f+.03,{b:.28});ball(g,.05,'#ffd23f',(o.dx||0)+.27,.8,f+.12);box(g,1.3,.16,.5,'#cdbb98',o.dx||0,.08,f+.25)}
 for(let j=0;j<fl;j++)for(const s of[-1,1]){if(j==0&&Math.abs(s*w*.31-(o.dx||0))<.8)continue;win(g,s*w*.29,1.25+j*1.62,f+.02,sc,{fl:(j+s)%2,glass:o.glass})}return g};
export const palm=(p,x,z,h=4)=>{const g=grp(p,x,0,z);let X=0;for(let i=0;i<8;i++){cyl(g,.15-.006*i,.2-.006*i,h/8+.05,i%2?'#a8743e':'#bb854a',X,h/8*(i+.5),0,{n:10,r:[0,0,-.05*i]});X+=.018*i}const t=grp(g,X,h,0);for(let i=0;i<8;i++){const a=grp(t);a.rotation.y=i/8*TAU;for(let j=0;j<4;j++)ball(a,.3,i%2?'#35a84a':'#48c25a',.3+j*.38,.12-.14*j*j*.55,0,{s:[1,.22,.62-.09*j],r:[0,0,-.35*j]})}for(let i=0;i<3;i++)ball(t,.16,'#7a4a26',C(i*2.1)*.2,-.15,S(i*2.1)*.2);g.t=t;return g};
export const lamp=(p,x,z)=>{const g=grp(p,x,0,z);cyl(g,.06,.09,3,'#2c3350',0,1.5,0);ball(g,.2,flat('#fff3b0'),0,3.15,0);cyl(g,.02,.27,.18,'#2c3350',0,3.36,0);return g};
export const pot=(p,x,z,c='#48b85a',s=1)=>{const g=grp(p,x,0,z);g.scale.setScalar(s);cyl(g,.3,.21,.42,'#cf6a3e',0,.21,0);ball(g,.36,c,0,.66,0);for(let i=0;i<6;i++)ball(g,.075,['#ff5f86','#fff','#ffd23f'][i%3],C(i*1.05)*.3,.72+.1*S(i*2),S(i*1.05)*.3);return g};
