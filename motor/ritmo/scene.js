import * as T from 'three';
const N=await(await fetch('notas.json')).json();await document.fonts.load('40px G');await document.fonts.load('40px P');
const EP=2,B=60/144,DUR=64*B,V=10.5,LEN=DUR*V,LV=LEN/4,W=1080,H=1920;
const CO={L:'#ff7a1f',R:'#3df07a',B:'#ffffff'},LX={L:-1.25,R:1.25};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,sm=x=>{x=clamp(x);return x*x*(3-2*x)};
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const o=document.getElementById('o'),x=o.getContext('2d'),gl=document.createElement('canvas');
const r=new T.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.toneMapping=T.NoToneMapping;
const S=new T.Scene();S.fog=new T.Fog('#000',26,78);const cam=new T.PerspectiveCamera(58,W/H,.1,400);
const U={bx:{value:0},cx:{value:0},by:{value:0},ph:{value:0}},TAU=6.283185307,ci=(n,t,f=0)=>Math.sin(TAU*n*t/DUR+f);   // ci: vaivenes con numero entero de ciclos, para el bucle
const bend=m=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='uniform float bx,cx,by,ph;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nfloat bq=max(0.,-mvPosition.z-9.);float bw=min(bq/22.,1.);mvPosition.x+=bx*bq*bq*.55+cx*bw*sin(bq*.085+ph);mvPosition.y+=by*bw*bw*sin(bq*.11-ph)-.0011*bq*bq;gl_Position=projectionMatrix*mvPosition;')};return m};
const lam=(c,e)=>bend(new T.MeshLambertMaterial({color:c,...(e?{emissive:e}:{})})),bas=(c,op=1,add=0)=>bend(new T.MeshBasicMaterial({color:c,transparent:op<1||!!add,opacity:op,...(add?{blending:T.AdditiveBlending,depthWrite:false}:{})}));
const G1=new T.BoxGeometry(1,1,1);
const box=(p,w,h,d,m,a=0,b=0,c=0)=>{const q=new T.Mesh(G1,m.isMaterial?m:lam(m));q.scale.set(w,h,d);q.position.set(a,b,c);p.add(q);return q};
const amb=new T.HemisphereLight('#dfe6ff','#40305a',1.9);S.add(amb);const sun=new T.DirectionalLight('#fff2dc',2.2);sun.position.set(-6,10,6);S.add(sun);
// ---- mundo
const TH=[{sky:['#0a0712','#a1401a'],fog:'#6e2c18',c:['#6b5850','#544540','#7f6a5c','#3e3334'],road:['#33272c','#291f25'],gate:'#ffb13d',name:'MERCURIO'},
 {sky:['#4a2168','#ffd24d'],fog:'#d99a35',c:['#c98f26','#a87420','#dfae3c','#7d5a22'],road:['#4a2350','#3d1c45'],gate:'#ff4f9a',name:'VENUS'},
 {sky:['#020d18','#0c6072'],fog:'#0a3d4c',c:['#5f7383','#48596a','#7d909c','#35424f'],road:['#17404e','#123340'],gate:'#54f0ff',name:'ASTEROIDES'},
 {sky:['#2a0f38','#e8875c'],fog:'#a8524a',c:['#f3dcc0','#d9875a','#f5b58c','#a94a3a'],road:['#46203a','#391a31'],gate:'#fff0d0',name:'JÚPITER'}];
