// La voz rara: por que tu voz grabada suena distinta. Autobus y el interior de la cabeza.
import {T,W,H,TAU,clamp,mix,sm,pop,rnd,S,C,toon,flat,mesh,box,ball,cyl,cap,tor,lathe,grp,ctex,person,curls,helmet,limb} from './lib.js';
const tl=await(await fetch('tl.json')).json();await document.fonts.load('60px G');
const DUR=tl.dur,LN=tl.lines,s=i=>LN[i].s,e=i=>LN[i].e,wd=(i,k)=>LN[i].w[k][1];
const env=t=>{const x=t*30,i=Math.floor(x);return mix(tl.env[i]||0,tl.env[i+1]||0,x-i)};
const o=document.getElementById('o'),x=o.getContext('2d'),gl=document.createElement('canvas');
const r=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.toneMapping=T.NoToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
const Sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.05,400);
const hemi=new T.HemisphereLight('#fff6ea','#b9a7d8',1.75);Sc.add(hemi);const sun=new T.DirectionalLight('#fff0d2',2.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:11,bottom:-9,near:1,far:60});sun.shadow.bias=-.0012;sun.shadow.normalBias=.03;Sc.add(sun,sun.target);
const L={},loc=k=>L[k]=grp(Sc),D=[],dyn=g=>{D.push(g);return g},act=grp(Sc);
const plane=(p,w,h,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;p.add(q);return q};
// ================= DECORADOS: autobus y el interior de la cabeza =================
let CIU;
{const g=loc('bus');plane(g,7,16,toon('#6b7a8f'),0,0,0,-Math.PI/2);for(let i=0;i<60;i++)box(g,.05,.01,.3,'#8796ab',(i%6-2.5)*.55,.01,3.5-Math.floor(i/6)*1.1,{no:1,ns:1});
 CIU=grp(g,0,0,-3.9);plane(CIU,60,12,flat('#9be3ff'),0,4,-1);for(let i=0;i<26;i++){const h=1.6+rnd(i)*2.6,X=-26+i*2.1;box(CIU,1.7,h,.3,flat(['#ff9f80','#ffd27a','#8fd3c1','#b6a4f0'][i%4]),X,1+h/2,-.5,{no:1,ns:1});for(let j=0;j<6;j++)box(CIU,.28,.3,.02,flat('#fff6d8'),X-.4+(j%2)*.7,1.6+(j>>1)*.6,-.33,{no:1,ns:1})}for(let i=0;i<14;i++)ball(CIU,.75,flat('#58b86a'),-26+i*4,1.5,-.1,{no:1,ns:1});
 box(g,12,1.7,.25,'#ff7a59',0,.85,-3);box(g,12,1.5,.25,'#fff3df',0,5.35,-3);for(const X of[-4.5,-1.5,1.5,4.5])box(g,.28,3,.25,'#fff3df',X,3.2,-3);box(g,12,.16,.3,'#2c3350',0,1.72,-2.95);box(g,12,.16,.3,'#2c3350',0,4.6,-2.95);
 cyl(g,.05,.05,12,'#ffd23f',0,4.9,-.9,{r:[0,0,1.57]});for(let i=0;i<5;i++){const a=grp(g,-2.2+i*1.1,4.9,-.9);box(a,.05,.5,.05,'#2c3350',0,-.25,0);tor(a,.15,.04,'#2c3350',0,-.62,0);(g.asas??=[]).push(a)}
 for(const X of[-1.75,1.75])cyl(g,.05,.05,6,'#ffd23f',X,3,-.9);
 for(let i=0;i<4;i++){const X=-2.25+i*1.5;box(g,1.25,.28,1.1,'#3a6ff0',X,.85,-1.9,{b:.12});box(g,1.25,1.6,.28,'#3a6ff0',X,1.75,-2.5,{b:.13});box(g,.9,1.0,.1,'#ffd23f',X,1.75,-2.36,{b:.05,no:1});box(g,.3,.7,.3,'#2c3350',X,.35,-2)}}
{const g=loc('craneo');const hu=toon('#f6e7c6',{side:T.DoubleSide}),d=mesh(g,new T.SphereGeometry(6.2,40,26),hu,0,2.2,0,{no:1,ns:1,s:[.85,1,.95]});g.d=d;
 for(let i=0;i<16;i++){const a=i/16*TAU;tor(g,.5+rnd(i)*.4,.05,flat('#dfc797'),C(a)*3.9,3+rnd(i+.3)*4,-2.8+S(a)*.8,{no:1,ns:1,r:[0,0,i]})}
 for(const q of[-1,1]){const o=grp(g,q*1.75,4.3,-4.7);cyl(o,1.15,1.15,.3,flat('#8fe3ff'),0,0,0,{r:[1.57,0,0]});tor(o,1.2,.2,'#e5cf9f',0,0,.1);ball(o,.42,flat('#1a1222'),0,0,.15,{s:[1,1,.2],no:1})}
 cyl(g,2.6,2.8,.5,'#ff8fab',0,-.05,-.4,{n:40});for(let i=0;i<16;i++){const a=i/16*TAU;ball(g,.42,'#ff9db6',C(a)*2.65,.0,-.4+S(a)*2.65,{s:[1,.7,1]})}
 g.alt=[];for(const q of[-1,1]){const a=grp(g,q*2.05,.2,-1.4);a.rotation.y=-q*.35;box(a,1.25,2.5,.9,'#2b2440',0,1.25,0,{b:.1});const c=[];for(const[Y,R]of[[.75,.46],[1.85,.33]]){tor(a,R,.07,'#ffd23f',0,Y,.47);c.push(ball(a,R*.9,'#5b4a86',0,Y,.42,{s:[1,1,.3]}))}g.alt.push(c)}
 g.foco=[];for(let i=0;i<5;i++){const m=mesh(g,new T.ConeGeometry(1,5.5,20,1,true),flat(['#ff5fa8','#5fd0ff','#ffe23a','#9dff7a','#b78bff'][i],.15,{side:T.DoubleSide,depthWrite:false}),(i-2)*1.1,3.9,-2.0,{no:1,ns:1,nr:1});g.foco.push(m)}}
