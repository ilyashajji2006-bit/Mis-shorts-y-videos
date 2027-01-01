// La uva de agosto: salon en Nochevieja, dormitorio, clase, pasillo, bajo el sofa y playa. Personajes originales.
import {T,W,H,TAU,clamp,mix,sm,pop,rnd,S,C,toon,flat,mesh,box,ball,cyl,cap,tor,lathe,grp,ctex,person,curls,helmet} from './lib.js';
const tl=await(await fetch('tl.json')).json();await document.fonts.load('60px G');
const DUR=tl.dur,LN=tl.lines,s=i=>LN[i].s,e=i=>LN[i].e,wd=(i,k)=>LN[i].w[k][1];
const env=t=>{const x=t*30,i=Math.floor(x);return mix(tl.env[i]||0,tl.env[i+1]||0,x-i)};
const o=document.getElementById('o'),x=o.getContext('2d'),gl=document.createElement('canvas');
const r=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.toneMapping=T.NoToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
const Sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.05,400);
const hemi=new T.HemisphereLight('#fff6ea','#b9a7d8',1.75);Sc.add(hemi);const sun=new T.DirectionalLight('#fff0d2',2.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:11,bottom:-9,near:1,far:60});sun.shadow.bias=-.0012;sun.shadow.normalBias=.03;Sc.add(sun,sun.target);
const L={},loc=k=>L[k]=grp(Sc),D=[],dyn=g=>{D.push(g);return g},act=grp(Sc);
const plane=(p,w,h,m,x,y,z,rx=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.x=rx;q.receiveShadow=true;p.add(q);return q};
const tarima=(a,b)=>new T.MeshToonMaterial({gradientMap:toon('#fff').gradientMap,map:ctex(512,512,(g,w)=>{g.fillStyle=b;g.fillRect(0,0,w,w);for(let i=0;i<4;i++)for(let j=0;j<3;j++){g.fillStyle=a[Math.floor(rnd(i*5+j*3)*a.length)];g.fillRect(i*128+3,j*171+((i%2)*85)-85+3,122,165);g.fillRect(i*128+3,j*171+((i%2)*85)+427,122,165)}},5,5)});
// ---- iconos del calendario: numero grande y dibujo
const HUE=['#5aa9e6','#7cc6fe','#6bcb77','#9ad14b','#ffd93d','#ffb84c','#ff8c42','#ff4d6d','#c77dff','#a05cff','#8d6b94','#3d7fd0'];
const hoja=(n)=>ctex(256,256,(g)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,256,256);g.fillStyle=HUE[n-1];g.fillRect(0,0,256,62);g.fillStyle='#15101f';g.font='150px G';g.textAlign='center';g.textBaseline='middle';g.fillText(n,128,166)});
const globo=n=>{const m=new T.Sprite(new T.SpriteMaterial({map:ctex(128,128,g=>{g.font='92px G';g.textAlign='center';g.textBaseline='middle';g.lineWidth=16;g.lineJoin='round';g.strokeStyle='#2a1040';g.strokeText(n,64,70);g.fillStyle='#fff';g.fillText(n,64,70)}),depthTest:false}));return m};
const MES=[...Array(12)].map((_,i)=>hoja(i+1));
const uvaM=(p,R=.2)=>{const g=grp(p);ball(g,R,'#8fd14a',0,0,0,{s:[1,1.12,1]});ball(g,R*.22,flat('#efffd0'),-R*.4,R*.5,R*.78,{no:1,ns:1});cyl(g,R*.09,R*.12,R*.45,'#7a5230',0,R*1.25,0);return g};
// ================= DECORADOS =================
let CIEL,CAL=[],fuegos=[];
{const g=loc('salon');plane(g,16,14,tarima(['#b9764a','#c4825a','#ad6b42'],'#7d4a2e'),0,0,2,-Math.PI/2);box(g,14,7,.3,'#2f6f7e',0,3.5,-3.2);for(let i=0;i<12;i++)box(g,.1,7,.05,'#2a6472',-6+i*1.1,3.5,-3.03,{no:1,ns:1});box(g,14,.35,.12,'#f4e6d0',0,.18,-3.0);
 cyl(g,2.7,2.7,.04,'#e8506a',0,.02,1.2,{n:40});cyl(g,2.2,2.2,.05,'#ffd9a0',0,.025,1.2,{n:40,no:1});
 // ventana con ciudad
 const v=grp(g,-1.75,3.5,-3.0);CIEL=flat('#ffffff',1,{map:ctex(256,320,(q)=>{const l=q.createLinearGradient(0,0,0,320);l.addColorStop(0,'#141046');l.addColorStop(1,'#5a3a94');q.fillStyle=l;q.fillRect(0,0,256,320);for(let i=0;i<9;i++){q.fillStyle=i%2?'#1a1236':'#241a48';const h=60+rnd(i)*80;q.fillRect(i*30,320-h,30,h);q.fillStyle='#ffd76a';for(let j=0;j<6;j++)if(rnd(i*9+j)>.4)q.fillRect(i*30+6+(j%2)*11,320-h+10+(j>>1)*20,7,9)}})});
 plane(v,2.0,2.5,CIEL,0,0,.05);for(const q of[-1,1]){box(v,.16,2.8,.2,'#fff6e2',q*1.05,0,.1);box(v,2.26,.16,.2,'#fff6e2',0,q*1.32,.1);box(v,.75,3.4,.16,'#ffb84c',q*1.5,-.1,.28,{b:.07})}box(v,.08,2.5,.1,'#fff6e2',0,0,.1);cyl(v,.05,.05,4.2,'#d8a23a',0,1.72,.3,{r:[0,0,1.57]});
 for(let i=0;i<4;i++){const f=grp(v,[-.5,.45,.1,-.2][i],[.5,.75,.1,.9][i],.08);for(let j=0;j<12;j++){const a=j/12*TAU;ball(f,.045,flat(['#ff5f8a','#ffe23a','#59e0ff','#9dff7a'][i]),C(a)*.36,S(a)*.36,0,{no:1,ns:1});ball(f,.03,flat('#fff'),C(a+.26)*.2,S(a+.26)*.2,0,{no:1,ns:1})}fuegos.push(f)}
 // calendario de 12 hojas
 const c=g.cal=grp(g,1.55,3.45,-2.98);box(c,2.3,2.95,.1,'#7a3f8f',0,0,0);for(let i=0;i<12;i++){const h=grp(c,-.7+(i%3)*.7,1.02-Math.floor(i/3)*.68,.08);box(h,.62,.6,.05,'#fffaf0',0,0,0);plane(h,.58,.56,flat('#fff',1,{map:MES[i]}),0,0,.035);CAL.push(h)}
 // guirnalda
 const cs=['#ff5f5f','#ffd23f','#45c26a','#59c8ff','#ff8ac0'];for(let i=0;i<19;i++){const k=i/18,X=mix(-4.2,4.2,k),Y=5.55-.7*Math.abs(S(k*TAU));ball(g,.11,flat(cs[i%5]),X,Y,-2.8)}
 // sofa y base del robot
 const f=g.sofa=grp(g,2.6,0,-1.5);box(f,3.2,.55,1.4,'#f07b3f',0,.62,0,{b:.16});box(f,3.2,1.2,.45,'#e0672c',0,1.2,-.65,{b:.18});for(const q of[-1,1]){box(f,.42,1.0,1.5,'#e0672c',q*1.65,.8,0,{b:.18});cyl(f,.07,.05,.35,'#5a3322',q*1.4,.17,.5)}box(f,.7,.7,.25,'#ffd23f',-.8,1.2,-.25,{b:.12,r:[-.3,.2,.2]});}
{const g=loc('cuarto');plane(g,16,14,tarima(['#d9b48a','#e2c099'],'#b08860'),0,0,2,-Math.PI/2);box(g,14,7,.3,'#ffcf6b',0,3.5,-3);for(let i=0;i<16;i++)ball(g,.12,flat('#ffe19a'),-3.2+(i%4)*2.1+((i>>2)%2)*1,1.4+(i>>2)*1.2,-2.86,{no:1,ns:1,s:[1,1,.2]});
 box(g,3.4,.5,2.2,'#f4efe6',1.6,.6,-1.5,{b:.15});box(g,3.4,.22,1.7,'#37a8e0',1.6,.9,-1.2,{b:.1});box(g,3.6,1.7,.2,'#8a5a34',1.6,.85,-2.7);box(g,1,.3,.7,'#fff',.7,1.05,-2.1,{b:.14});
 const v=grp(g,-1.5,3.5,-2.8);plane(v,1.9,2.2,flat('#7fd8ff'),0,0,.05);ball(v,.34,flat('#ffe23a'),.35,.45,.06,{s:[1,1,.1]});for(const q of[-1,1]){box(v,.15,2.5,.18,'#fff',q*1,0,.1);box(v,2.15,.15,.18,'#fff',0,q*1.18,.1)}box(v,.07,2.2,.1,'#fff',0,0,.1);
 const h=grp(g,1.15,3.85,-2.8);h.rotation.z=.04;box(h,1.45,1.5,.08,'#ff8c42',0,0,0);plane(h,1.3,1.35,flat('#fff',1,{map:ctex(256,256,q=>{q.fillStyle='#fffaf0';q.fillRect(0,0,256,256);q.fillStyle='#ff8c42';q.fillRect(0,0,256,56);q.fillStyle='#fff';q.font='50px G';q.textAlign='center';q.textBaseline='middle';q.fillText('7',128,32);q.fillStyle='#15101f';q.font='160px G';q.fillText('31',128,166)})}),0,0,.06)}
{const g=loc('clase');plane(g,16,16,tarima(['#cfd8dc','#c3ced3'],'#9fb0b8'),0,0,2,-Math.PI/2);box(g,14,7,.3,'#e9f2d8',0,3.5,-3.6);box(g,5.0,2.5,.14,'#8d99a6',0,3.4,-3.4);plane(g,4.7,2.25,flat('#fff',1,{map:ctex(940,450,q=>{q.fillStyle='#fdfefe';q.fillRect(0,0,940,450);q.strokeStyle='#2f6fd0';q.lineWidth=9;q.lineCap='round';q.beginPath();q.moveTo(80,370);q.lineTo(80,60);q.moveTo(80,370);q.lineTo(380,370);q.moveTo(90,340);q.quadraticCurveTo(230,320,360,80);q.stroke();q.fillStyle='#e8304a';q.font='76px G';q.fillText('x² + 7 = 88',470,140);q.fillStyle='#2f9d5a';q.fillText('√144 ÷ 3',490,260);q.strokeStyle='#e8304a';q.beginPath();q.arc(800,360,56,0,TAU);q.moveTo(800,360);q.lineTo(856,360);q.stroke()})}),0,3.4,-3.31);
 const h=grp(g,2.35,5.35,-3.4);cyl(h,.42,.42,.1,'#fff',0,0,0,{r:[1.57,0,0]});box(h,.05,.3,.04,flat('#15101f'),0,.1,.07,{no:1});box(h,.2,.05,.04,flat('#15101f'),.08,0,.07,{no:1});
 g.mesa=(X,Z)=>{const m=grp(g,X,0,Z);box(m,1.25,.1,.75,'#59b7a3',0,1.0,0);for(const q of[-1,1])box(m,.08,1,.6,'#59606b',q*.52,.5,0)};g.mesa(-1.75,-.7);g.mesa(1.75,-.7);g.mesa(-1.35,-2.3);g.mesa(1.35,-2.3)}
{const g=loc('pasillo');plane(g,8,60,tarima(['#f0e4c8','#e6d6b2'],'#cbb68c'),0,0,-18,-Math.PI/2);for(const q of[-1,1]){box(g,.3,7,60,'#f2f5ea',q*3,3.5,-18);for(let i=0;i<22;i++){box(g,.45,3.2,1.0,['#ff6f59','#43aa8b','#f9c74f','#577590'][(i+(q>0?1:0))%4],q*2.75,1.6,4-i*1.1,{b:.04});box(g,.05,.22,.08,'#fff',q*2.5,1.7,4.3-i*1.1,{no:1});for(let j=0;j<3;j++)box(g,.04,.05,.5,flat('#15101f',.35),q*2.51,2.5+j*.16,4-i*1.1,{no:1,ns:1})}}for(let i=0;i<8;i++)box(g,2.2,.08,.6,flat('#fffbe0'),0,6.2,2-i*3.2,{no:1});box(g,7,8,.3,'#d9e4cf',0,3.5,-26)}
{const g=loc('playa');plane(g,120,40,toon('#ffe0a0'),0,0,6,-Math.PI/2);const mar=g.mar=plane(g,300,160,flat('#fff',1,{map:ctex(512,512,(q,w)=>{q.fillStyle='#17b3c9';q.fillRect(0,0,w,w);q.strokeStyle='#8ff0f0';q.lineWidth=8;q.lineCap='round';for(let i=0;i<20;i++){const X=rnd(i)*440,Y=rnd(i+.4)*500;q.beginPath();q.moveTo(X,Y);q.quadraticCurveTo(X+20,Y-14,X+40,Y);q.quadraticCurveTo(X+60,Y+14,X+76,Y);q.stroke()}},12,7)}),0,.03,-92,-Math.PI/2);
 g.esp=box(g,120,.06,1.0,flat('#fff'),0,.05,-12,{no:1,ns:1});for(let i=0;i<26;i++)ball(g,.09,'#f0c878',(rnd(i)-.5)*12,.02,-6+rnd(i+.3)*13,{no:1,s:[1,.4,1]});
 for(let i=0;i<6;i++){const n=grp(g,-26+i*11,10+rnd(i)*9,-60);for(let j=0;j<5;j++)ball(n,1.6+rnd(i*5+j)*1.6,flat('#fff'),(j-2)*1.9,rnd(i+j*3)*1.4,0,{no:1,ns:1})}
 ball(g,3,flat('#ffe23a'),7,24,-60,{no:1,ns:1});
 for(const[X,Z,k]of[[-9,-9,1],[10,-8,1.2]]){const c=grp(g,X,0,Z);c.scale.setScalar(k);mesh(c,new T.ConeGeometry(1.8,2.4,7),'#a88a78',0,1,0);mesh(c,new T.ConeGeometry(1.2,1.6,7),'#97796a',1.5,.6,.6)}
 const p=g.som=grp(g,1.15,0,-.6);p.rotation.z=-.1;cyl(p,.05,.05,4,'#fff',0,2,0);for(let i=0;i<10;i++)mesh(p,new T.ConeGeometry(1.75,.75,4,1,false,i/10*TAU,TAU/10),toon(i%2?'#ff4d6d':'#fff',{side:T.DoubleSide}),0,3.95,0,{no:1});ball(p,.1,'#ffd23f',0,4.4,0);
 const h=g.ham=grp(g,0,0,0);for(const q of[-1,1]){box(h,.1,.1,2.2,'#fff',q*.62,.5,.2);for(const z of[-.7,1.1])box(h,.1,.5,.1,'#fff',q*.62,.25,z)}for(let i=0;i<8;i++)box(h,1.15,.07,.2,i%2?'#ffd23f':'#19b5a5',0,.57,1.15-i*.25);const b=grp(h,0,.57,-.8);b.rotation.x=-.75;for(let i=0;i<5;i++)box(b,1.15,.07,.2,i%2?'#19b5a5':'#ffd23f',0,.12+i*.24,0,{r:[1.57,0,0]});
 const m=g.coco=grp(g,-1.05,0,.3);cyl(m,.35,.35,.06,'#c98a4a',0,.7,0);cyl(m,.05,.07,.7,'#c98a4a',0,.35,0);ball(m,.22,'#7a4a26',0,.92,0);cyl(m,.2,.2,.04,flat('#fff'),0,1.06,0);cyl(m,.025,.025,.5,'#ff4d6d',.08,1.25,0,{r:[0,0,-.3]});
 const c=g.cas=grp(g,-1.5,0,2.0);for(const[X,Z,q]of[[0,0,.55],[-.45,.1,.4],[.45,.1,.4]]){cyl(c,q*.45,q*.55,q*1.6,'#f2c679',X,q*.8,Z);mesh(c,new T.ConeGeometry(q*.5,q*.7,14),'#e8b45e',X,q*1.95,Z)}}
{const g=loc('bajo');plane(g,14,14,tarima(['#b9764a','#c4825a','#ad6b42'],'#7d4a2e'),0,0,0,-Math.PI/2);box(g,14,3,.3,'#2f6f7e',0,2.6,-5);box(g,8,1.2,2.6,'#8a3f1c',0,1.45,.75,{b:.05});box(g,8,1.2,.2,'#f07b3f',0,1.5,-.6,{b:.08});for(const q of[-1,1])cyl(g,.12,.08,.86,'#5a3322',q*1.55,.43,-.4);
 for(let i=0;i<5;i++){const p=grp(g,[-.62,.62,-.5,.95,.3][i],.06,[.3,.5,1.0,-.1,1.1][i]);for(let j=0;j<6;j++)ball(p,.055,'#a9a2b5',(rnd(i+j)-.5)*.14,rnd(i*3+j)*.06,(rnd(i*7+j)-.5)*.12,{no:j>2})}
 const c=grp(g,-.95,.08,.1);cap(c,.09,.3,'#ff5f8a',0,0,0,{r:[1.57,0,.6]});cap(c,.09,.2,'#fff',.2,0,.16,{r:[1.57,0,1.9]});cyl(g,.13,.13,.04,'#ffd23f',.6,.03,.75)}
