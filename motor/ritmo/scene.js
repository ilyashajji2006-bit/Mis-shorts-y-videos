import * as T from 'three';
const N=await(await fetch('notas.json')).json();await document.fonts.load('40px G');await document.fonts.load('40px P');
const DUR=30,B=60/128,V=9.5,LEN=DUR*V,LV=LEN/4,W=1080,H=1920;
const CO={L:'#ff7a1f',R:'#3df07a',B:'#ffffff'},LX={L:-1.25,R:1.25};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,sm=x=>{x=clamp(x);return x*x*(3-2*x)};
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const o=document.getElementById('o'),x=o.getContext('2d'),gl=document.createElement('canvas');
const r=new T.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.toneMapping=T.NoToneMapping;
const S=new T.Scene();S.fog=new T.Fog('#000',26,78);const cam=new T.PerspectiveCamera(58,W/H,.1,400);
const U={bx:{value:0}};
const bend=m=>{m.onBeforeCompile=s=>{s.uniforms.bx=U.bx;s.vertexShader='uniform float bx;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nfloat bq=max(0.,-mvPosition.z-9.);mvPosition.x+=bx*bq*bq;mvPosition.y-=.0011*bq*bq;gl_Position=projectionMatrix*mvPosition;')};return m};
const lam=(c,e)=>bend(new T.MeshLambertMaterial({color:c,...(e?{emissive:e}:{})})),bas=(c,op=1,add=0)=>bend(new T.MeshBasicMaterial({color:c,transparent:op<1||!!add,opacity:op,...(add?{blending:T.AdditiveBlending,depthWrite:false}:{})}));
const G1=new T.BoxGeometry(1,1,1);
const box=(p,w,h,d,m,a=0,b=0,c=0)=>{const q=new T.Mesh(G1,m.isMaterial?m:lam(m));q.scale.set(w,h,d);q.position.set(a,b,c);p.add(q);return q};
const amb=new T.HemisphereLight('#dfe6ff','#40305a',1.9);S.add(amb);const sun=new T.DirectionalLight('#fff2dc',2.2);sun.position.set(-6,10,6);S.add(sun);
// ---- mundo
const TH=[{sky:['#070a24','#2c3a86'],fog:'#26336f',c:['#c9cede','#aab1c8','#8b93b0','#e6e9f3'],name:'LUNA'},
 {sky:['#2a0b1c','#f0713c'],fog:'#c9573a',c:['#d9582f','#b8411f','#ef8248','#8f2f1c'],name:'MARTE'},
 {sky:['#141046','#e0a860'],fog:'#8c6a78',c:['#f5d79b','#fff1cf','#d8a45f','#9fd8ff'],name:'SATURNO'},
 {sky:['#05020f','#5b1c9c'],fog:'#3a1470',c:['#3a2266','#54309a','#24123f','#ff5fd0'],name:'AGUJERO NEGRO'}];