const world=new T.Group();S.add(world);const flat=(c,e)=>bend(new T.MeshLambertMaterial({color:c,flatShading:true,...(e?{emissive:e}:{})}));
const TU=[];   // rocas que giran: se actualizan en cada fotograma
{const mod=D=>((D%LEN)+LEN)%LEN,hx=new T.CylinderGeometry(1,1,1,6),dd=new T.DodecahedronGeometry(1,0),sp=new T.IcosahedronGeometry(1,1),cn=new T.ConeGeometry(1,1,7),ct=new T.CylinderGeometry(.34,1,1,8),to=new T.TorusGeometry(1,.26,5,12);to.rotateX(Math.PI/2);
 const K={hex:[hx,1],rock:[dd,1],cloud:[sp,1],cone:[ct,1],ring:[to,1],box:[G1,1],gBox:[G1,0],gHex:[hx,0],gCone:[cn,0]},it={};for(const k in K)it[k]=[];
 const put=(k,X,Y,D,w,h,d,col,ry=0,rx=0,rz=0)=>it[k].push([X,Y,-D,w,h,d,col,ry,rx,rz]);
 // recorre las filas del suelo; id se repite cada LEN, asi el final enlaza con el principio
 const rows=(p,f)=>{for(let i=Math.ceil(-18/p);i*p<LEN+88;i++){const q=mod(i*p+1e-6);f(i*p,Math.floor(q/LV+1e-6),Math.round(q/p),q)}};
 rows(1.75,(D,k,id)=>{for(const s of[-1,1]){
  if(k==0){for(let j=0;j<11;j++){const a=rnd(id*31+j*7.3+s*113),b=rnd(id*17+j*3.1+s*57),X=s*(3.95+j*1.52),wv=Math.sin(id*.35+j*.7+s)+Math.sin(id*.18-j*.5),h=.5+j*.1+.45*Math.max(0,wv)+(a>.93&&j>1?1.2+b*2.6:0);put('hex',X,-1.4+h/2,D+(j%2)*.875,.93,h,.93,TH[0].c[a>.8?2:a>.45?0:b>.35?1:3],Math.PI/6)}}
  if(k==3){for(let j=0;j<7;j++){const a=rnd(id*13+j*5.1+s*71),b=rnd(id*7+j*9.7+s*31),X=s*(5.3+j*2.7+a*1.2),y=-2.1+j*.3+.7*Math.sin(id*.5+j*1.3+s);if(a>.22)put('cloud',X,y,D,1.5+b*1.5,.65+a*.7,1.4+b*.8,TH[3].c[(j+Math.floor(id/5))%4],a*6)}}}});
 rows(3.5,(D,k,id)=>{for(const s of[-1,1]){const a=rnd(id*3.7+s*19),b=rnd(id*9.1+s*41),c=rnd(id*5.3+s*77);
  if(k==0){if(a>.62){const R=1.5+b*1.6,X=s*(6.5+c*7);put('ring',X,-.35+c*.4,D,R,1.1,R,'#8d7564');put('gHex',X,-.42+c*.4,D,R*.86,.5,R*.86,'#ff8a24')}
   if(b>.7)put('gBox',s*(4.7+a*9),-.55,D,.16,1.3,3.2+c*2,'#ff7a1a',c*3)}
  if(k==1){for(let j=0;j<5;j++){const e=rnd(id*11+j*3.3+s*7),X=s*(4.9+j*3.5);put('cloud',X,-1.75+j*.16,D+e,2.9,1.05+e*.7,2.7,TH[1].c[(j+id)%3],e*6)}
   if(a>.55){const X=s*(9+b*7.5),h=3+c*3.2,w=2.4+b*1.4;put('cone',X,-1+h/2,D,w,h,w,TH[1].c[3],c*6);put('gHex',X,-1+h,D,w*.33,.16,w*.33,'#ff3d86');put('gCone',X,-1+h+.6,D,w*.24,1.3,w*.24,'#ff7ab0');for(let i=0;i<3;i++){const g=i*2.1+c*6;put('gBox',X+Math.cos(g)*w*.62,-1+h*.52,D+Math.sin(g)*-w*.62,.24,h*.98,.24,'#ff3d86',0,Math.sin(g)*.0,0)}
    for(let i=0;i<3;i++)put('cloud',X+s*i*.7+.2,h+.4+i*.9,D+i*.4,.6+i*.32,.5+i*.25,.6+i*.3,i?'#ffe9a8':'#ffc4a0',i)}
   if(b>.6)put('gBox',s*(4.1+c*.6),-.72,D,.7,.5,3.6,'#ff4f8f',(c-.5)*.5)}
  if(k==2){for(let j=0;j<4;j++){const e=rnd(id*23+j*13.7+s*9),f=rnd(id*2.9+j*6.1+s*3);if(e<.28)continue;const R=.35+f*f*1.7+(j==3?.7:0),X=s*(4.6+R+j*2.9+e*1.6),Y=-2.6+rnd(id*8+j*4.4+s)*5.4*(j?1:.45);const q=['rock',X,Y,-D,R,R*(.75+e*.3),R*.92,TH[2].c[Math.floor(e*3.99)],e*6,f*6,Math.round((e-.6)*9)||1];TU.push(q);
    if(f>.78){for(let i=0;i<3;i++)put('gCone',X+(i-1)*R*.4,Y+R*.95,D,.16+.08*i%.2,R*(.8+.4*(i==1)),.16,i==1?'#aefcff':'#38dff2',0,0,(1-i)*.35)}}}
  if(k==3&&a>.72){put('gBox',s*(7+b*8),1.2,D,.07,7,.07,'#ffe2a8')}}});
 rows(35,(D0,k)=>{const D=D0+17.5;if(k==1){for(const s of[-1,1])put('box',s*14.4,-2.3,D,23,.4,35.2,'#9c6a1d')}if(k==0)for(const s of[-1,1])put('gBox',s*12.6,-1.36,D,18,.1,35,'#d8500f')});
 const d=new T.Object3D(),c=new T.Color();const mk=(k,L)=>{const m=new T.InstancedMesh(K[k][0],K[k][1]?flat('#fff'):bas('#fff'),Math.max(1,L.length));L.forEach((q,i)=>{d.position.set(q[0],q[1],q[2]);d.scale.set(q[3],q[4],q[5]);d.rotation.set(q[8]||0,q[7]||0,q[9]||0);d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,c.set(q[6]))});m.frustumCulled=false;world.add(m);return m};
 for(const k in it)if(it[k].length)mk(k,it[k]);
 TU.m=mk('rock',TU.map(q=>q.slice(1)));TU.d=d;
 // camino: tablones anchos, luces sueltas en el borde y flechas en el centro
 const p=[],l=[];rows(1.25,(D,k,id)=>{const g=k==2?.86:1.19;for(const s of[-1,1])p.push([s*1.31,-.17,-D,2.56,.3,g,TH[k].road[Math.floor(id/2)%2],0]);p.push([-2.78,-.1,-D,.3,.5,1.25,TH[k].c[3],0],[2.78,-.1,-D,.3,.5,1.25,TH[k].c[3],0]);
  for(const s of[-1,1])l.push([s*2.78,.17,-D,.17,.1,id%2?.95:.4,s<0?CO.L:CO.R,0]);if(id%2)l.push([0,.0,-D,.07,.05,.85,'#aab0ea',0]);
  if(id%4==0)for(const s of[-1,1]){p.push([s*3.05,.32,-D,.2,1.1,.2,TH[k].c[3],0]);l.push([s*3.05,.95,-D,.3,.3,.3,TH[k].gate,.78])}});
 K.pl=[G1,1];K.li=[G1,0];mk('pl',p);mk('li',l)}