// =============== PERSONAJES ===============
const P=o=>{const p=person(act,{leg:.9,w:.8,h:1.08,R:.46,nose:.13,...o});dyn(p.g);return p};
const hood=c=>({b,h})=>{tor(b,.27,.1,c,0,.9*h,-.06,{r:[1.45,0,0]});for(const q of[-1,1]){cyl(b,.018,.018,.28,'#fff',q*.09,.68*h,.31,{no:1,r:[-.25,0,0]})}box(b,.42,.2,.08,c,0,.32,.32,{b:.04})};
const flequi=(c,c2)=>(g,R)=>{helmet(c,1.5)(g,R);for(let i=0;i<6;i++)mesh(g,new T.ConeGeometry(R*.24,R*.75,8),i>3?c2:c,-R*.62+i*R*.25,R*.72,R*.62,{r:[2.5,0,.35-i*.07]});for(let i=0;i<5;i++)mesh(g,new T.ConeGeometry(R*.26,R*.7,8),i%2?c2:c,-R*.5+i*R*.25,R*1.08,-R*.1+.05*i,{r:[-.35,0,.5-i*.25]})};
const dani=P({skin:'#dca07a',lid:'#c98d68',shirt:'#7b5cff',sleeve:'#7b5cff',sl2:'#7b5cff',pants:'#2b3048',leg2:'#2b3048',shoe:'#ff5f5f',browc:'#1b1a2e',hair:flequi('#1f2036','#35e0c8'),extra:hood('#6a4be8')});
const flot=dyn(grp(dani.b));tor(flot,.56,.2,'#ff5f8a',0,.16,0,{r:[1.57,0,0]});for(let i=0;i<6;i++)ball(flot,.13,'#fff',C(i*1.047+.5)*.6,.24,S(i*1.047+.5)*.6,{no:1,s:[1,.9,1]});
const buzo=dyn(grp(dani.hd));{const R=.46;box(buzo,.72,.34,.1,'#19b5a5',0,R*1.62,R*.86,{b:.1});box(buzo,.6,.22,.06,flat('#c8f4ff'),0,R*1.62,R*.98,{b:.08,no:1});tor(buzo,.44,.05,'#19b5a5',0,R*1.45,-.02,{r:[1.5,0,0]});cyl(buzo,.045,.045,.75,'#ffd23f',-.51,R*1.75,.05,{r:[0,0,.06]});ball(buzo,.07,'#ff5f5f',-.535,R*2.62,.05)}
const lucia=P({skin:'#dca07a',shirt:'#ffd23f',skirt:'#ff5f8a',legc:'#dca07a',leg2:'#dca07a',sl2:'#dca07a',s:.78,R:.52,leg:.7,browc:'#1b1a2e',hair:(g,R)=>{helmet('#1f2036',1.5)(g,R);for(const q of[-1,1]){ball(g,R*.42,'#1f2036',q*R*1.12,R*.55,-.05);ball(g,R*.3,'#1f2036',q*R*1.35,R*.15,-.05);tor(g,R*.2,.04,'#35e0c8',q*R*.92,R*.62,-.03,{r:[0,1.57,0]})}}});
const gorro=dyn(grp(lucia.hd));mesh(gorro,new T.ConeGeometry(.26,.6,18),'#35e0c8',0,1.28,0);ball(gorro,.09,'#ff5f8a',0,1.6,0);
const papa=P({skin:'#d69a72',shirt:'#c8344a',sleeve:'#c8344a',sl2:'#c8344a',pants:'#3a3a55',w:1.12,h:1.1,browc:'#2a2030',hair:(g,R)=>{for(const q of[-1,1])ball(g,R*.35,'#2a2030',q*R*.85,R*.25,-R*.2);cap(g,R*.12,R*.5,'#2a2030',0,-R*.27,R*.98,{r:[0,0,1.57]})}});
const mama=P({skin:'#e3ab86',shirt:'#1f8f7a',skirt:'#1f8f7a',sl2:'#e3ab86',legc:'#e3ab86',leg2:'#e3ab86',browc:'#6a2a1a',hair:(g,R)=>{helmet('#a8432a',1.6)(g,R);for(const q of[-1,1])ball(g,R*.45,'#a8432a',q*R*.8,-R*.35,-R*.3,{s:[.8,1.3,.8]})}});
const profe=P({skin:'#a86c48',shirt:'#e9e2f2',sleeve:'#e9e2f2',sl2:'#e9e2f2',pants:'#4a4f70',leg2:'#4a4f70',h:1.2,browc:'#d8d8e0',hair:(g,R)=>{for(let i=0;i<9;i++){const a=i/9*TAU;if(S(a)>.55)continue;ball(g,R*.34,'#e6e6ee',C(a)*R*.85,R*.35,S(a)*R*.8)}},extra:({hd,R,b})=>{for(const q of[-1,1])tor(hd,R*.32,.025,flat('#2b3048'),q*R*.33,R*.93,R*1.03,{no:1,ns:1});box(b,.13,.5,.05,'#ff8c42',0,.62,.36,{r:[-.15,0,0]})}});
const c1=P({skin:'#8a5236',shirt:'#ff8c42',sleeve:'#ff8c42',pants:'#33498f',leg2:'#33498f',browc:'#20141a',hair:curls('#20141a',19,.34)}),c2=P({skin:'#f2c6a2',stripe:['#e8304a','#fff',5],pants:'#2b3048',leg2:'#2b3048',browc:'#b8762a',hair:(g,R)=>{helmet('#e8a83c',1.5)(g,R);ball(g,R*.36,'#e8a83c',0,R*1.15,-R*.5)}}),c3=P({skin:'#e9b58c',shirt:'#43aa8b',sleeve:'#43aa8b',sl2:'#43aa8b',pants:'#5a4a7a',leg2:'#5a4a7a',browc:'#5a2f1a',hair:flequi('#6a3a22','#8a5232')}),c4=P({skin:'#c98a5e',shirt:'#ff8ac0',pants:'#33498f',leg2:'#33498f',browc:'#2a1a3a',hair:(g,R)=>{helmet('#3a2450',1.6)(g,R);for(let i=0;i<4;i++)ball(g,R*.34,'#3a2450',R*.2,R*.6-i*R*.45,-R*.95)}});
const aros=[c1,c2,c3,c4].map((p,i)=>{const g=dyn(grp(p.b));tor(g,.54,.17,['#59c8ff','#ffd23f','#ff5f8a','#9dff7a'][i],0,.18,0,{r:[1.57,0,0]});return g});
// ---- robot aspirador (original): disco crema, visor negro con ojos de luz
const rob=(()=>{const g=dyn(grp(Sc)),b=grp(g);cyl(b,.7,.74,.3,'#fff1dc',0,.24,0,{n:40});cyl(b,.75,.75,.09,'#ff7a45',0,.17,0,{n:40});cyl(b,.24,.28,.13,'#ff7a45',0,.45,-.1,{n:26});const led=ball(b,.06,flat('#5dff9a'),0,.54,-.1);
 const c=document.createElement('canvas');c.width=512;c.height=256;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const v=grp(b,0,.52,.36);v.rotation.x=-.18;box(v,.98,.52,.2,'#1b1a2e',0,.05,.1,{b:.1});plane(v,.92,.46,new T.MeshBasicMaterial({map:t,transparent:true}),0,.05,.206);const q=c.getContext('2d');
 const w=[];for(const k of[-1,1])w.push(cyl(g,.14,.14,.1,'#2b3048',k*.5,.13,0,{r:[0,0,1.57]}));for(const k of[-1,1])for(let i=0;i<3;i++)cyl(b,.012,.012,.34,'#2b3048',k*.62+i*.03*k,.08,.5+i*.06,{r:[1.2,k*.6*(i-1),0],no:1});
 const gaf=grp(v,0,.08,.26);for(const k of[-1,1])box(gaf,.42,.3,.07,'#ff2f63',k*.235,0,0,{b:.1});for(const k of[-1,1])box(gaf,.33,.21,.05,flat('#22182e'),k*.235,0,.025,{b:.08,no:1});box(gaf,.16,.05,.06,'#ff2f63',0,.06,0);
 const gor=grp(b,0,.5,-.1);mesh(gor,new T.ConeGeometry(.24,.6,18),'#7b5cff',0,.3,0);ball(gor,.09,'#ffd23f',0,.63,0);
 const face=(m,t,px=0)=>{q.clearRect(0,0,512,256);q.lineCap='round';q.lineWidth=26;const col=m=='mal'?'#ff5a4a':m=='amor'?'#ff6fae':'#5df0ff';q.strokeStyle=q.fillStyle=col;const bl=(t%2.7)<.1;for(const s of[-1,1]){const X=256+s*105+px*30,Y=108;if(m=='feliz'){q.beginPath();q.moveTo(X-44,Y+22);q.quadraticCurveTo(X,Y-52,X+44,Y+22);q.stroke()}else if(m=='amor'){const k=1.25;q.beginPath();q.moveTo(X,Y+44*k*.8);q.bezierCurveTo(X-56*k,Y,X-34*k,Y-44*k,X,Y-14*k);q.bezierCurveTo(X+34*k,Y-44*k,X+56*k,Y,X,Y+44*k*.8);q.fill()}else{q.beginPath();q.roundRect(X-32,Y-(bl?6:44),64,bl?12:88,24);q.fill();if(m=='mal'){q.fillStyle='#1b1a2e';q.beginPath();q.moveTo(X-50,Y-60);q.lineTo(X+50,Y-60);q.lineTo(X+50,Y-10-s*28);q.lineTo(X-50,Y-10+s*28);q.fill();q.fillStyle=col}}}
  q.lineWidth=18;q.beginPath();if(m=='n'){q.moveTo(232,196);q.lineTo(280,196)}else{q.moveTo(206,182);q.quadraticCurveTo(256,232,306,182)}q.stroke();t.needsUpdate};
 return{g,b,v,gaf,gor,led,w,tex:t,pose:(X,Y,Z,ry,k,m,t0,op={})=>{g.visible=true;g.position.set(X,Y,Z);g.rotation.set(op.rx||0,ry,op.rz||0);g.scale.setScalar(k);gaf.visible=!!op.gaf;gor.visible=!!op.gor;b.position.y=op.by||0;b.scale.set(1+(op.sq||0)*.5,1-(op.sq||0),1+(op.sq||0)*.5);face(m,t0,op.px||0);t.needsUpdate=true}}})();