const world=new T.Group();S.add(world);
{const it=[],mod=D=>((D%LEN)+LEN)%LEN;
 for(let i=-14;i*1.25<LEN+88;i++){const D=i*1.25,q=mod(D),k=Math.floor(q/LV),id=Math.round(q/1.25),th=TH[k];
  for(const s of[-1,1])for(let j=0;j<11;j++){const a=rnd(id*31+j*7.3+s*113),b=rnd(id*17+j*3.1+s*57+9),X=s*(3.5+j*1.25);let h,y=-1.2;const wv=Math.sin(id*.31+j*.6)+Math.sin(id*.13-j*.9+s*2);
   if(k<2){h=k==0?.5+.35*Math.max(0,wv)+j*.13+(a>.94?1.2:0):.5+(wv>.7?1.1*j*.42+.8:0)+j*.16+a*.25;it.push([X,y+h/2,-D,1.25,h,1.25,a>.75?th.c[3]:a>.4?th.c[0]:b>.5?th.c[1]:th.c[2]]);
    if(k==0&&a>.985)it.push([X,y+h+.35,-D,.7,.7,.7,'#7fe3ff'])}
   else if(k==2){if(a>.6){h=.25+b*.75;it.push([X,-1.6+j*.1+Math.sin(id*.7+j)*.8+b*1.1,-D,h*1.3,h*.7,h*1.2,th.c[b>.8?3:b>.45?1:b>.2?0:2]])}}
   else if(a>.66){h=.5+b*b*2.8;it.push([X+s*a,-1.8+b*2.2+j*.12,-D,.45+a*.4,h,.5,b>.84?th.c[3]:th.c[b>.5?1:b>.2?0:2]])}}
  }
 const m=new T.InstancedMesh(G1,lam('#fff'),it.length),d=new T.Object3D(),c=new T.Color();it.forEach((q,i)=>{d.position.set(q[0],q[1],q[2]);d.scale.set(q[3],q[4],q[5]);d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,c.set(q[6]))});m.frustumCulled=false;world.add(m);
 // camino
 const p=[],R=x=>rnd(x);for(let i=-14;i*1.25<LEN+88;i++){const id=Math.round(mod(i*1.25)/1.25);for(let j=0;j<4;j++)p.push([(j-1.5)*1.25,-.16-.05*R(id*5+j),-i*1.25,(id+j)%2,j])}
 const pm=new T.InstancedMesh(G1,lam('#fff'),p.length);p.forEach((q,i)=>{d.position.set(q[0],q[1],q[2]);d.scale.set(1.21,.3,1.21);d.updateMatrix();pm.setMatrixAt(i,d.matrix);pm.setColorAt(i,c.set(q[3]?'#2b2f5c':'#232650'))});pm.frustumCulled=false;world.add(pm);
 for(const X of[-2.62,0,2.62]){const e=box(world,X?.13:.06,X?.22:.05,LEN+110,bas(X<0?CO.L:X>0?CO.R:'#8f97d8'),X,X?0:.02,-(LEN+70)/2);e.geometry=new T.BoxGeometry(1,1,1,1,1,260);e.frustumCulled=false}
 // puertas entre niveles
 for(const k of[1,2,3,5]){const D=k*LV,g=new T.Group();g.position.z=-D;world.add(g);const mt=bas('#fff');for(const s of[-1,1])box(g,.35,4.2,.35,mt,s*3.15,2,0);box(g,6.65,.35,.35,mt,0,4.1,0)}
}
// ---- notas
const slab=(col,w,d)=>{const g=new T.Group();box(g,w,.2,d,bas(col),0,.12,0);box(g,w-.22,.06,d-.22,bas('#15173a'),0,.22,0);world.add(g);return g};
const tag=(txt,col,w=256)=>{const c=document.createElement('canvas');c.width=w;c.height=128;const g=c.getContext('2d');g.font='84px G';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(txt,w/2,70);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return bend(new T.MeshBasicMaterial({map:t,transparent:true}))};
const TG={L:tag('I',CO.L),R:tag('D',CO.R),B:tag('¡PALMADA!',CO.B,640),HL:tag('PUÑO',CO.L,320),HR:tag('PUÑO',CO.R,320)};
for(const n of N){const D=n.t*V,l=n.d*V,w=n.s=='B'?4.7:2.05,d=l?l:1.3;n.g=slab(CO[n.s],w,d);n.g.position.set(n.s=='B'?0:LX[n.s],0,-D-(l?l/2:0));
 const q=new T.Mesh(new T.PlaneGeometry(n.s=='B'?4.2:l?1.8:1.75,n.s=='B'?1.15:l?1.15:1.15),TG[l?'H'+n.s:n.s]);q.rotation.x=-Math.PI/2;q.position.set(0,.28,l?l/2-.85:0);n.g.add(q);
 if(l)for(let z=l/2-1.95;z>-l/2+.4;z-=.75)for(const s of[-1,1]){const c=box(n.g,.62,.05,.14,bas(CO[n.s]),s*.24,.27,z);c.rotation.y=s*.6}}