// puertas entre niveles: aros hexagonales
const GT=[];for(const k of[0,1,2,3,4,5]){const g=new T.Group();g.position.z=-k*LV;world.add(g);const col=TH[k%4].gate,a=new T.Mesh(new T.TorusGeometry(4.5,.2,4,6),bas(col)),b=new T.Mesh(new T.TorusGeometry(5.1,.1,4,6),bas('#fff'));a.position.y=b.position.y=1.7;a.rotation.z=b.rotation.z=0;g.add(a,b);GT.push([g,k*LV/V])}
// ---- notas
const slab=(col,w,d)=>{const g=new T.Group();box(g,w,.2,d,bas(col),0,.12,0);box(g,w-.22,.06,d-.22,bas({[CO.L]:'#3b1905',[CO.R]:'#07351a',[CO.B]:'#20224c'}[col]),0,.22,0);world.add(g);return g};
const tag=(txt,col,w=256)=>{const c=document.createElement('canvas');c.width=w;c.height=128;const g=c.getContext('2d');g.font='84px G';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(txt,w/2,70);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return bend(new T.MeshBasicMaterial({map:t,transparent:true}))};
const TG={L:tag('I',CO.L),R:tag('D',CO.R),B:tag('¡LOS DOS!',CO.B,640),HL:tag('PISA',CO.L,320),HR:tag('PISA',CO.R,320)};
for(const n of N){const D=n.t*V,l=n.d*V,w=n.s=='B'?4.7:2.05,d=l?l:1.3;n.g=slab(CO[n.s],w,d);n.g.position.set(n.s=='B'?0:LX[n.s],0,-D-(l?l/2:0));
 const q=new T.Mesh(new T.PlaneGeometry(n.s=='B'?4.2:l?1.8:1.75,n.s=='B'?1.15:l?1.15:1.15),TG[l?'H'+n.s:n.s]);q.rotation.x=-Math.PI/2;q.position.set(0,.28,l?l/2-.85:0);n.g.add(q);
 if(l)for(let z=l/2-1.95;z>-l/2+.4;z-=.75)for(const s of[-1,1]){const c=box(n.g,.62,.05,.14,bas(CO[n.s]),s*.24,.27,z);c.rotation.y=s*.6}
 if(l&&n.s=='L'&&N.some(q=>q!=n&&q.t==n.t))box(n.g,.95,.14,.5,bas('#fff'),LX.R,.12,l/2-.3)}
for(const n of N)if(n.t<8){const g=n.g.clone();g.position.z-=LEN;world.add(g)}   // las primeras fichas ya se ven venir al final del bucle
// ---- consola, tambores y guantes
const fix=new T.Group();S.add(fix);
box(fix,6.4,.7,3.1,lam('#5a3a78'),0,-.32,2.15);box(fix,6.4,.12,.16,bas('#ffe9b0'),0,.05,.62);box(fix,6.1,.06,2.7,lam('#35214f'),0,.05,2.2);const vu=[];for(let i=0;i<9;i++)vu.push(box(fix,.26,.08,.13,bas('#ffd23f'),0,.12,1.0+i*.26));
const pad={},glove={};
for(const s of['L','R']){const m=bas(CO[s]);const g=new T.Group();g.position.set(LX[s]*1.06,.1,1.95);fix.add(g);const a=new T.Mesh(new T.CylinderGeometry(1.08,1.12,.16,6),lam('#1c1233'));a.rotation.y=Math.PI/6;g.add(a);const e=new T.Mesh(new T.TorusGeometry(1.05,.07,4,6),m);e.rotation.set(Math.PI/2,0,0);e.position.y=.09;g.add(e);const f=new T.Mesh(new T.CircleGeometry(1,6),bas(CO[s],.5,1));f.rotation.set(-Math.PI/2,0,0);f.position.y=.1;g.add(f);pad[s]={f,g};
 // bota de astronauta vista desde arriba; y=0 es la suela, la puntera mira a -z
 const h=new T.Group(),sg=s=='L'?1:-1,wh=lam('#f4f5fb'),gr=lam('#b9bed6'),dk=lam('#2c2650'),cl=lam(CO[s]);fix.add(h);const k=new T.Group();h.add(k);
 const cyl=(p,R,y,z,H,m,sx=1,sz=1)=>{const q=new T.Mesh(new T.CylinderGeometry(R,R,H,18),m);q.scale.set(sx,1,sz);q.position.set(0,y,z);p.add(q);return q};
 cyl(k,.52,.09,-.98,.18,cl);box(k,1.04,.18,1.0,cl,0,.09,-.48);box(k,.86,.18,.7,cl,0,.09,.3);cyl(k,.43,.09,.62,.18,cl);                    // suela con forma de pie
 cyl(k,.46,.27,-.98,.2,cl);cyl(k,.43,.33,-.92,.24,wh);box(k,.9,.3,.95,wh,0,.33,-.46);box(k,.74,.4,.75,wh,0,.38,.3);cyl(k,.37,.38,.6,.4,wh);     // empeine y talon
 {const c=new T.Mesh(new T.SphereGeometry(.44,18,10,0,TAU,0,Math.PI/2),cl);c.scale.set(1,.42,.8);c.position.set(0,.44,-1.0);k.add(c)}                      // puntera
 box(k,.46,.1,.86,dk,0,.5,-.3);for(let i=0;i<4;i++){const c=box(k,.6,.07,.09,wh,0,.56+.015*i,-.62+i*.2);c.rotation.y=i%2?.28:-.28}                            // cordones
 for(const q of[-1,1])box(k,.03,.13,.5,cl,q*.46,.34,-.35);
 cyl(k,.41,.66,.42,.2,cl);cyl(k,.33,.765,.42,.02,dk);                                                                                                   // cuello de la bota
 const th=new T.Group();th.position.set(0,.68,.45);th.rotation.x=.55;k.add(th);cyl(th,.29,.12,0,.34,wh);cyl(th,.305,.2,0,.09,cl);{const c=new T.Mesh(new T.SphereGeometry(.29,18,10,0,TAU,0,Math.PI/2),wh);c.scale.y=.6;c.position.y=.29;th.add(c)}const F=[];
 glove[s]={h,k,F,th,sg}}