// =============== OBJETOS ===============
const mesa=dyn(grp(act));{box(mesa,4.6,.14,1.5,'#fff6e2',0,1.38,0,{b:.06});box(mesa,4.64,.4,1.54,'#e8304a',0,1.2,0,{b:.06});for(const q of[-1,1])box(mesa,.16,1.2,.16,'#6a3f22',q*2,.6,0)}
const plato=(n,R=.62)=>{const g=dyn(grp(act));lathe(g,[[0,.02],[.6*R,.02],[R,.12],[R*.98,.15],[.6*R,.06],[0,.06]],'#fff',0,0,0);g.u=[];for(let i=0;i<n;i++){const a=i<8?i/8*TAU:(i-8)/4*TAU+.4,q=i<8?.68:.28,v=uvaM(g,.125*R/.62);v.position.set(C(a)*R*q,.17,S(a)*R*q);g.u.push(v)}return g};
const pl=[plato(12),plato(12,.5),plato(12,.5),plato(12,.5)];
const uva=dyn(uvaM(Sc,.2)),uvas=[...Array(12)].map((_,i)=>{const g=dyn(uvaM(Sc,.3)),b=globo(i+1);b.scale.setScalar(.62);b.position.set(0,0,.36);g.add(b);b.renderOrder=5;return g});
const H8=dyn(grp(Sc));box(H8,1.5,1.45,.1,'#fffaf0',0,0,0);plane(H8,1.4,1.36,flat('#fff',1,{map:MES[7]}),0,0,.06);
const humo=[...Array(16)].map((_,i)=>dyn(ball(Sc,.3,flat(i%3?'#fff':'#ffe9a8'),0,0,0,{ns:1})));const puf=(X,Y,Z,u,R=1.3,d=.55)=>{const k=u/d;if(k<0||k>1)return;humo.forEach((m,i)=>{const a=i/16*TAU,q=pop(k)*R*(.6+.5*rnd(i));m.visible=true;m.position.set(X+C(a)*q,Y+S(a)*q,Z+(rnd(i+.4)-.3)*.5);m.scale.setScalar((1-k)*(1.0+rnd(i+.7))*R*.8+.001)})};
const male=dyn(grp(act));box(male,1.3,.95,.5,'#ff7a45',0,.6,0,{b:.14});for(const q of[-1,1]){box(male,.1,.97,.53,'#d95a28',q*.38,.6,0);cyl(male,.09,.09,.1,'#2b3048',q*.45,.09,0,{r:[0,0,1.57]})}tor(male,.2,.045,'#2b3048',0,1.08,0,{a:Math.PI});
const exam=dyn(grp(Sc));box(exam,1.7,2.3,.04,'#fff',0,0,0,{b:.02});plane(exam,1.6,2.2,flat('#fff',1,{map:ctex(400,550,q=>{q.fillStyle='#fff';q.fillRect(0,0,400,550);q.strokeStyle='#8794a8';q.lineWidth=9;q.lineCap='round';for(let i=0;i<7;i++){q.beginPath();q.moveTo(40,170+i*52);q.lineTo(230+rnd(i)*60,170+i*52);q.stroke()}q.strokeStyle='#e8304a';q.lineWidth=13;for(let i=0;i<7;i+=1){q.beginPath();q.moveTo(330,155+i*52);q.lineTo(358,183+i*52);q.moveTo(358,155+i*52);q.lineTo(330,183+i*52);q.stroke()}q.beginPath();q.arc(320,75,52,0,TAU);q.stroke();q.fillStyle='#e8304a';q.font='86px G';q.textAlign='center';q.textBaseline='middle';q.fillText('0',320,82)})}),0,0,.03);
const tarta=dyn(grp(act));{cyl(tarta,1.0,1.0,.08,'#fff',0,.04,0,{n:30});cyl(tarta,.8,.8,.5,'#ff8ac0',0,.33,0,{n:30});cyl(tarta,.55,.55,.42,'#fff1dc',0,.79,0,{n:30});for(let i=0;i<12;i++)ball(tarta,.1,'#fff',C(i/12*TAU)*.78,.58,S(i/12*TAU)*.78);tarta.v=[];for(let i=0;i<5;i++){const X=C(i/5*TAU)*.33,Z=S(i/5*TAU)*.33;cyl(tarta,.035,.035,.35,['#59c8ff','#ffd23f','#7b5cff'][i%3],X,1.16,Z);tarta.v.push(ball(tarta,.07,flat('#ffb01e'),X,1.42,Z,{s:[.8,1.4,.8],ns:1}))}}
const base=dyn(grp(act));{box(base,1.5,1.0,.35,'#fff1dc',0,.5,0,{b:.14});box(base,1.54,.14,.4,'#ff7a45',0,.2,0,{b:.05});box(base,.7,.8,.06,'#1b1a2e',0,.6,.16,{b:.1});box(base,1.6,.06,1.2,'#ff7a45',0,.04,.6);const q=flat('#5dff9a');box(base,.09,.4,.04,q,.03,.72,.19,{no:1,r:[0,0,-.5]});box(base,.09,.4,.04,q,-.03,.48,.19,{no:1,r:[0,0,-.5]});box(base,.26,.07,.04,q,0,.6,.19,{no:1})}
const falta=dyn(grp(Sc));{falta.position.set(.27,.22,1.0);const m=flat('#ffffff');for(let i=0;i<14;i++){const a=i/14*TAU;box(falta,.2,.05,.05,m,C(a)*.62,0,S(a)*.62,{no:1,ns:1,r:[0,-a+1.57,0]})}for(const[X,Y,w,h]of[[-.2,.52,.22,.05],[.2,.52,.22,.05],[-.2,.1,.22,.05],[.2,.1,.22,.05],[-.45,.31,.05,.2],[.45,.31,.05,.2]])box(falta,w,h,.05,m,X,Y,.4,{no:1,ns:1})}
const lint=dyn(grp(act));cyl(lint,.09,.07,.5,'#2b3048',0,0,0,{r:[1.57,0,0]});cyl(lint,.15,.1,.16,'#ffd23f',0,0,-.3,{r:[1.57,0,0]});
const ojosG=dyn(grp(Sc));const conf=[...Array(46)].map((_,i)=>dyn(box(Sc,.09,.13,.015,flat(['#ff5f8a','#ffe23a','#59e0ff','#9dff7a','#b78bff'][i%5]),0,0,0,{no:1,ns:1})));
const confeti=(t,w=3,h=5,z=0)=>conf.forEach((m,i)=>{m.visible=true;m.position.set((rnd(i)-.5)*2*w+.15*S(t*3+i),h-((t*(.9+rnd(i+.3)*.8)+rnd(i+.6)*h)%h),z+(rnd(i+.8)-.5)*3);m.rotation.set(t*3+i,t*2+i*2,i)});
const tabla=dyn(grp(Sc));cap(tabla,.55,2.2,'#ffd23f',0,0,0,{r:[1.57,0,0],s:[1,1,.16]});box(tabla,.1,.02,2.9,flat('#ff4d6d'),0,.09,0,{no:1});
// =============== TOMAS ===============
let X2={};const DAY=['#1d9be8','#b5efff'],NOC=['#141046','#5a3a94'];
const see=(...k)=>k.forEach(n=>L[n].visible=true),view=(p,l,f=40,ro=0)=>{cam.position.set(...p);cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(...l);cam.rotateZ(ro);sun.target.position.set(l[0],0,l[2]);sun.position.set(l[0]-6,13,l[2]+10)};
const put=(g,x,y,z,k=1,ry=0,rx=0,rz=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(k);g.rotation.set(rx,ry,rz);return g};
const bl=t=>((t+1)%2.9)<.1,bo=t=>({sq:.04*env(t),hz:.04*S(t*7)*env(t),hx:-.07*env(t)});
const walk=(f,a=1)=>({fl:[-.16,Math.max(0,S(f))*.32*a,C(f)*.5*a],fr:[.16,Math.max(0,-S(f))*.32*a,-C(f)*.5*a],by:.07*Math.abs(S(f))*a});
const noche=()=>{hemi.intensity=1.55;hemi.color.set('#ffe9d8');sun.intensity=1.75};
const fuego=t=>fuegos.forEach((f,i)=>{const k=(t*.75+i*.27)%1;f.visible=true;f.scale.setScalar(.15+1.1*pop(k*1.6));f.children.forEach(c=>c.material.transparent=false);if(k>.8)f.visible=false});
const salon=t=>{see('salon');noche();fuego(t)},UP=[-.62,1.35,.2],UPR=[.62,1.35,.2];
const A=[];const shot=(a,b,f)=>A.push([a,b,f]);
// 1 · la uva cae
const c0=wd(0,5)-.12;
shot(0,c0,(u,k,t)=>{salon(t);put(mesa,0,0,.2);put(pl[0],0,1.45,.15,1);pl[0].u[2].visible=false;view([.0,mix(2.75,2.45,k),mix(5.4,4.9,k)],[0,mix(2.2,1.75,k),0],42);
 dani.pose({z:-.95,lean:.2,L:[-.75,.85,.7],R:[mix(.45,.6,k),mix(.95,.75,k),.85],hx:mix(.0,.22,k),face:{eye:'wide',brow:.9,py:mix(0,.8,k),mouth:'scream'}});
 lucia.pose({x:-1.6,z:-1.2,ry:.5,face:{eye:'wide',mouth:'o',px:.5,brow:.5}});papa.pose({x:1.65,z:-1.35,ry:-.45,face:{eye:'wide',mouth:'o',px:-.5,brow:.5}});
 CAL[7].visible=true;put(uva,.62+.05*k,mix(2.75,.75,k*k),1.35,1.15,0,u*2,u*3)});