// ---- consola, tambores y guantes
const fix=new T.Group();S.add(fix);
box(fix,6.4,.7,3.1,lam('#3a3f78'),0,-.32,2.15);box(fix,6.4,.12,.16,bas('#aeb6ff'),0,.05,.62);box(fix,6.1,.06,2.7,lam('#262a57'),0,.05,2.2);
const pad={},glove={};
for(const s of['L','R']){const m=bas(CO[s]);const g=new T.Group();g.position.set(LX[s]*1.06,.1,1.95);fix.add(g);const a=new T.Mesh(new T.CylinderGeometry(1.08,1.12,.16,8),lam('#171a3d'));a.rotation.y=Math.PI/8;g.add(a);const e=new T.Mesh(new T.TorusGeometry(1.05,.07,4,8),m);e.rotation.set(Math.PI/2,0,Math.PI/8);e.position.y=.09;g.add(e);const f=new T.Mesh(new T.CircleGeometry(1,8),bas(CO[s],.5,1));f.rotation.set(-Math.PI/2,0,Math.PI/8);f.position.y=.1;g.add(f);pad[s]={f,g};
 // guante de astronauta visto desde arriba
 const h=new T.Group(),sg=s=='L'?1:-1,wh=lam('#f4f5fb'),gr=lam('#c9cde0'),cl=lam(CO[s]);fix.add(h);const k=new T.Group();h.add(k);
 box(k,.98,.36,.86,wh,0,0,0);box(k,.7,.1,.5,cl,0,.2,.02);box(k,.86,.42,.3,gr,0,0,.55);box(k,1.02,.5,.22,cl,0,0,.76);box(k,.92,.46,.7,wh,0,0,1.2);
 const F=[];for(let i=0;i<4;i++){const a=new T.Group();a.position.set((i-1.5)*.25,.02,-.42);k.add(a);const L=[.5,.62,.66,.52][s=='L'?i:3-i];box(a,.22,.27,L*.55,wh,0,0,-L*.27);const b=new T.Group();b.position.z=-L*.55;a.add(b);box(b,.215,.25,L*.5,wh,0,0,-L*.22);box(b,.225,.26,.12,cl,0,0,-L*.42);F.push([a,b])}
 const th=new T.Group();th.position.set(sg*.46,-.02,.05);k.add(th);box(th,.26,.27,.55,wh,sg*.08,0,-.2);box(th,.27,.28,.12,cl,sg*.08,0,-.43);
 glove[s]={h,k,F,th,sg}}
// ---- mascota: pulpo astronauta de bloques
const oc=(()=>{const g=new T.Group();S.add(g);const v=lam('#a05cff'),d=lam('#7a3fe0'),p=lam('#ff9fd0'),b=new T.Group();g.add(b);box(b,1.05,.95,.9,v,0,.95,0);box(b,.8,.2,.7,v,0,1.5,0);box(b,.2,.12,.03,p,-.33,.78,.46);box(b,.2,.12,.03,p,.33,.78,.46);
 const W1=bas('#fff'),K=bas('#1a1030');const ey=[];for(const s of[-1,1]){const e=new T.Group();e.position.set(s*.24,1.02,.46);b.add(e);box(e,.26,.32,.03,W1);box(e,.15,.2,.03,K,0,-.02,.02);box(e,.06,.06,.03,W1,.04,.05,.035);ey.push(e)}box(b,.22,.08,.03,K,0,.76,.47);
 const gl=new T.Mesh(new T.BoxGeometry(1.5,1.4,1.3),bas('#9fe8ff',.17,0));gl.position.y=1.1;b.add(gl);box(b,1.4,.14,1.2,lam('#f4f5fb'),0,.42,0);box(b,.06,.4,.06,lam('#f4f5fb'),.45,1.98,0);const an=box(b,.2,.2,.2,bas('#ffd23f'),.45,2.22,0);
 const tn=[];for(let i=0;i<6;i++){const a=new T.Group();a.position.set((i%3-1)*.42,.38,i<3?.25:-.25);b.add(a);box(a,.26,.42,.26,i%2?d:v,0,-.18,0);const c=new T.Group();c.position.y=-.38;a.add(c);box(c,.22,.3,.22,i%2?v:d,0,-.1,0);tn.push([a,c])}
 const arm={};for(const s of['L','R']){const q=s=='L'?-1:1,a=new T.Group();a.position.set(q*.62,.62,.1);b.add(a);box(a,.24,.62,.24,v,0,-.3,0);const m=bas(CO[s]);box(a,.34,.3,.34,m,0,-.68,0);arm[s]=a}
 const ds=new T.Group();g.add(ds);const pl=new T.Mesh(new T.CylinderGeometry(1,.7,.22,8),lam('#ffd23f'));pl.position.y=-.32;ds.add(pl);const fl=new T.Mesh(new T.CircleGeometry(.75,8),bas('#7fe3ff',.8,1));fl.rotation.x=Math.PI/2;fl.position.y=-.46;ds.add(fl);
 return{g,b,ey,tn,arm,an}})();