// =============== PERSONAJES ===============
const P=o=>{const p=person(act,{leg:.9,w:.8,h:1.08,R:.46,nose:.13,...o});dyn(p.g);return p};
const vera=P({skin:'#f2bd98',lid:'#dfa37c',stripe:['#ffcf3f','#ff7a59',4],sleeve:'#ffcf3f',pants:'#3a6ff0',leg2:'#3a6ff0',shoe:'#fff',browc:'#8a2450',hair:(g,R)=>{helmet('#ff4f8b',1.62)(g,R);for(let i=0;i<5;i++)ball(g,R*.34,i%2?'#ff6fa1':'#ff4f8b',-R*.55+i*R*.27,R*(.82+.1*S(i)),R*.5);for(const q of[-1,1])ball(g,R*.42,'#ff4f8b',q*R*.86,-R*.25,-R*.18,{s:[.7,1.35,.9]});for(const q of[-1,1])tor(g,R*.14,.025,'#ffd23f',q*R*1.04,-R*.5,.05,{r:[0,1.2,0]})}});
const gafas=dyn(grp(vera.hd));for(const q of[-1,1])box(gafas,.34,.22,.06,'#1b1a2e',q*.19,.46,.47,{b:.08});box(gafas,.2,.05,.05,'#1b1a2e',0,.5,.47);
const bruno=P({skin:'#8a5a3c',shirt:'#2fb39a',sleeve:'#2fb39a',sl2:'#2fb39a',pants:'#4a3f66',leg2:'#4a3f66',h:1.18,browc:'#1c1216',hair:curls('#33202a',19,.33),extra:({hd,R})=>{tor(hd,R*1.0,.045,'#ff7a59',0,R*1.32,-.03,{r:[1.45,0,0]})}});
const noa=P({skin:'#d99c72',stripe:['#b78bff','#fff',4],pants:'#2c3350',leg2:'#2c3350',browc:'#3a2418',hair:(g,R)=>{helmet('#4a2d1c',1.55)(g,R);cap(g,R*.24,R*1.5,'#4a2d1c',R*.95,-R*.6,.05);tor(g,R*.24,.04,'#ffd23f',R*.95,-R*1.25,.05,{r:[1.57,0,0]})}});
const senor=P({skin:'#eebd9c',shirt:'#7b8794',sleeve:'#7b8794',sl2:'#7b8794',pants:'#4b5563',leg2:'#4b5563',w:1.05,browc:'#c9c9d2',hair:(g,R)=>{for(const q of[-1,1])ball(g,R*.3,'#d9d9e2',q*R*.9,R*.15,-R*.1);cap(g,R*.13,R*.6,'#d9d9e2',0,-R*.27,R*.98,{r:[0,0,1.57]})}});
// el bajista: un hueso con gafas de sol y cresta
const baj=(()=>{const g=dyn(grp(act)),b=grp(g),w='#fffaf0';ball(b,.5,w,0,1.85,0,{s:[1.06,.95,.92]});box(b,.52,.26,.4,w,0,1.42,.1,{b:.1});cyl(b,.07,.07,1.0,w,0,.95,-.05);for(let i=0;i<3;i++)tor(b,.27-.03*i,.055,w,0,1.12-.17*i,0,{r:[1.57,0,0],s:[1,.7,1]});box(b,.42,.18,.24,w,0,.52,0,{b:.08});for(let i=0;i<3;i++)box(b,.02,.11,.02,flat('#15101f'),-.1+i*.1,1.36,.305,{no:1,ns:1});mesh(b,new T.ConeGeometry(.05,.09,3),flat('#15101f'),0,1.69,.47,{no:1,ns:1});
 const gf=grp(b,0,1.87,.46);for(const q of[-1,1])box(gf,.36,.25,.07,'#1b1a2e',q*.21,0,0,{b:.07});box(gf,.14,.05,.05,'#1b1a2e',0,.04,0);const oj=grp(b,0,1.87,.46);for(const q of[-1,1]){ball(oj,.14,flat('#fff'),q*.19,0,0,{s:[1,1.2,.4]});ball(oj,.065,flat('#15101f'),q*.19,-.03,.06,{no:1,s:[1,1,.5]});box(oj,.2,.04,.04,flat('#15101f'),q*.2,.22,.0,{no:1,r:[0,0,-q*.45]})}
 const son=tor(b,.13,.025,flat('#15101f'),0,1.53,.42,{a:Math.PI,r:[0,0,Math.PI],no:1}),tri=tor(b,.1,.025,flat('#15101f'),0,1.46,.42,{a:Math.PI,no:1});
 const cr=grp(b,0,2.36,0);for(let i=0;i<5;i++)mesh(cr,new T.ConeGeometry(.13,.5-.05*Math.abs(i-2),8),i%2?'#35e0c8':'#7b5cff',0,.08-.03*Math.abs(i-2),.2-i*.1,{r:[(2-i)*-.3,0,0]});
 const aL=limb(b,.07,w,w,.95),aR=limb(b,.07,w,w,.95),hL=ball(b,.12,w,0,0,0),hR=ball(b,.12,w,0,0,0);for(const q of[-1,1]){cyl(g,.06,.06,.4,w,q*.17,.2,0);ball(g,.14,'#ff4f8b',q*.17,.07,.06,{s:[1,.6,1.5]})}
 const ba=grp(b,0,.82,.38);ball(ba,.34,'#ff3d57',-.28,-.05,0,{s:[1,.85,.28]});ball(ba,.27,'#ff3d57',-.02,.06,0,{s:[1,.85,.28]});box(ba,1.15,.09,.06,'#7a4a26',.58,.1,.05);box(ba,.24,.17,.07,'#ff3d57',1.2,.1,.05);for(let i=0;i<4;i++)box(ba,1.35,.008,.01,flat('#fff'),.38,.075+i*.017,.1,{no:1,ns:1});ba.rotation.z=.35;
 return{g,pose:(X,Y,Z,ry,k,t,o={})=>{g.visible=true;g.position.set(X,Y,Z);g.rotation.set(0,ry,o.rz||0);g.scale.setScalar(k);const a=o.toca?1:0,h=S(t*13)*a;b.rotation.set(.1*Math.abs(h),.12*S(t*6.5)*a,.1*S(t*6.5)*a);b.position.y=.05*Math.abs(h);gf.visible=!o.triste;oj.visible=tri.visible=!!o.triste;son.visible=!o.triste;ba.visible=!o.sinb;
  const L=o.L||[.72,1.18+.05*S(t*9)*a,.5],R=o.R||[-.3,.78+.1*S(t*26)*a,.58];hL.position.set(...L);hR.position.set(...R);aL([.27,1.15,.05],L,[1,-.6,.2]);aR([-.27,1.15,.05],R,[-1,-.5,.2])}}})();