// 2 · agosto desaparece del calendario
shot(c0,s(1)-.05,(u,k,t)=>{salon(t);const v=wd(0,6)+.12-c0;view([1.55,3.5,mix(2.6,1.7,sm(k))],[1.55,3.4,-3],40);CAL[7].visible=u<v;if(u<v){CAL[7].rotation.z=.14*S(u*45);CAL[7].position.z=.08+.25*sm(u/v);CAL[7].scale.setScalar(1+.25*sm(u/v))}puf(1.55,3.09,-2.6,u-v,.75,.6)});
// 3 · cada uva es un mes
shot(s(1)-.05,s(2)-.05,(u,k,t)=>{X2.burst=['#5b2fc4','#7b4be8'];X2.sy=1470;view([0,3,9.4],[0,3,0],40);for(let i=0;i<12;i++){const q=pop((u-.02-i*.09)/.22);if(u<.02+i*.09)continue;put(uvas[i],-1.2+(i%4)*.8,5.75-Math.floor(i/4)*.92,0,1.12*q,0,0,.08*S(t*6+i))}
 dani.pose({y:-.12,z:.0,...bo(t),L:[-.85,1.35,.25],R:[.85,1.35,.25],hx:-.2,face:{eye:'n',py:-.7,brow:-.2,mouth:'grin',blink:bl(t)}})});