// ---- mascota: pulpo astronauta de bloques
const oc=(()=>{const g=new T.Group();S.add(g);const v=lam('#a05cff'),d=lam('#7a3fe0'),p=lam('#ff9fd0'),b=new T.Group();g.add(b);box(b,1.05,.95,.9,v,0,.95,0);box(b,.8,.2,.7,v,0,1.5,0);box(b,.2,.12,.03,p,-.33,.78,.46);box(b,.2,.12,.03,p,.33,.78,.46);
 const W1=bas('#fff'),K=bas('#1a1030');const ey=[];for(const s of[-1,1]){const e=new T.Group();e.position.set(s*.24,1.02,.46);b.add(e);box(e,.26,.32,.03,W1);box(e,.15,.2,.03,K,0,-.02,.02);box(e,.06,.06,.03,W1,.04,.05,.035);ey.push(e)}box(b,.22,.08,.03,K,0,.76,.47);
 const gl=new T.Mesh(new T.BoxGeometry(1.5,1.4,1.3),bas('#9fe8ff',.17,0));gl.position.y=1.1;b.add(gl);box(b,1.4,.14,1.2,lam('#f4f5fb'),0,.42,0);box(b,.06,.4,.06,lam('#f4f5fb'),.45,1.98,0);const an=box(b,.2,.2,.2,bas('#ffd23f'),.45,2.22,0);
 const tn=[];for(let i=0;i<6;i++){const a=new T.Group();a.position.set((i%3-1)*.42,.38,i<3?.25:-.25);b.add(a);box(a,.26,.42,.26,i%2?d:v,0,-.18,0);const c=new T.Group();c.position.y=-.38;a.add(c);box(c,.22,.3,.22,i%2?v:d,0,-.1,0);tn.push([a,c])}
 const arm={};for(const s of['L','R']){const q=s=='L'?-1:1,a=new T.Group();a.position.set(q*.62,.62,.1);b.add(a);box(a,.24,.62,.24,v,0,-.3,0);const m=bas(CO[s]);box(a,.34,.3,.34,m,0,-.68,0);arm[s]=a}
 for(const s of[-1,1]){box(b,.2,.5,.46,lam('#ffd23f'),s*.84,1.05,0);box(b,.12,.34,.3,lam('#22163f'),s*.96,1.05,0)}for(let i=0;i<7;i++){const a=(i/6)*Math.PI,q=box(b,.44,.13,.26,lam('#ffd23f'),Math.cos(a)*.84,1.25+Math.sin(a)*.66,0);q.rotation.z=a+Math.PI/2}
 const ds=new T.Group();g.add(ds);ds.position.y=-.38;ds.rotation.y=-.75;ds.scale.setScalar(.85);const cy=new T.Mesh(new T.CylinderGeometry(.42,.42,1.9,8),lam('#f4f5fb'));cy.rotation.x=Math.PI/2;ds.add(cy);const no=new T.Mesh(new T.ConeGeometry(.42,.7,8),lam('#ff4f6a'));no.rotation.x=-Math.PI/2;no.position.z=-1.3;ds.add(no);for(const s of[-1,1])box(ds,.5,.1,.6,lam('#ff4f6a'),s*.6,0,.6);const fl=new T.Mesh(new T.ConeGeometry(.32,1.1,8),bas('#ffc23f'));fl.rotation.x=Math.PI/2;fl.position.z=1.45;ds.add(fl);
 return{g,b,ey,tn,arm,an,fl}})();