// ---- movil generico con la pantalla dibujada
const movil=(()=>{const g=dyn(grp(act)),c=document.createElement('canvas');c.width=256;c.height=480;const q=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;box(g,.5,.94,.07,'#1b1a2e',0,0,0,{b:.06});plane(g,.45,.86,flat('#fff',1,{map:t}),0,0,.041);box(g,.47,.9,.02,'#7b5cff',0,0,-.035,{b:.02,no:1});
 return{g,put:(x,y,z,k,ry=0,rx=0,rz=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(k);g.rotation.set(rx,ry,rz)},scr:(u,o={})=>{const l=q.createLinearGradient(0,0,0,480);l.addColorStop(0,o.a||'#3a2a7a');l.addColorStop(1,o.b||'#ff4f8b');q.fillStyle=l;q.fillRect(0,0,256,480);q.fillStyle='#fff';for(let i=0;i<9;i++){const h=18+(o.amp??1)*130*Math.abs(S(u*9+i*1.7)*S(u*4+i));q.beginPath();q.roundRect(26+i*23.5,190-h/2,13,h,6);q.fill()}q.beginPath();q.arc(128,385,46,0,TAU);q.fill();q.fillStyle='#ff2f4f';if(o.rec){q.beginPath();q.arc(128,385,(u%.8<.5)?30:24,0,TAU);q.fill()}else{q.beginPath();q.moveTo(114,360);q.lineTo(152,385);q.lineTo(114,410);q.fill()}t.needsUpdate=true}}})();