// 4 · once uvas, y la que rueda
const k4=wd(2,3)-.1;
shot(s(2)-.05,k4,(u,k,t)=>{salon(t);CAL[7].visible=true;X2.sy=1520;confeti(t,2.4,6,-1);view([0,2.6,mix(5.6,5.2,k)],[0,2.35,0]);dani.pose({z:.2,...bo(t),L:[-.56,.56,.6],R:[.56,.56,.6],hx:.1,face:{eye:'happy',mouth:'grin',brow:-.2,blush:1}});put(pl[0],0,1.55,1.0,.85,0,.5);pl[0].u.forEach((v,i)=>v.visible=i==0)});
shot(k4,s(3)-.05,(u,k,t)=>{salon(t);CAL[7].visible=true;X2.sy=1580;view([0,.8,5.4],[0,.95,0],44);const q=k;put(uva,mix(-1.3,.1,q),.24,mix(1.9,1.4,q),1.1,0,0,-u*7);rob.pose(mix(.85,.7,sm(q)),0,-.5,mix(-.9,-.3,sm(q)),1,k>.6?'amor':'n',t+.6,{px:mix(-1,-.4,q)})});
// 5 · la maleta
shot(s(3)-.05,s(4)-.04,(u,k,t)=>{see('cuarto');view([mix(-.35,.1,k),2.3,mix(6.9,6.2,k)],[0,2.35,0]);const j=Math.abs(S(t*8.5));dani.pose({x:-.25,y:.35*j,z:.3,L:[-.8,1.4+.1*j,.2],R:[.8,1.4+.1*j,.2],hz:.1*S(t*8.5),face:{eye:'happy',mouth:'grin',brow:-.3,blush:1}});flot.visible=buzo.visible=true;put(male,1.15,0,1.1,1,-.3,0,.05*S(t*17))});
// 6 · clase
const clase=()=>{see('clase');X2.sky=['#e9f2d8','#e9f2d8']},compis=(t,f)=>{[[c1,-1.75,-1.3,.45],[c2,1.75,-1.3,-.45],[c3,-1.35,-2.8,.3],[c4,1.35,-2.8,-.3]].forEach(([p,X,Z,a],i)=>p.pose({x:X,z:Z,ry:a,L:[-.35,.35,.55],R:[.35,.35,.55],face:f(i)}))};
shot(s(4)-.04,wd(4,3)-.06,(u,k,t)=>{see('cuarto');X2.sy=1600;view([.1,2.5,mix(4.6,3.6,sm(k))],[-.1,2.45,0]);dani.pose({z:.3,L:[-.8,1.4,.2],R:[.8,1.4,.2],face:{eye:k>.55?'wide':'happy',mouth:k>.55?'o':'grin',brow:k>.55?.6:-.3}});flot.visible=buzo.visible=true});
shot(wd(4,3)-.06,s(5)-.05,(u,k,t)=>{clase();X2.flash=.55*(1-sm(u/.22));view([0,2.35,mix(7.2,6.5,sm(k))],[0,2.45,0]);dani.pose({z:.4,L:[-.8,mix(1.4,1.25,k),.2],R:[.8,mix(1.4,1.25,k),.2],face:{eye:'wide',px:.7*S(u*5),mouth:'o',brow:.7}});flot.visible=buzo.visible=true;compis(t,i=>({eye:i%2?'half':'n',mouth:'flat',px:i%2?-.7:.7,brow:i%2?-.3:.5}))});
const c6=wd(5,4)-.08;
shot(s(5)-.05,c6,(u,k,t)=>{clase();X2.sy=1500;view([0,2.5,mix(4.9,4.5,k)],[0,2.2,0]);const q=sm(k*1.1);dani.pose({z:.4,sq:.05*q,L:[-.55,mix(1.0,.1,q),.2],R:[.55,mix(1.0,.1,q),.2],hx:.18*q,hz:.1*q,face:{eye:'n',py:.4,mouth:'wavy',t,brow:-.9,tears:u>.7,sadm:1}});flot.visible=buzo.visible=true;flot.scale.set(1+.1*q,1-.75*q,1+.1*q);flot.position.y=-.12*q;buzo.rotation.z=.25*q;compis(t,i=>({eye:'half',mouth:'flat',px:i%2?-.7:.7}))});
shot(c6,s(6)-.05,(u,k,t)=>{clase();X2.sy=1500;view([0,2.4,6.2],[0,2.4,0]);const q=pop(u/.22);profe.pose({x:-.8,z:.1,ry:.25,R:[.75,1.3,.5],L:[-.45,.2,.3],face:{eye:'angry',mouth:'talk',open:.3+env(t),brow:-.8}});put(exam,mix(1.5,.42,q),mix(4.6,2.75,q),1.35,mix(.4,.74,q),-.12,0,.08+.03*S(t*30)*(1-k));dani.pose({x:1.3,z:-1.1,ry:-.3,face:{eye:'wide',px:-.6,mouth:'o',brow:.8}});buzo.visible=true});
// 7 · la tarta de la hermana
const c7=wd(6,6)-.02;
shot(s(6)-.05,s(7)-.05,(u,k,t)=>{const a=t<c7;X2.burst=a?['#ff8ac0','#ffb3d4']:['#5a6a9a','#6c7db0'];X2.sy=1420;view([0,2.35,mix(6.6,5.9,k)],[0,2.2,0]);put(mesa,0,-.75,.9,.8);if(a)confeti(t,2,5,-.5);lucia.pose({z:-.35,s:1.12,...bo(t),L:a?[-.75,1.35,.2]:[-.35,.45,.6],R:a?[.75,1.35,.2]:[.35,.45,.6],hx:a?-.05:.12,face:a?{eye:'happy',mouth:'grin',blush:1}:{eye:'n',py:.6,mouth:u<c7-s(6)+.35?'o':'sad',brow:-1,tears:t>c7+.35,t}});gorro.visible=true;gorro.rotation.z=a?0:.3;
 if(a){put(tarta,0,.4,1.05,.8+.02*S(t*12));tarta.v.forEach((v,i)=>v.scale.set(.8,1.4+.3*S(t*19+i),.8))}puf(0,1.0,1.2,t-c7,1.0,.42)});