// ---- cielo
const sky=new T.Group();S.add(sky);const nf=m=>{m.fog=false;return m};
const st=(()=>{const n=700,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(rnd(i)-.5)*230;p[i*3+1]=rnd(i+.3)*150-22;p[i*3+2]=-170}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const m=nf(new T.PointsMaterial({color:'#fff',size:4,sizeAttenuation:false,transparent:true}));const q=new T.Points(g,m);sky.add(q);return q})();
const ptex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');for(let j=0;j<h;j++)for(let i=0;i<w;i++){g.fillStyle=f(i/w,j/h,i,j);g.fillRect(i,j,1,1)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;return t};
const fb=(a,b)=>{let s=0,k=.5,f=1;for(let i=0;i<4;i++){s+=k*(.5+.5*Math.sin(a*6.283*f*2+Math.sin(b*9*f+i*2)*1.7+i*3.1)*Math.cos(b*7*f+i*1.3));k*=.5;f*=2}return s};
const ball=(R,t)=>new T.Mesh(new T.SphereGeometry(R,40,28),nf(new T.MeshLambertMaterial({map:t})));
const PL=[new T.Group(),new T.Group(),new T.Group(),new T.Group()];PL.forEach(p=>sky.add(p));
const glow=(R,c0,op=1)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),q=g.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,c0);q.addColorStop(.42,c0);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,256,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.Mesh(new T.PlaneGeometry(R*2,R*2),nf(new T.MeshBasicMaterial({map:t,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false})))};
const disc=(R,c,op=1)=>new T.Mesh(new T.CircleGeometry(R,48),nf(new T.MeshBasicMaterial({color:c,transparent:op<1,opacity:op})));
// Mercurio: el Sol enorme, con rayos de bloques que giran
const rays=new T.Group();{const g=glow(40,'#ff7a1a',.55);g.position.z=-3;PL[0].add(g);const s=ball(19,ptex(96,48,(a,b)=>{const q=fb(a,b);return q>.6?'#fff6c4':q>.4?'#ffdf6a':q>.28?'#ffc53d':'#ff9d2a'}));s.material=nf(new T.MeshBasicMaterial({map:s.material.map}));PL[0].add(s);PL[0].sun=s;rays.position.z=-1.5;for(let i=0;i<16;i++){const m=new T.Mesh(new T.PlaneGeometry(1.7,i%2?4.5:7),nf(new T.MeshBasicMaterial({color:i%2?'#ffb13d':'#ff8a24'})));const a=i/16*TAU;m.position.set(Math.cos(a)*(i%2?23.5:25),Math.sin(a)*(i%2?23.5:25),0);m.rotation.z=a-Math.PI/2;rays.add(m)}PL[0].add(rays)}
// Venus: sol palido entre bancos de nubes
const vc=[];{const g=glow(34,'#ffe9a0',.5);g.position.z=-4;PL[1].add(g,disc(12,'#fff7d2'));for(let i=0;i<11;i++){const q=new T.Group(),c=['#e9a93a','#f7c95a','#c97b4e','#b55f6e'][i%4];for(let j=0;j<4;j++){const m=disc(1,c);m.scale.set(9-j*1.3+rnd(i+j)*4,1.5+rnd(i*3+j)*1.3,1);m.position.set((j-1.5)*8+rnd(i*7+j)*3,rnd(i*5+j)*1.6,j*.02);q.add(m)}q.position.set(0,-19+i*3.7+(i>4?4:0),2+i*.3);PL[1].add(q);vc.push([q,(rnd(i+.4)-.5)*50,i])}}
// asteroides: roca gigante con crateres y cinturon
const bigA=(()=>{const q=new T.IcosahedronGeometry(15,5),p=q.attributes.position,v=new T.Vector3(),cr=[];for(let i=0;i<13;i++)cr.push([new T.Vector3(rnd(i)-.5,rnd(i+.3)-.5,rnd(i+.6)-.5).normalize(),.22+rnd(i+.8)*.3]);const col=[],c=new T.Color();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();let k=1+.11*Math.sin(v.x*4+1)*Math.cos(v.y*3)+.07*Math.sin(v.z*7+v.x*3),h=0;for(const[a,R]of cr){const e=v.distanceTo(a)/R;if(e<1){h=Math.max(h,1-e);k-=.1*(1-e*e)}else if(e<1.25)k+=.03}v.multiplyScalar(15*k);p.setXYZ(i,v.x*1.25,v.y*.88,v.z);c.set(h>.05?'#5b7686':'#a9c0ca');col.push(c.r,c.g,c.b)}q.setAttribute('color',new T.Float32BufferAttribute(col,3));q.computeVertexNormals();const m=new T.Mesh(q,nf(new T.MeshLambertMaterial({vertexColors:true,flatShading:true,emissive:'#23404c'})));PL[2].add(m);
 const s=disc(3.2,'#e8ffff');s.position.set(-30,9,-5);const g=glow(13,'#6fefff',.5);g.position.set(-30,9,-6);PL[2].add(s,g);const b=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),nf(new T.MeshLambertMaterial({color:'#9fb4bd',flatShading:true})),150),d=new T.Object3D();for(let i=0;i<150;i++){const e=(i/150-.5)*2;d.position.set(e*62,-7+e*13+(rnd(i)-.5)*(5+7*Math.abs(e)),(rnd(i+.2)-.5)*24+(i%2?20:-22));d.scale.setScalar(.3+rnd(i+.5)**3*1.7);d.rotation.set(i,i*2,0);d.updateMatrix();b.setMatrixAt(i,d.matrix)}PL[2].add(b);return m})();