// ---- ondas
const onda=[...Array(14)].map(()=>{const m=dyn(mesh(Sc,new T.TorusGeometry(.5,.045,10,36),new T.MeshBasicMaterial({color:'#ff4f8b',transparent:true,depthWrite:false}),0,0,0,{no:1,ns:1,nr:1}));m.renderOrder=6;return m});
const ola=(i,x,y,z,k,c,op=1,ry=0,rx=0,dt=true)=>{const m=onda[i];m.visible=true;m.position.set(x,y,z);m.scale.setScalar(k);m.rotation.set(rx,ry,0);m.material.color.set(c);m.material.opacity=op;m.material.depthTest=dt};
const bola=[...Array(18)].map((_,i)=>dyn(ball(Sc,.11,flat(i%2?'#ffe23a':'#ff7a59'),0,0,0,{ns:1})));
// =============== TOMAS ===============
let X2={};const DAY=['#9be3ff','#e8fbff'];
const see=(...k)=>k.forEach(n=>L[n].visible=true),view=(p,l,f=40,ro=0)=>{cam.position.set(...p);cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(...l);cam.rotateZ(ro);sun.target.position.set(l[0],0,l[2]);sun.position.set(l[0]-5,12,l[2]+11)};
const bl=t=>((t+1)%2.9)<.1,bo=t=>({sq:.04*env(t),hz:.05*S(t*7)*env(t),hx:-.07*env(t)}),talk=(t,f={})=>({mouth:'talk',open:env(t),blink:bl(t),...f});
const bus=t=>{see('bus');CIU.position.x=((t*3.2)%8.4)-4.2;L.bus.asas.forEach((a,i)=>a.rotation.z=.2*S(t*3.1+i*.3))};
const sit={fl:[-.17,0,.75],fr:[.17,0,.75]};const sienta=(p,X,q={})=>p.pose({x:X,y:.02,z:-1.75,by:0,...sit,...q});
const A=[];const shot=(a,b,f)=>A.push([a,b,f]);
// 1 · el susto del audio
shot(0,s(1)-.05,(u,k,t)=>{bus(t);X2.sy=1420;view([mix(.25,.1,k),2.75,mix(4.5,3.9,sm(k))],[.12,2.4,0],42,.02*S(t*5));const j=.02*S(t*55);vera.pose({x:j-.14,z:0,L:[-.6,1.35,.35],R:[.62,1.33,.28],hz:-.14,hx:-.05,face:{eye:'wide',px:.6,brow:1,mouth:u%1.1<.8?'scream':'wavy',t}});movil.put(.68,2.45,.42,.9,-.75,0,-.12);movil.scr(t,{amp:1.2});for(let i=0;i<4;i++){const q=(t*1.5+i/4)%1;ola(i,.5-.5*q,2.45,.55,.35+1.5*q,i%2?'#ff2f6d':'#ffe23a',1-q,-1.15)}
 bruno.pose({x:-1.15,z:-1.3,ry:.45,face:{eye:'n',px:.7,mouth:'flat',brow:.4}});noa.pose({x:1.35,z:-1.6,ry:-.4,face:{eye:'n',px:-.7,mouth:'o',brow:.4}})});