// 8 · la persecucion
shot(s(7)-.05,s(8)-.05,(u,k,t)=>{see('pasillo');X2.sy=1440;const b=.03*S(t*31);view([.35,1.7+b,6.2],[0,2.1,0],44,.03*S(t*9));dani.pose({x:-.1,z:mix(1.2,1.9,k),...walk(t*20,1.25),lean:.22,L:[-.75,1.2+.15*S(t*20),.1],R:[.75,1.2-.15*S(t*20),.1],face:{eye:'wide',mouth:'scream',brow:1,px:.3}});buzo.visible=true;
 [[c1,-1.45,-1.4],[c2,1.35,-1.7],[c3,-.65,-2.9],[c4,.8,-3.3]].forEach(([p,X,Z],i)=>{p.pose({x:X,z:Z+mix(0,.9,k),...walk(t*20+i*1.7,1.2),lean:.25,L:[-.6,1.3,.45],R:[.6,1.3+.15*S(t*20+i),.45],face:{eye:'angry',mouth:'scream',brow:-1}});aros[i].visible=true});profe.pose({x:.1,z:-4.6+.7*k,...walk(t*20+4,1.2),L:[-.7,1.5,.2],R:[.7,1.5,.2],lean:.2,face:{eye:'angry',mouth:'scream',brow:-1}})});