// Jupiter: gigante con franjas onduladas, mancha roja y tres lunas
const jup=(()=>{const cs=['#a9573c','#f0d3b0','#d58a5e','#fbead0','#c4683f','#f3c79c','#8f4536','#f7dfc0','#d9966a','#b9623f','#f0cda6'];const b=ball(27,ptex(256,128,(a,b)=>{const y=b+.012*Math.sin(a*TAU*5+b*40)+.007*Math.sin(a*TAU*11-b*60),dx=(a-.32)/.075,dy=(b-.63)/.052,e=dx*dx+dy*dy;if(e<.45)return'#d9452f';if(e<1)return'#ee7c55';if(e<1.45)return'#fbead0';return cs[Math.floor(Math.max(0,y)*19)%11]}));const g=new T.Group();g.rotation.z=.16;g.add(b);const h=glow(37,'#ff9d6a',.35);h.position.z=-4;PL[3].add(h,g);const ms=[[3.1,'#ffe07a',33],[2.2,'#e8f4ff',39],[2.6,'#c9a58a',45]].map(([R,c,d],i)=>{const m=ball(R,ptex(32,16,(a,b)=>fb(a+i*.3,b)>.5?c:'#a08c88'));PL[3].add(m);return[m,d,i]});b.material.emissive.set('#fff');b.material.emissiveMap=b.material.map;b.material.emissiveIntensity=.3;return{b,ms}})();
// ---- estado por tiempo
const last=(s,t)=>{let b=null;for(const n of N)if((n.s==s||n.s=='B')&&n.t<=t+1e-4)b=n;return b},next=(s,t)=>N.find(n=>(n.s==s||n.s=='B')&&n.t>t+1e-4);
const cA=new T.Color(),cB=new T.Color(),hex=(a,b,k)=>'#'+cA.set(a).lerp(cB.set(b),k).getHexString();
const bl=document.createElement('canvas');bl.width=270;bl.height=480;const bg=bl.getContext('2d');
const txt=(s,X,Y,z,f,st=0,al='center',fn='G')=>{x.font=z+'px '+fn;x.textAlign=al;x.textBaseline='alphabetic';x.lineJoin='round';if(st){x.lineWidth=st;x.strokeStyle='#0b0c26';x.strokeText(s,X,Y)}x.fillStyle=f;x.fillText(s,X,Y)};
const parts=[];for(const n of N)for(let i=0;i<14;i++)parts.push({t:n.t,s:n.s,a:rnd(n.t*9+i),b:rnd(n.t*5+i*2.3),c:rnd(n.t*3+i*1.7)});
window.draw=t=>{t=Math.min(t,DUR-1e-5);const D=t*V,lv=Math.min(3,Math.floor(D/LV)),fr=D/LV-lv,k=sm((fr-.86)/.14),nx=(lv+1)%4,bt=t/B,ph=bt%1,pu=Math.exp(-ph*5);
 const A=TH[lv],C=TH[nx],f=hex(A.fog,C.fog,k);S.fog.color.set(f);const s0=hex(A.sky[0],C.sky[0],k),s1=hex(A.sky[1],C.sky[1],k);
 world.position.z=D;U.bx.value=.0042*ci(2,t);U.cx.value=1.5*ci(5,t,1);U.by.value=1.15;U.ph.value=TAU*4*t/DUR;for(const[g,T0]of GT){const w=clamp((T0-.12-t)/.22);g.visible=w>0;g.children.forEach(m=>{m.material.transparent=true;m.material.opacity=w})}
 for(let i=0;i<TU.length;i++){const q=TU[i],d=TU.d;if(q[3]+D>14||q[3]+D<-85)continue;d.position.set(q[1],q[2],q[3]);d.scale.set(q[4],q[5],q[6]);const a=TAU*q[10]*t/DUR;d.rotation.set(q[8]+a,q[9]+a*.0,a*2);d.updateMatrix();TU.m.setMatrixAt(i,d.matrix)}TU.m.instanceMatrix.needsUpdate=true;
 PL.forEach((p,i)=>{let w=i==lv?1-k:i==nx?k:0;p.visible=w>.002;const e=1-w;p.position.set((i==lv?-1:1)*e*46+[2,-2,6,0][i],[13,10,18,14][i]-e*26,-150);p.scale.setScalar((.72+.28*w)*(1+.012*pu)*[1,1.25,1.1,1.12][i])});
 const ro=n=>TAU*n*t/DUR;PL[0].sun.rotation.y=ro(1);rays.rotation.z=ro(-1);vc.forEach(([q,X,i])=>q.position.x=X+9*ci(1+i%2,t,i));bigA.rotation.set(.3,ro(1),.2);jup.b.rotation.y=ro(1)-1.9;jup.ms.forEach(([m,d,i])=>{const a=ro(i+1)*(i==1?-1:1)+i*2.2+.6;m.position.set(Math.cos(a)*d,Math.sin(a)*d*.28+5,Math.sin(a)*-d*.5)});oc.fl.scale.set(1,.8+.35*pu,1);vu.forEach((v,i)=>v.material.color.set(i>8-Math.round(2+7*pu)?'#ffd23f':'#5c4380'));st.material.opacity=.95;
 // notas ya tocadas
 for(const n of N){const a=t-n.t;n.g.visible=n.d?a<n.d:a<0;if(n.d&&a>0&&a<n.d){const l=(n.d-a)*V;n.g.visible=l>.05;}}
 for(const n of N)if(n.d){const a=clamp(t-n.t,0,n.d),l=Math.max(.02,(n.d-a)*V),L0=n.d*V;n.g.scale.z=l/L0;n.g.position.z=-(n.t+a)*V-l/2}
 // guantes
 let sh=0;for(const s of['L','R']){const g=glove[s],p=last(s,t),q=next(s,t),en=p?p.t+(p.d||0):-9,a=p?t-p.t:9,c=t-en,b=q?q.t-t:9,hold=p&&p.d&&c<0;
  // la bota sube despues de pisar y baja justo a tiempo; con «los dos» da un saltito
  const e=hold?0:Math.min(p?sm((c-.03)/.13):1,sm(b/.085)),J=q&&q.s=='B'&&b<.34?Math.sin(Math.PI*b/.34)*.8:0,A=sm(1-Math.abs(b-.15)/.13)*.22;
  const lift=e*(.3+.03*ci(28,t,s=='L'?0:1)+J+A),sq=(p?Math.exp(-Math.max(0,a)*16):0)+(hold?.55:0);
  g.h.position.set(LX[s]*1.08,.19+lift,1.95);g.h.rotation.set(e*(.13+.5*A),g.sg*.12,0);g.k.scale.set(1.12*(1+.05*sq),1.12*(1-.12*sq),1.12);
  const ht=p?hold?.72+.1*Math.sin(t*12):Math.exp(-Math.max(0,p.d?c:a)*9):0;pad[s].f.material.opacity=clamp(.1+ht);pad[s].g.position.y=.1-.06*sq;if(a<.2)sh=Math.max(sh,Math.exp(-a*18)*(p.s=='B'?1:.35))}
 // mascota
 {const lp=last('L',t),rp=last('R',t),al=lp?Math.exp(-(t-lp.t)*(lp.d?1.5:6)):0,ar=rp?Math.exp(-(t-rp.t)*(rp.d?1.5:6)):0,w=Math.sin(bt*Math.PI);oc.g.position.set(-3.55+.12*w,1.75+.16*Math.abs(Math.cos(bt*Math.PI)),-8.4);oc.g.rotation.y=.38+.16*w;oc.g.scale.setScalar(1.15);oc.b.rotation.z=.1*w;oc.b.scale.set(1+.06*pu,1-.08*pu,1+.06*pu);
  oc.arm.L.rotation.set(0,0,-.5-2.1*al);oc.arm.R.rotation.set(0,0,.5+2.1*ar);oc.tn.forEach(([a,c],i)=>{a.rotation.x=.3*Math.sin(bt*Math.PI+i*1.1);a.rotation.z=.16*Math.sin(bt*Math.PI*.5*2+i);c.rotation.x=.4*Math.sin(bt*Math.PI+i*1.1-.8)});const bk=(bt+5)%8<.2?.12:1;oc.ey.forEach(e=>e.scale.y=bk);oc.an.scale.setScalar(.2*(1+.5*pu))}
 cam.position.set(.05*Math.sin(t*31)*sh,5.55-.06*sh,7.7-.18*sh);cam.lookAt(0,1.05,-4.2);cam.rotateZ(.022*ci(2,t,.5));cam.updateMatrixWorld();r.setClearAlpha(0);r.render(S,cam);
 // composicion
 const g=x.createLinearGradient(0,0,0,1000);g.addColorStop(0,s0);g.addColorStop(.62,s1);g.addColorStop(1,f);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.drawImage(gl,0,0);bg.globalCompositeOperation='copy';bg.filter='blur(5px) brightness(.62) contrast(1.7)';bg.drawImage(gl,0,0,270,480);bg.filter='none';x.globalCompositeOperation='lighter';x.globalAlpha=.42;x.imageSmoothingQuality='high';x.drawImage(bl,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 // chispas y anillos en cada golpe
 const pr=(X,Y,Z)=>{const v=new T.Vector3(X,Y,Z).project(cam);return[(v.x+1)*540,(1-v.y)*960]};
 for(const q of parts){const a=t-q.t;if(a<0||a>.5)continue;const[X,Y]=pr((q.s=='B'?(q.c>.5?LX.L:LX.R):LX[q.s])*1.08,.3,1.3),an=q.a*6.283,d=(120+q.b*230)*(1-Math.exp(-a*7)),z=(10+q.c*20)*(1-a/.5);x.fillStyle=q.s=='B'?[CO.L,CO.R,'#fff'][Math.floor(q.c*3)]:q.c>.7?'#fff':CO[q.s];x.save();x.translate(X+Math.cos(an)*d*1.25,Y+Math.sin(an)*d*.75+a*a*350-30);x.rotate(.785+a*4);x.fillRect(-z/2,-z/2,z,z);x.restore()}
 for(const n of N)if(n.d&&t>n.t&&t<n.t+n.d+.3){const[X,Y]=pr(LX[n.s]*1.06,.4,1.5);for(let i=0;i<n.d*28;i++){const a=t-n.t-i/28;if(a<0||a>.3)continue;const u=rnd(i+n.t*7),v=rnd(i*3+n.t),z=(8+v*14)*(1-a/.3);x.fillStyle=v>.6?'#fff':CO[n.s];x.save();x.translate(X+(u-.5)*(150+500*a),Y-a*(420+300*v));x.rotate(.785);x.fillRect(-z/2,-z/2,z,z);x.restore()}}
 for(const n of N){const a=t-n.t;if(a<0||a>.32)continue;const q=a/.32;for(const s of n.s=='B'?['L','R']:[n.s]){const[X,Y]=pr(LX[s]*1.08,.2,1.7);x.globalAlpha=1-q;x.lineWidth=16*(1-q);x.strokeStyle=CO[n.s];x.beginPath();x.ellipse(X,Y,150+200*q,100+110*q,0,0,7);x.stroke()}x.globalAlpha=1}
 // marcador
 const sh2=x.createLinearGradient(0,0,0,560);sh2.addColorStop(0,'rgba(6,6,28,.5)');sh2.addColorStop(1,'rgba(6,6,28,0)');x.fillStyle=sh2;x.fillRect(0,0,W,560);
 x.save();x.translate(540,250);x.scale(1+.025*pu,1+.025*pu);txt('RITMO ESPACIAL',0,0,92,'#ffd23f',20);x.restore();x.fillStyle='#ff4f9a';x.fillRect(540-290,112,580,52);txt('EPISODIO '+EP+' · CON LOS PIES',540,152,38,'#fff');
 const MS=[[0,'Pisa con los pies: izquierda y derecha'],[4.8,'Blanco = ¡los dos pies!'],[8.6,'Barra larga = mantén el pie abajo'],[22.6,'Dos barras = ¡los dos pies abajo!'],[30.6,'Atención: pisadas dobles'],[40,'Barras seguidas: cambia de pie'],[45,'¡Último nivel! No pares'],[60.2,'Comenta a qué nivel llegaste']],msg=MS.filter(m=>m[0]<=bt).pop()[1];txt(msg,540,322,44,'#fff',12,'center','P');
 const bw=196,gp=14,x0=540-(bw*4+gp*3)/2;for(let i=0;i<4;i++){const X=x0+i*(bw+gp),p=clamp(D/LV-i);x.fillStyle='rgba(10,11,40,.8)';x.fillRect(X,352,bw,24);x.fillStyle=['#ffb13d','#ff6fa8','#54f0ff','#ffe3bd'][i];x.fillRect(X+4,356,(bw-8)*p,16)}
 {const q=fr*LV/V,z=1+.7*Math.exp(-q*7)*(t>.3?1:0);x.save();x.translate(540,440);x.scale(z,z);txt('NIVEL '+(lv+1)+' · '+TH[lv].name,0,0,46,'#fff',14);x.restore()}
 // combo
 {let c=0,lt=-9;for(const n of N)if(n.t<=t){c++;lt=n.t}if(c>1&&t<DUR-1.1){const z=1+.45*Math.exp(-(t-lt)*12);x.save();x.translate(905,745);x.rotate(.08);x.scale(z,z);txt('x'+c,0,0,84,c>=50?'#ff6fd0':c>=25?'#ffd23f':'#fff',18);x.restore()}}
 const wd=[[16,'¡ESO ES!'],[32,'¡QUÉ RITMO!'],[48,'¡MODO TURBO!']];for(const[b,s]of wd){const a=t-b*B;if(a>=0&&a<.9){const z=a<.12?mix(1.25,1,a/.12):1;x.globalAlpha=a>.65?1-(a-.65)/.25:1;x.save();x.translate(540,625);x.rotate(-.04);x.scale(z,z);txt(s,0,0,100,'#fff',24);x.restore();x.globalAlpha=1}}
 if(bt>61.9){const a=t-61.9*B,z=a<.12?mix(1.8,1,a/.12):1+.03*pu;x.save();x.translate(540,790);x.scale(z,z);x.fillStyle='#ffd23f';x.fillRect(-400,-110,800,170);x.fillStyle='#12133a';x.fillRect(-386,-96,772,142);txt('¿OTRA VEZ?',0,12,104,'#ffd23f');x.restore()}
 const q=Math.min(...[1,2,3].map(i=>Math.abs(t-i*16*B)));if(q<.16){x.fillStyle=`rgba(255,240,220,${.3*(1-q/.16)})`;x.fillRect(0,0,W,H)}
};
window.STARTS=[0,1,2,3,4,5,6,7].map(i=>i*DUR/8);window.DUR=DUR;draw(0);window.ready=true;