// 2 · no la reconoce
shot(s(1)-.05,s(2)-.05,(u,k,t)=>{bus(t);view([0,2.55,mix(5.2,4.7,k)],[0,2.3,0]);vera.pose({x:-.25,z:.1,ry:.3,...bo(t),L:[-.5,.25,.3],R:[.7,1.15,.75],hx:.05,hz:.16,face:{eye:'half',px:.8,py:.2,brow:-.6,mouth:'flat'}});movil.put(.6,2.3,.75,.95,-.35+.08*S(t*30));movil.scr(t,{});bruno.pose({x:-1.2,z:-1.4,ry:.4,face:{eye:'happy',mouth:'grin'}});noa.pose({x:1.2,z:-1.5,ry:-.4,face:{eye:'happy',mouth:'grin'}})});
// 3 · por el aire: de la boca al oido
const perfil=(t,q={})=>vera.pose({x:-.25,y:-.15,z:0,ry:1.15,L:[-.45,.15,.2],R:[.5,.9,.6],hx:-.05,face:talk(t,{brow:-.2}),...q});
shot(s(2)-.05,s(3)-.05,(u,k,t)=>{X2.burst=['#22b8cf','#45cfe0'];X2.sy=1430;view([0,2.3,5.3],[.15,2.15,0]);perfil(t);for(let i=0;i<14;i++){const q=u*.72-i*.045;if(q<0)continue;const p=q%1,a=-.35+p*4.15,rr=.48+.5*S(p*Math.PI)-.05*p,m=bola[i];m.visible=true;m.position.set(-.2+C(a)*rr,2.32+S(a)*rr,.5+.15*p);m.scale.setScalar(.55+.5*S(p*Math.PI))}{const q=(u*1.5)%1;if(u>.9)ola(6,-.44,2.17,.6,.15+.5*q,'#ffe23a',1-q,.3)}
 for(let i=0;i<3;i++){const q=(u*1.6+i/3)%1;ola(i,.42+.75*q,2.2,.45+.35*q,.25+.9*q,'#fff',1-q,1.15)}});