// 9 · debajo del sofa
const busca=(u,t,f,X=0)=>{see('bajo');hemi.intensity=1.6;sun.intensity=1.6;X2.sy=1420;dani.pose({x:X-2.2,y:.22,z:-1.15,rz:-1.45,hz:-.0,L:[-.3,1.3,.5],R:[.3,1.2,.7],face:f})};
shot(s(8)-.05,s(9)-.05,(u,k,t)=>{busca(u,t,{eye:'n',px:.9*S(u*4.2),py:.2,mouth:'flat',brow:.4,blink:bl(t)});view([0,.5,mix(3.0,2.15,k)],[0,.5,-.6],40,.02*S(t*2));put(lint,.62+.05*S(u*4),.2,-.1,.7,Math.PI+.35*S(u*4.2),0,0)});
const c9=wd(9,2)-.05;
shot(s(9)-.05,c9,(u,k,t)=>{busca(u,t,{eye:'half',mouth:'flat',brow:-.4});view([0,.5,1.95],[0,.5,-.6],40);put(lint,.62,.2,-.1,.7,Math.PI)});
// 10 · el robot se la come
shot(c9,s(10)-.05,(u,k,t)=>{salon(t);CAL[7].visible=true;X2.sy=1520;const a=.75,b=a+.38,q=sm(u/a),c=clamp((u-a)/.38),y=u>b;view([mix(-.3,.0,k),1.15,mix(4.5,3.9,k)],[0,.42,0],40);rob.pose(0,0,mix(-1.9,.05,q),.06*S(t*20)*(1-q),1,y?'feliz':'amor',t,{sq:y?.2*Math.exp(-(u-b)*5)*Math.cos((u-b)*24):-.06*c,rx:c>0&&!y?-.12*c:0});if(!y)put(uva,.05*S(u*60)*c*(1-c),mix(.31,.47,c),mix(1.2,.72,c*c),1.15*(1-.75*c*c*c),0,c*9,.1*S(t*9)*(1-c))});
// 11 · la base vacia
shot(s(10)-.05,s(11)-.06,(u,k,t)=>{see('salon');fuegos.forEach(f=>f.visible=false);X2.sy=1160;view([mix(-.2,.0,k),2.0,mix(7.0,5.9,sm(k))],[0,1.55,0]);put(base,.36,.04,.3,.85,-.15);falta.visible=u%.5<.36;dani.pose({x:-.5,z:.2,ry:.25*(1-sm((u-.9)/.3)),L:[-.55,.1,.1],R:[.42,1.18,.42],bR:[1,-.6,0],hx:mix(.22,-.05,sm((u-.9)/.3)),hz:.12,face:u<.95?{eye:'n',px:.7,py:.8,mouth:'flat',brow:.5}:{eye:'wide',mouth:'o',brow:.9}})});
// 12 · agosto entero para el
const playa=t=>{see('playa');X2.sky=DAY;L.playa.esp.visible=true;L.playa.esp.position.z=-12+.5*S(t*1.6)};
const c11=wd(11,2)-.06;
shot(s(11)-.06,c11,(u,k,t)=>{playa(t);const q=pop(u/.3);view([mix(-.7,-.35,q),2.9,mix(6.4,5.0,q)],[.0,1.3,0],40);rob.pose(0,.98,-.12,-.1,1.0,'feliz',t,{gaf:1,rx:-.2,by:.03*S(t*8)})});
const c12=wd(11,7)-.1;
shot(c11,c12,(u,k,t)=>{playa(t);X2.sy=1440;L.playa.som.visible=L.playa.ham.visible=L.playa.coco.visible=L.playa.cas.visible=false;view([0,1.9,-10.5],[0,1.5,-17],42,.05*S(t*2.4));L.playa.esp.visible=false;const w=S(u*3.4);for(let i=0;i<7;i++){const m=humo[[1,2,4,5,7,8,10][i]];m.visible=true;m.position.set(-1.2+i*.36,.25+.25*S(t*7+i),-17.4);m.scale.setScalar(1.5+.4*S(t*6+i))}put(tabla,.0,.45+.18*S(t*4.2),-16.5,1,.45+.2*w,0,.12*w);rob.pose(0,.56+.18*S(t*4.2),-16.5,.25+.25*w,1.05,'feliz',t,{gaf:1,rz:.16*w})});
shot(c12,s(12)-.05,(u,k,t)=>{playa(t);X2.sy=1500;view([mix(.2,.0,k),mix(3.0,5.6,sm(k)),mix(8,17,sm(k))],[0,mix(1.6,2.6,sm(k)),mix(0,-6,k)],42);rob.pose(0,.98,-.12,-.1,1.0,'feliz',t,{gaf:1,rx:-.2})});
// 13 · esta noche
shot(s(12)-.05,s(13)-.05,(u,k,t)=>{salon(t);X2.sy=1540;confeti(t,2.6,6,-1.4);CAL[7].visible=true;view([0,2.75,mix(6.6,6.0,k)],[0,2.3,0]);put(mesa,0,0,.3);put(pl[1],-1.3,1.45,.5);put(pl[2],1.3,1.45,.5);put(pl[0],0,1.45,.45,.95);dani.pose({z:-.85,lean:.15,L:[-.7,.9,.8],R:[.7,.9,.8],hy:.3*S(u*4.5),face:{eye:'half',px:.9*S(u*4.5),mouth:'wavy',t:t*.2,brow:-.5}});lucia.pose({x:-1.45,z:-1.0,ry:.35,L:UP,R:UPR,by:.08*Math.abs(S(t*8)),face:{eye:'happy',mouth:'grin'}});gorro.visible=true;gorro.rotation.z=0;mama.pose({x:1.45,z:-1.15,ry:-.3,L:UP,R:UPR,by:.08*Math.abs(S(t*8+1)),face:{eye:'happy',mouth:'grin'}})});
// 14 · el robot acecha bajo la mesa
shot(s(13)-.05,s(14)-.06,(u,k,t)=>{salon(t);X2.sy=1480;hemi.intensity=.85;hemi.color.set('#b9b0ff');sun.intensity=.55;view([0,.95,mix(4.4,3.0,sm(k))],[0,.72,0],40,.03*S(t*2));put(mesa,0,0,.2);rob.pose(0,0,mix(-1.6,.35,sm(k)),.05*S(t*3),1,'mal',t,{gor:1})});
// 15 · la pregunta (y la uva se escapa otra vez)
shot(s(14)-.06,DUR+1,(u,k,t)=>{salon(t);CAL[7].visible=true;X2.sy=1150;const g=e(14)-s(14)+.12,y=u>g,f=clamp((u-g)/.55);view([0,1.7,mix(6.6,6.1,sm(u/1.4))],[0,mix(1.4,1.25,f),0]);dani.pose({x:-.62,z:.0,ry:.15,...(y?{}:bo(t)),L:[-.55,.12,.14],R:[.7,1.12,.55],hx:y?.12:0,face:y?{eye:'wide',px:.6,py:mix(-.2,.9,f),mouth:'scream',brow:1}:{eye:'n',px:.2,mouth:'talk',open:env(t),brow:.4}});
 const X=.2,Y=2.3;if(!y)put(uva,X,Y,.95,1.05,0,0,.08*S(t*8));else put(uva,mix(X,.45,f),mix(Y,.95,f*f),mix(.95,1.35,f),1.05,0,f*3,f*2);rob.pose(.5,0,1.0,-.25,.88,'amor',t,{gor:1,rx:-.12,by:.03*Math.abs(S(t*9))})});