// ---- cielo
const sky=new T.Group();S.add(sky);const nf=m=>{m.fog=false;return m};
const st=(()=>{const n=700,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(rnd(i)-.5)*230;p[i*3+1]=rnd(i+.3)*150-22;p[i*3+2]=-170}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const m=nf(new T.PointsMaterial({color:'#fff',size:4,sizeAttenuation:false,transparent:true}));const q=new T.Points(g,m);sky.add(q);return q})();
const ptex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');for(let j=0;j<h;j++)for(let i=0;i<w;i++){g.fillStyle=f(i/w,j/h,i,j);g.fillRect(i,j,1,1)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;return t};
const fb=(a,b)=>{let s=0,k=.5,f=1;for(let i=0;i<4;i++){s+=k*(.5+.5*Math.sin(a*6.283*f*2+Math.sin(b*9*f+i*2)*1.7+i*3.1)*Math.cos(b*7*f+i*1.3));k*=.5;f*=2}return s};
const ball=(R,t)=>new T.Mesh(new T.SphereGeometry(R,40,28),nf(new T.MeshLambertMaterial({map:t})));
const PL=[new T.Group(),new T.Group(),new T.Group(),new T.Group()];PL.forEach(p=>sky.add(p));
PL[0].add(ball(17,ptex(96,48,(a,b)=>{const q=fb(a,b);return b<.1||b>.9?'#f3f8ff':q>.56?(q>.63?'#4fa84c':'#7fc45a'):q>.36&&q<.4?'#e8f2ff':q<.28?'#1d55c4':'#2a74e0'})));
{const a=ball(9,ptex(48,24,(a,b)=>fb(a,b)>.5?'#fff3c9':'#ffe49a'));a.material=nf(new T.MeshBasicMaterial({color:'#fff2c4'}));a.position.set(-13,5,0);PL[1].add(a);const m=ball(5,ptex(40,20,(a,b)=>fb(a,b)>.5?'#a5918a':'#7f6d6a'));m.position.set(17,14,4);PL[1].add(m)}
{const g=new T.Group();g.rotation.set(.38,0,-.32);PL[2].add(g);g.add(ball(14,ptex(8,40,(a,b)=>['#f7dca2','#e9bf7c','#fff0c8','#d9a765','#f2cf90'][Math.floor(b*17)%5])));for(const[a,b,c,op]of[[18,22,'#ffe7b5',.95],[22.6,25.5,'#c99a66',.9],[26,28.5,'#fff3d6',.75]]){const m=new T.Mesh(new T.RingGeometry(a,b,72),nf(new T.MeshBasicMaterial({color:c,side:T.DoubleSide,transparent:true,opacity:op})));m.rotation.x=-Math.PI/2;g.add(m)}}
const disk=(()=>{const g=new T.Group();PL[3].add(g);const c=document.createElement('canvas');c.width=c.height=512;const q=c.getContext('2d');for(let i=0;i<1500;i++){const R=118+rnd(i)*rnd(i+.5)*138,a=rnd(i+.2)*6.283,k=(R-118)/138;q.strokeStyle=k<.18?'#fff6dc':k<.45?'#ffc061':k<.7?'#ff6fae':'#8a4bff';q.globalAlpha=.55*(1-k*.75);q.lineWidth=2.5;q.beginPath();q.arc(256,256,R,a,a+.25+rnd(i+.7)*.5);q.stroke()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const mk=(s)=>new T.Mesh(new T.PlaneGeometry(s,s),nf(new T.MeshBasicMaterial({map:t,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})));
 const back=mk(56);back.position.z=-3;g.add(back);const s=new T.Mesh(new T.SphereGeometry(12.6,40,28),nf(new T.MeshBasicMaterial({color:'#000'})));g.add(s);const f=mk(96);const w=new T.Group();w.rotation.set(-1.36,0,0);w.add(f);g.add(w);g.rotation.z=.18;return{back,f}})();
// ---- estado por tiempo
const hits=[];for(const n of N)hits.push(n.t);
const last=(s,t)=>{let b=null;for(const n of N)if((n.s==s||n.s=='B')&&n.t<=t+1e-4)b=n;return b},next=(s,t)=>N.find(n=>(n.s==s||n.s=='B')&&n.t>t+1e-4);
const cA=new T.Color(),cB=new T.Color(),hex=(a,b,k)=>'#'+cA.set(a).lerp(cB.set(b),k).getHexString();
const bl=document.createElement('canvas');bl.width=270;bl.height=480;const bg=bl.getContext('2d');
const txt=(s,X,Y,z,f,st=0,al='center',fn='G')=>{x.font=z+'px '+fn;x.textAlign=al;x.textBaseline='alphabetic';x.lineJoin='round';if(st){x.lineWidth=st;x.strokeStyle='#0b0c26';x.strokeText(s,X,Y)}x.fillStyle=f;x.fillText(s,X,Y)};
const parts=[];for(const n of N)for(let i=0;i<14;i++)parts.push({t:n.t,s:n.s,a:rnd(n.t*9+i),b:rnd(n.t*5+i*2.3),c:rnd(n.t*3+i*1.7)});
window.draw=t=>{t=Math.min(t,DUR-1e-5);const D=t*V,lv=Math.min(3,Math.floor(D/LV)),fr=D/LV-lv,k=sm((fr-.86)/.14),nx=(lv+1)%4,bt=t/B,ph=bt%1,pu=Math.exp(-ph*5);
 const A=TH[lv],C=TH[nx],f=hex(A.fog,C.fog,k);S.fog.color.set(f);const s0=hex(A.sky[0],C.sky[0],k),s1=hex(A.sky[1],C.sky[1],k);
 world.position.z=D;U.bx.value=.0045*Math.sin(t/DUR*6.283*3);
 PL.forEach((p,i)=>{let w=i==lv?1-k:i==nx?k:0;p.visible=w>.002;const e=1-w;p.position.set((i==lv?-1:1)*e*46+[13,2,-3,0][i],15+[1,-1,2,3][i]-e*18,-150);p.scale.setScalar((.72+.28*w)*(1+.012*pu)*[1.05,1.15,1,1.05][i])});
 PL[0].children[0].rotation.y=t*.25;PL[2].children[0].children[0].rotation.y=t*.3;disk.back.rotation.z=-t*.8;disk.f.rotation.z=-t*1.1;st.material.opacity=.95;
 // notas ya tocadas
 for(const n of N){const a=t-n.t;n.g.visible=n.d?a<n.d:a<0;if(n.d&&a>0&&a<n.d){const l=(n.d-a)*V;n.g.visible=l>.05;}}
 for(const n of N)if(n.d){const a=clamp(t-n.t,0,n.d),l=Math.max(.02,(n.d-a)*V),L0=n.d*V;n.g.scale.z=l/L0;n.g.position.z=-(n.t+a)*V-l/2}
 // guantes
 let sh=0;for(const s of['L','R']){const g=glove[s],p=last(s,t),q=next(s,t),a=p?t-p.t:9,b=q?q.t-t:9,hold=p&&p.d&&a<p.d+.06;let y=.92+.05*Math.sin(t*6.7+(s=='L'?0:1)),X=LX[s]*1.06,Z=1.85,rx=.1,rz=0,cu=.12,clapn=0;
  const up=sm(1-Math.abs(b-.16)/.13)*.28;y+=up;rx+=up*.9;
  if(p&&!p.d&&p.s!='B'){const e=a<.05?0:sm((a-.05)/.16);y=mix(.38,y,e);rx=mix(-.03,rx,e)}else if(b<.055&&q.s!='B'){y=mix(.38,y,clamp(b/.055));rx=mix(-.03,rx,clamp(b/.055))}
  if(hold){const e=sm(a/.05)*(1-sm((a-p.d)/.06));y=mix(y,.52+.025*Math.sin(t*70),e);cu=mix(cu,1,e);rx=mix(rx,0,e)}
  const nb=q&&q.s=='B'?sm(1-(b-.0)/.2):0,pb=p&&p.s=='B'?1-sm((a-.07)/.17):0;clapn=Math.max(nb,pb);if(clapn>0){X=mix(X,g.sg*-.27,clapn);y=mix(y,1.05,clapn);rz=-g.sg*-1.35*clapn;rx=mix(rx,.25,clapn);Z=mix(Z,1.75,clapn)}
  g.h.position.set(X,y,Z);g.h.rotation.set(rx,0,rz);g.F.forEach(([u,w],i)=>{u.rotation.x=-1.45*cu+.1-.0*i;w.rotation.x=-1.6*cu});g.th.rotation.y=g.sg*(-.45+.95*cu);
  const ht=p&&!(p.s=='B')?hold?.75+.2*Math.sin(t*40):Math.exp(-a*9):0;pad[s].f.material.opacity=clamp(.1+ht);pad[s].g.position.y=.1-.06*Math.exp(-a*16)*(p&&p.s!='B'?1:0);if(a<.2)sh=Math.max(sh,Math.exp(-a*18)*(p.s=='B'?1:.35))}
 // mascota
 {const lp=last('L',t),rp=last('R',t),al=lp?Math.exp(-(t-lp.t)*(lp.d?1.5:6)):0,ar=rp?Math.exp(-(t-rp.t)*(rp.d?1.5:6)):0,w=Math.sin(bt*Math.PI);oc.g.position.set(3.05+.12*w,1.25+.16*Math.abs(Math.cos(bt*Math.PI)),-8.4);oc.g.rotation.y=-.38+.16*w;oc.g.scale.setScalar(1.15);oc.b.rotation.z=.1*w;oc.b.scale.set(1+.06*pu,1-.08*pu,1+.06*pu);
  oc.arm.L.rotation.set(0,0,-.5-2.1*al);oc.arm.R.rotation.set(0,0,.5+2.1*ar);oc.tn.forEach(([a,c],i)=>{a.rotation.x=.3*Math.sin(bt*Math.PI+i*1.1);a.rotation.z=.16*Math.sin(bt*Math.PI*.5*2+i);c.rotation.x=.4*Math.sin(bt*Math.PI+i*1.1-.8)});const bk=bt%7.3<.18?.12:1;oc.ey.forEach(e=>e.scale.y=bk);oc.an.scale.setScalar(.2*(1+.5*pu))}
 cam.position.set(.05*Math.sin(t*31)*sh,5.55-.06*sh,7.7-.18*sh);cam.lookAt(0,1.05,-4.2);cam.updateMatrixWorld();r.setClearAlpha(0);r.render(S,cam);
 // composicion
 const g=x.createLinearGradient(0,0,0,1000);g.addColorStop(0,s0);g.addColorStop(.62,s1);g.addColorStop(1,f);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.drawImage(gl,0,0);bg.globalCompositeOperation='copy';bg.filter='blur(5px) brightness(.62) contrast(1.7)';bg.drawImage(gl,0,0,270,480);bg.filter='none';x.globalCompositeOperation='lighter';x.globalAlpha=.42;x.imageSmoothingQuality='high';x.drawImage(bl,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 // chispas y anillos en cada golpe
 const pr=(X,Y,Z)=>{const v=new T.Vector3(X,Y,Z).project(cam);return[(v.x+1)*540,(1-v.y)*960]};
 for(const q of parts){const a=t-q.t;if(a<0||a>.5)continue;const[X,Y]=pr(q.s=='B'?0:LX[q.s]*1.06,q.s=='B'?1.1:.3,1.7),an=q.a*6.283,d=(120+q.b*230)*(1-Math.exp(-a*7)),z=(10+q.c*20)*(1-a/.5);x.fillStyle=q.s=='B'?[CO.L,CO.R,'#fff'][Math.floor(q.c*3)]:q.c>.7?'#fff':CO[q.s];x.fillRect(X+Math.cos(an)*d*1.25-z/2,Y+Math.sin(an)*d*.75+a*a*350-z/2-30,z,z)}
 for(const n of N){const a=t-n.t;if(a<0||a>.32)continue;const[X,Y]=pr(n.s=='B'?0:LX[n.s]*1.06,n.s=='B'?1.1:.2,1.9),q=a/.32;x.globalAlpha=1-q;x.lineWidth=16*(1-q);x.strokeStyle=CO[n.s];x.beginPath();x.ellipse(X,Y,(n.s=='B'?120:130)+230*q,((n.s=='B'?120:70)+(n.s=='B'?230:120)*q),0,0,7);x.stroke();x.globalAlpha=1}
 // marcador
 const sh2=x.createLinearGradient(0,0,0,560);sh2.addColorStop(0,'rgba(6,6,28,.5)');sh2.addColorStop(1,'rgba(6,6,28,0)');x.fillStyle=sh2;x.fillRect(0,0,W,560);
 x.save();x.translate(540,250);x.scale(1+.025*pu,1+.025*pu);txt('RITMO ESPACIAL',0,0,92,'#ffd23f',20);x.restore();
 const msg=t<4.9?'Toca la mesa: izquierda y derecha':t<8.6?'Blanco = ¡palmada!':t<15?'Barra larga = cierra el puño':t<22.5?'Ahora más rápido…':t<28.4?'¡Último nivel!':'Comenta a qué nivel llegaste';txt(msg,540,322,44,'#fff',12,'center','P');
 const bw=196,gp=14,x0=540-(bw*4+gp*3)/2;for(let i=0;i<4;i++){const X=x0+i*(bw+gp),p=clamp(D/LV-i);x.fillStyle='rgba(10,11,40,.8)';x.fillRect(X,352,bw,24);x.fillStyle=['#dfe4f5','#ff8a4a','#ffd98f','#c07bff'][i];x.fillRect(X+4,356,(bw-8)*p,16)}
 {const q=fr*LV/V,z=1+.7*Math.exp(-q*7)*(t>.3?1:0);x.save();x.translate(540,440);x.scale(z,z);txt('NIVEL '+(lv+1)+' · '+TH[lv].name,0,0,46,'#fff',14);x.restore()}
 // combo
 {let c=0,lt=-9;for(const n of N)if(n.t<=t){c++;lt=n.t}if(c>1&&t<DUR-.35){const z=1+.45*Math.exp(-(t-lt)*12);x.save();x.translate(150,800);x.rotate(-.08);x.scale(z,z);txt('x'+c,0,0,84,c>=40?'#ff6fd0':c>=20?'#ffd23f':'#fff',18);x.restore()}}
 const wd=[[16,'¡BIEN!'],[32,'¡GENIAL!'],[48,'¡IMPARABLE!']];for(const[b,s]of wd){const a=t-b*B;if(a>=0&&a<.9){const z=a<.12?mix(2,1,a/.12):1;x.globalAlpha=a>.65?1-(a-.65)/.25:1;x.save();x.translate(540,700);x.rotate(-.05);x.scale(z,z);txt(s,0,0,120,'#fff',26);x.restore();x.globalAlpha=1}}
 if(t>28.95){const a=t-28.95,z=a<.12?mix(1.8,1,a/.12):1+.03*pu;x.save();x.translate(540,790);x.scale(z,z);x.fillStyle='#ffd23f';x.fillRect(-400,-110,800,170);x.fillStyle='#12133a';x.fillRect(-386,-96,772,142);txt('¿OTRA VEZ?',0,12,104,'#ffd23f');x.restore()}
 const q=Math.min(...[1,2,3].map(i=>Math.abs(t-i*7.5)));if(q<.12){x.fillStyle=`rgba(255,255,255,${.55*(1-q/.12)})`;x.fillRect(0,0,W,H)}
};
window.STARTS=[0,1,2,3,4,5,6,7].map(i=>i*3.75);window.DUR=DUR;draw(0);window.ready=true;