// 4 · por dentro
shot(s(3)-.05,s(4)-.05,(u,k,t)=>{X2.burst=['#3b2a86','#4c38a3'];X2.sy=1430;const z=sm((k-.68)/.32);view([mix(0,-.1,z),mix(2.3,2.45,z),mix(5.3,1.35,z)],[mix(.15,-.15,z),mix(2.15,2.45,z),0]);perfil(t,{face:talk(t,{eye:'n',px:-.6,brow:.4})});for(let i=0;i<7;i++){const q=(u*1.1+i/7)%1;ola(i,.1-.38*q,2.0+.5*q,.15,.12+.85*q,i%2?'#ffe23a':'#ff9f2e',.95*(1-q),0,0,false)}});
// 5 · el hueso refuerza los graves
const dentro=(t,a=1)=>{see('craneo');X2.sky=['#f6e7c6','#e9d3a2'];const p=Math.abs(S(t*13))*a;L.craneo.d.scale.set(.85*(1+.012*p),1+.012*p,.95);L.craneo.alt.forEach(c=>c.forEach(m=>m.scale.set(1+.14*p,1+.14*p,.3+.35*p)));L.craneo.foco.forEach((m,i)=>{m.visible=a>0;m.rotation.z=.35*S(t*3+i*1.3);m.scale.setScalar(1)})};
shot(s(4)-.05,s(5)-.05,(u,k,t)=>{dentro(t);X2.sy=1470;view([0,mix(3.3,2.7,sm(k)),mix(5.6,5.0,sm(k))],[0,2.4,-1]);baj.pose(0,.25,-.2,Math.PI,1.15,t,{toca:1});for(let i=0;i<8;i++){const q=(u*.9+Math.floor(i/2)/4)%1,sx=i%2?1:-1;ola(i,sx*mix(1.9,.6,q),mix(1.6,2.1,q),mix(-.8,1.6,q),.4+2.0*q,i%4<2?'#7b5cff':'#ff4f8b',.9*(1-q),-sx*.35)}});
// 6 · el bajista
shot(s(5)-.05,s(6)-.05,(u,k,t)=>{dentro(t);X2.sy=1480;const g=pop(u/.4);view([mix(.5,-.2,k),mix(1.5,1.9,k),mix(4.9,4.2,k)],[.12,1.75,0],40,.04*S(t*6.5));baj.pose(-.08,.25,-.2,Math.PI*(1-g),1.1,t,{toca:1});for(let i=0;i<4;i++){const q=(u*1.3+i/4)%1;ola(i,0,1.5,-.9,.8+3.6*q,i%2?'#35e0c8':'#ffe23a',.8*(1-q))}});
// 7 · solo lo oyes tu
shot(s(6)-.05,s(7)-.1,(u,k,t)=>{bus(t);X2.sy=1480;view([0,2.5,mix(5.6,5.0,k)],[0,2.25,0]);const q=S(t*6.5);vera.pose({z:.3,side:.14*q,hz:-.25*q,sq:.06*Math.abs(S(t*13)),L:[-.35,.95+.12*q,.6],R:[.75,1.25-.12*q,.45],face:{eye:'shut',mouth:'grin',brow:-.2,blush:1}});for(const[p,X,Z,a,i]of[[bruno,-1.05,-1.2,.35,0],[noa,1.05,-1.3,-.35,1],[senor,.15,-2.0,0,2]])p.pose({x:X,z:Z,ry:a,face:{eye:'half',px:i==1?-.7:i?0:.7,mouth:'flat',brow:i%2?.4:-.2,blink:bl(t+i)}})});
// 8 · el movil graba el aire
shot(s(7)-.1,s(8)-.06,(u,k,t)=>{X2.burst=['#ff8a3c','#ffa35c'];X2.sy=1440;view([0,2.2,5.4],[0,2.1,0]);vera.pose({x:-.58,y:-.1,z:-.1,ry:1.0,...bo(t),R:[.5,.5,.5],face:talk(t,{px:.4,brow:-.1})});movil.put(.66,2.3,.5,1.3,-.45,0,.04);movil.scr(t,{rec:1,amp:.3+env(t)});for(let i=0;i<5;i++){const q=(u*1.3+i/5)%1;ola(i,mix(-.15,.5,q),mix(2.3,2.35,q),mix(.4,.6,q),mix(.25,.75,q),'#fff',S(q*Math.PI),1.05)}});
// 9 · sin bajista
shot(s(8)-.06,s(9)-.08,(u,k,t)=>{X2.burst=['#5a6a9a','#6878aa'];X2.sy=1500;view([0,1.9,mix(5.3,4.9,k)],[0,1.75,0]);movil.put(.42,2.2,-.9,3.0,-.12);movil.scr(t,{rec:1,amp:.25});const g=u<.75,n=g?Math.abs(S(u*15)):0;baj.pose(-.5,.35,.5,g?.7:.1,1.0,t,{triste:1,L:g?[.55,1.5+.1*n,.35+.28*n]:[.42,.55,.25],R:g?[-.4,.8,.3]:[-.42,.55,.25],sinb:0})});
// 10 · como te oyes tu / como te oyen
shot(s(9)-.08,s(10)-.06,(u,k,t)=>{X2.burst=['#6a1fd0','#8a3ff0'];X2.sy=1450;const q=S(t*6.5);view([0,1.55,mix(5.2,4.6,k)],[.05,2.15,0],42,.03*q);vera.pose({x:.2,z:.3,side:.06*q,L:[-.5,.35,.3],R:[.7,.95,.5],hz:-.08*q,face:talk(t,{eye:'n',brow:-.4})});gafas.visible=true;baj.pose(-.78,1.0,-1.1,.2,.95,t,{toca:1});baj.g.visible=true;for(let i=0;i<4;i++){const z=(u*1.4+i/4)%1;ola(i,.05,2.25,.2+.2*z,.5+3*z,i%2?'#ffe23a':'#ff4f8b',.8*(1-z))}});
shot(s(10)-.06,s(11)-.1,(u,k,t)=>{X2.burst=['#c8e03a','#d9ee5c'];X2.sy=1480;view([0,1.5,4.3],[0,.85,0]);const q=pop(u/.2);vera.pose({z:.3,s:mix(1,.52,q),x:.02*S(t*47),L:[-.7,.95,.2],R:[.7,.95,.2],hz:.1*S(t*21),face:talk(t,{eye:'wide',brow:.9,open:.2+env(t)*.6})});for(let i=0;i<3;i++){const z=(u*2.6+i/3)%1;ola(i,0,1.2,.0,.55+.9*z,'#ff2f6d',1-z)}});
// 11 · los amigos
shot(s(11)-.1,wd(11,2)-.06,(u,k,t)=>{bus(t);X2.sy=1480;view([0,2.75,mix(3.7,3.3,k)],[0,2.5,0]);vera.pose({z:.1,hx:.1,face:{eye:'n',px:S(u*9)*.8,brow:.7,mouth:'wavy',t}})});
shot(wd(11,2)-.06,s(12)-.06,(u,k,t)=>{bus(t);X2.sy=1480;view([0,2.5,mix(5.0,4.6,k)],[0,2.3,0]);const q=sm(u/.35);vera.pose({z:.1,L:[-.45,.2,.3],R:[.45,.2,.3],face:{eye:'half',mouth:'flat',brow:-.3,blink:bl(t)}});bruno.pose({x:mix(-1.3,-.86,q),z:.05,ry:.1,hz:-.38*q,y:-.2*q,R:[.35,1.1,.5],face:{eye:u>1.2?'shut':'n',px:.5,py:-.3,mouth:'o',brow:.5}});noa.pose({x:mix(1.3,.88,q),z:.05,ry:-.1,hz:.38*q,y:-.05*q,L:[-.35,1.1,.5],face:{eye:u>1.2?'shut':'n',px:-.5,py:-.3,mouth:'flat',brow:.5}})});
// 12 · la pregunta: el bajista le senala el boton
shot(s(12)-.06,DUR+1,(u,k,t)=>{bus(t);X2.sy=1470;const g=e(12)-s(12)+.1,y=u>g;view([0,2.5,mix(5.0,4.5,sm(u/1.6))],[0,2.3,0]);vera.pose({x:-.1,z:.1,...(y?{}:bo(t)),L:[-.55,.2,.2],R:[.6,.95,.5],hy:y?.35:0,face:y?{eye:'wide',px:.7,brow:1,mouth:'o'}:talk(t,{eye:'n',brow:.3})});movil.put(.58,2.15,.85,1.05,-.25);movil.scr(t,{rec:!y,amp:y?1.3:.5});baj.pose(-.66,1.78,.1,.25,.48,t,{toca:1});
 if(y)for(let i=0;i<4;i++){const q=((u-g)*1.5+i/4)%1;if((u-g)*1.5<i/4)continue;ola(i,.58-.3*q,2.3,.95,.25+1.3*q,i%2?'#ff2f6d':'#ffe23a',1-q,-.3)}});