// =============== SUBTITULOS ===============
const PQ=/^(de|del|la|el|los|las|le|se|a|en|no|un|una|que|con|su|y|es|te|me|mi|por|al|ha|he|va)$/i;const SB=[];for(const l of LN){let g=null;for(const w of l.w){const n=w[0];if(g&&(g.x+' '+n).length<=15&&!/[.,!?]$/.test(g.x)&&g.n<4&&!(PQ.test(n)&&!PQ.test(g.x.split(' ').pop().replace(/[¡¿]/,'')))){g.x+=' '+n;g.b=w[2];g.n++}else{g={x:n,a:w[1],b:w[2],n:1};SB.push(g)}if(/!$/.test(n)||/agosto|uva\b|once|septiembre|robot/i.test(n))g.c=1}}
for(let i=0;i<SB.length-1;i++)SB[i].b=Math.min(SB[i+1].a,SB[i].b+.28);SB.at(-1).b+=.35;SB[0].a=0;
window.draw=t=>{t=Math.min(t,DUR-1e-4);X2={sky:NOC};D.forEach(q=>q.visible=false);for(const k in L)L[k].visible=false;CAL.forEach((h,i)=>{h.visible=i!=7;h.rotation.z=0;h.position.z=.08;h.scale.setScalar(1)});pl.forEach(p=>p.u.forEach(v=>v.visible=true));flot.scale.setScalar(1);flot.position.y=0;buzo.rotation.z=0;L.playa.som.visible=L.playa.ham.visible=L.playa.coco.visible=L.playa.cas.visible=true;hemi.intensity=1.75;hemi.color.set('#fff6ea');sun.intensity=2.1;
 const q=A.find(a=>t>=a[0]-1e-6&&t<a[1]-1e-6)||A.at(-1);q[2](t-q[0],clamp((t-q[0])/(q[1]-q[0])),t);
 cam.updateMatrixWorld();r.setClearAlpha(0);r.render(Sc,cam);
 const g=x.createLinearGradient(0,0,0,H*.75);g.addColorStop(0,X2.sky[0]);g.addColorStop(1,X2.sky[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
 if(X2.burst){x.fillStyle=X2.burst[0];x.fillRect(0,0,W,H);x.fillStyle=X2.burst[1];for(let i=0;i<14;i++){const a=i/14*TAU+t*.4;x.beginPath();x.moveTo(540,900);x.arc(540,900,1500,a,a+TAU/28);x.fill()}}
 x.drawImage(gl,0,0);if(X2.flash>0){x.fillStyle=`rgba(255,250,235,${X2.flash})`;x.fillRect(0,0,W,H)}
 const b=SB.find(b=>t>=b.a&&t<b.b);if(b){const z=.72+.28*pop((t-b.a)/.1);x.save();x.translate(540,Math.min(1490,X2.sy||1290));x.scale(z,z);let F=112;x.font=F+'px G';const w=x.measureText(b.x).width;if(w>900){F*=900/w;x.font=F+'px G'}x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=26;x.strokeStyle='#15101f';x.strokeText(b.x,0,7);x.strokeText(b.x,0,0);x.fillStyle=b.c?'#ffdf2e':'#fff';x.fillText(b.x,0,0);x.restore()}
};
window.STARTS=[...Array(10)].map((_,i)=>Math.round(i*DUR*3)/30);window.DUR=DUR;window.SHOTS=A.map(a=>[a[0],a[1]]);draw(0);window.ready=true;