// =============== SUBTITULOS Y CUADRO ===============
const PQ=/^(de|del|la|el|los|las|le|se|a|en|no|un|una|que|con|su|y|es|te|me|mi|por|al|ha|he|va)$/i;const SB=[];for(const l of LN){let g=null;for(const w of l.w){const n=w[0];if(g&&(g.x+' '+n).length<=15&&!/[.,!?]$/.test(g.x)&&g.n<4&&!(PQ.test(n)&&!PQ.test(g.x.split(' ').pop().replace(/[¡¿]/,'')))){g.x+=' '+n;g.b=w[2];g.n++}else{g={x:n,a:w[1],b:w[2],n:1};SB.push(g)}if(/!$/.test(n)||/bajista|graves|huesos|rara|aire/i.test(n))g.c=1}}
for(let i=0;i<SB.length-1;i++)SB[i].b=Math.min(SB[i+1].a,SB[i].b+.28);SB.at(-1).b+=.35;SB[0].a=0;
window.draw=t=>{t=Math.min(t,DUR-1e-4);X2={sky:DAY};D.forEach(q=>q.visible=false);for(const k in L)L[k].visible=false;L.craneo.foco.forEach(m=>m.visible=true);hemi.intensity=1.75;hemi.color.set('#fff6ea');sun.intensity=2.1;
 const q=A.find(a=>t>=a[0]-1e-6&&t<a[1]-1e-6)||A.at(-1);q[2](t-q[0],clamp((t-q[0])/(q[1]-q[0])),t);
 cam.updateMatrixWorld();r.setClearAlpha(0);r.render(Sc,cam);
 const g=x.createLinearGradient(0,0,0,H*.75);g.addColorStop(0,X2.sky[0]);g.addColorStop(1,X2.sky[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
 if(X2.burst){x.fillStyle=X2.burst[0];x.fillRect(0,0,W,H);x.fillStyle=X2.burst[1];for(let i=0;i<14;i++){const a=i/14*TAU+t*.4;x.beginPath();x.moveTo(540,900);x.arc(540,900,1500,a,a+TAU/28);x.fill()}}
 x.drawImage(gl,0,0);if(X2.flash>0){x.fillStyle=`rgba(255,250,235,${X2.flash})`;x.fillRect(0,0,W,H)}
 const b=SB.find(b=>t>=b.a&&t<b.b);if(b){const z=.72+.28*pop((t-b.a)/.1);x.save();x.translate(540,Math.min(1490,X2.sy||1290));x.scale(z,z);let F=112;x.font=F+'px G';const w=x.measureText(b.x).width;if(w>900){F*=900/w;x.font=F+'px G'}x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=26;x.strokeStyle='#15101f';x.strokeText(b.x,0,7);x.strokeText(b.x,0,0);x.fillStyle=b.c?'#ffdf2e':'#fff';x.fillText(b.x,0,0);x.restore()}
};
window.STARTS=[...Array(10)].map((_,i)=>Math.round(i*DUR*3)/30);window.DUR=DUR;window.SHOTS=A.map(a=>[a[0],a[1]]);draw(0);window.ready=true;
