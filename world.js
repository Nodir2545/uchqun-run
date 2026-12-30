// ===== 3D dunyo: bozor, to'siqlar, qahramon =====
const T=THREE,cv=document.getElementById('gl');
const ren=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.1,220);
ren.setClearColor(0,0);
const hemi=new T.HemisphereLight(0xffffff,0xd9a66a,.74);scene.add(hemi);
const sun=new T.DirectionalLight(0xfff0cf,.5);sun.position.set(-6,12,8);scene.add(sun);

// Rang old chizig'i: shu masofadan narisi kulrang. Bola yugurgani sari uzoqlashadi.
const U={front:{value:200}};
function bend(m,keep,near=62,far=88){m.onBeforeCompile=s=>{s.uniforms.uF=U.front;s.uniforms.uK={value:keep?1:0};s.uniforms.uN={value:new T.Vector2(near,far)};
 s.vertexShader='varying float vZ;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvZ=-mvPosition.z;float bd=max(0.,vZ-12.);mvPosition.y-=bd*bd*.00012;gl_Position=projectionMatrix*mvPosition;');
 s.fragmentShader='varying float vZ;uniform float uF;uniform float uK;uniform vec2 uN;\n'+s.fragmentShader.replace('#include <fog_fragment>','#include <fog_fragment>\nfloat gm=(1.-uK)*smoothstep(uF-5.,uF+5.,vZ);float gl=dot(gl_FragColor.rgb,vec3(.3,.55,.15));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(gl*.8+.06),gm);float fd=1.-smoothstep(uN.x,uN.y,vZ);\n'+(m.transparent?'#if 0':'#if 1')+'\ngl_FragColor=vec4(gl_FragColor.rgb*fd,fd);\n#else\ngl_FragColor.a*=fd;\n#endif')};return m}
const basic=(o,keep=1)=>bend(new T.MeshBasicMaterial(o),keep);

// Shakllarni bitta geometriyaga birlashtirish (telefonda tez ishlashi uchun)
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler();
function bake(parts){const P=[],N=[],C=[];
 for(const [g0,col,p=[0,0,0],r=[0,0,0],s=[1,1,1]] of parts){const g=g0.index?g0.toNonIndexed():g0.clone();
  _m.compose(new T.Vector3(...p),_q.setFromEuler(_e.set(...r)),new T.Vector3(...s));g.applyMatrix4(_m);
  const c=new T.Color(col);P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++)C.push(c.r,c.g,c.b)}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('color',new T.Float32BufferAttribute(C,3));return o}
const B=(w,h,d)=>new T.BoxGeometry(w,h,d),S=(r,a=24,b=16)=>new T.SphereGeometry(r,a,b),CY=(a,b,h,n=12)=>new T.CylinderGeometry(a,b,h,n),DOME=(r)=>new T.SphereGeometry(r,16,8,0,Math.PI*2,0,Math.PI/2);
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=4;return t}

// --- Teksturalar: hammasi kod bilan chiziladi ---
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const rep=t=>{t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const FONT=(z,w=800)=>`${w} ${z}px Rubik,system-ui,sans-serif`;
// Metall va plastik jilosi (matcap)
const matc=(hi,mid,lo,rim)=>tex(256,256,x=>{let g=x.createRadialGradient(100,78,6,128,128,132);g.addColorStop(0,hi);g.addColorStop(.42,mid);g.addColorStop(.86,lo);g.addColorStop(1,rim);x.fillStyle=g;x.fillRect(0,0,256,256);g=x.createLinearGradient(0,150,0,250);g.addColorStop(0,'#fff0');g.addColorStop(.6,'#ffffff40');g.addColorStop(1,'#fff0');x.fillStyle=g;x.beginPath();x.ellipse(128,196,86,34,0,0,7);x.fill();g=x.createRadialGradient(88,60,2,88,60,34);g.addColorStop(0,'#ffffffee');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(40,20,100,90)});
const mcap=(a,o={},keep=1)=>bend(new T.MeshMatcapMaterial({matcap:matc(...a),...o}),keep);
const GOLD=mcap(['#fff6cf','#ffc93c','#c97a08','#ffe28a']),STEEL=mcap(['#ffffff','#c9d3ee','#5a6596','#dfe8ff']),NIGHT=mcap(['#7f8cff','#2b327a','#12163f','#5d6cff']);
const grain=(x,w,h,n,cols,a,b)=>{for(let i=0;i<n;i++){x.fillStyle=cols[i%cols.length];x.globalAlpha=.15+rnd()*.35;x.beginPath();x.ellipse(rnd()*w,rnd()*h,a+rnd()*b,a+rnd()*b*.7,rnd()*3,0,7);x.fill()}x.globalAlpha=1};

// Yo'l va chetidagi yer
const roadT=rep(tex(512,512,()=>{}));roadT.anisotropy=8;roadT.repeat.set(1,20);
const road=new T.Mesh(new T.PlaneGeometry(7.4,148,1,60),bend(new T.MeshLambertMaterial({map:roadT}),0,66,96));road.rotation.x=-Math.PI/2;road.position.z=-60;scene.add(road);
const sandT=rep(tex(512,512,x=>{x.fillStyle='#d9d9d9';x.fillRect(0,0,512,512);for(const dx of[0,512])for(const dy of[0,512]);grain(x,512,512,500,['#ffffff','#a9a9a9','#c4c4c4'],10,46);grain(x,512,512,2600,['#fff','#8d8d8d','#b9b9b9','#777'],.8,3);x.lineWidth=1.4;for(let i=0;i<1500;i++){const a=rnd()*512,b=rnd()*512;x.strokeStyle=i%2?'#ffffff66':'#6a6a6a55';x.beginPath();x.moveTo(a,b);x.lineTo(a+rnd()*7-3.5,b-5-rnd()*8);x.stroke()}}));sandT.repeat.set(9,9);
const sand=new T.Mesh(new T.PlaneGeometry(60,60,1,30),bend(new T.MeshLambertMaterial({map:sandT}),0,15,30));sand.rotation.x=-Math.PI/2;sand.position.set(0,-.05,-20);scene.add(sand);

// Tanga: yumaloq qirrali tilla, o'rtasida yulduz
const lathe=(P,n=40)=>{const g=new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n);g.rotateX(Math.PI/2);return g};
const merge=L=>{const o=new T.BufferGeometry(),P=[],N=[],U=[];for(let g of L){g=g.index?g.toNonIndexed():g;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);U.push(...g.attributes.uv.array)}o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('uv',new T.Float32BufferAttribute(U,2));return o};
const starG=(r,d)=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,q=i%2?r*.46:r;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:2}).translate(0,0,-d/2)};
const ring=[[0,-.035],[.27,-.035],[.3,-.075],[.36,-.075],[.395,-.05],[.405,0],[.395,.05],[.36,.075],[.3,.075],[.27,.035],[0,.035]];
const G={coin:merge([lathe(ring),starG(.2,.1)]),rim:lathe([[.41,-.05],[.44,-.085],[.5,-.085],[.53,-.05],[.54,0],[.53,.05],[.5,.085],[.44,.085],[.41,.05]])};
const pools={};
function take(k,make){const p=pools[k]||(pools[k]=[]);const m=p.pop()||make();m.visible=true;m.scale.set(1,1,1);m.rotation.set(0,0,0);scene.add(m);m.userData.k=k;return m}
function give(m){m.visible=false;scene.remove(m);(pools[m.userData.k]||(pools[m.userData.k]=[])).push(m)}
const HZ=['cart','car','low','high','roll','water','side','long','enc'];
const blobT=tex(64,64,x=>{const g=x.createRadialGradient(32,32,4,32,32,31);g.addColorStop(0,'#3a1c10aa');g.addColorStop(1,'#3a1c1000');x.fillStyle=g;x.fillRect(0,0,64,64)});
const blob=()=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),basic({map:blobT,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;return m};

const imgTex={};
function svgTex(k,s){if(imgTex[k])return imgTex[k];const c=document.createElement('canvas');c.width=c.height=192;const t=imgTex[k]=new T.CanvasTexture(c),i=new Image();i.onload=()=>{c.getContext('2d').drawImage(i,0,0,192,192);t.needsUpdate=true};i.src=uri(s);return t}

const bubT=tex(256,256,x=>{let g=x.createRadialGradient(128,128,60,128,128,126);g.addColorStop(0,'#ffffff10');g.addColorStop(.75,'#bfe6ff38');g.addColorStop(.94,'#ffffffd8');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,256,256);x.fillStyle='#ffffffcc';x.beginPath();x.ellipse(82,66,30,15,-.7,0,7);x.fill();x.beginPath();x.ellipse(176,196,12,6,-.7,0,7);x.fill()}),glowT=tex(128,128,x=>{const g=x.createRadialGradient(64,64,4,64,64,63);g.addColorStop(0,'#ffffffcc');g.addColorStop(.4,'#ffffff55');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128)});
const pln=(w,h,o,keep=1)=>new T.Mesh(new T.PlaneGeometry(w,h),basic({transparent:true,depthWrite:false,...o},keep));
const BC={magnet:0xff5a6e,x2:0xb07bff,shield:0x5fb4ff,rainbow:0xff7ac0,rocket:0xffb340,turbo:0xff8a3c};
const bonusMesh=k=>take('b_'+k,()=>{const g=new T.Group(),a=pln(2.5,2.5,{map:glowT,color:BC[k],opacity:.85}),p=pln(.95,.95,{map:svgTex(k,ICON[k])}),h=pln(1.6,1.6,{map:bubT});p.renderOrder=2;h.renderOrder=3;g.add(a,p,h);return g});
Object.keys(BONUS).forEach(k=>svgTex(k,ICON[k]));

// Darvoza: shisha panellar
const imgs={},POLE=new T.CylinderGeometry(.07,.07,4.3,14),BAR=new T.CylinderGeometry(.1,.1,7.1,14).rotateZ(Math.PI/2),KNOB=new T.SphereGeometry(.17,18,12);
function gateMesh(q){const g=take('gateG',()=>{const g=new T.Group();for(const x of[-3.4,-1.13,1.13,3.4]){const m=new T.Mesh(POLE,STEEL),k=new T.Mesh(KNOB,GOLD);m.position.set(x,2.15,0);k.position.set(x,4.36,0);g.add(m,k)}const b=new T.Mesh(BAR,NIGHT);b.position.y=4.1;g.add(b);
  g.userData.p=[-2.25,0,2.25].map(x=>{const c=document.createElement('canvas');c.width=c.height=256;const t=new T.CanvasTexture(c),m=pln(2.06,2.06,{map:t}),v=pln(2.1,1.7,{map:veilT,color:0x5fd7ff,opacity:.55});m.position.set(x,2.85,.1);v.position.set(x,.9,.04);m.renderOrder=3;g.add(v,m);return{c,t,v,base:0x5fd7ff}});return g});
 g.userData.p.forEach((p,i)=>{p.v.material.color.set(p.base);panel(p,q.opts[i],'#ffffff')});return g}
const veilT=tex(8,128,x=>{const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#ffffff20');g.addColorStop(1,'#ffffffcc');x.fillStyle=g;x.fillRect(0,0,8,128)});
function panel(p,o,bg){const x=p.c.getContext('2d');x.clearRect(0,0,256,256);let g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,'#7c8bff');g.addColorStop(1,'#27d3e6');x.fillStyle=g;rr(x,2,2,252,252,56);x.fill();g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#ffffff');g.addColorStop(1,bg==='#ffffff'?'#e4eaff':bg);x.fillStyle=g;rr(x,14,14,228,228,46);x.fill();
 if(o.t){x.fillStyle='#141a4a';let z=144;const f=()=>x.font=FONT(z);f();while(x.measureText(o.t).width>204){z-=6;f()}x.textAlign='center';x.textBaseline='middle';x.fillText(o.t,128,134)}
 else if(o.c){x.fillStyle=o.c;x.beginPath();x.arc(128,128,80,0,7);x.fill();x.fillStyle='#ffffff55';x.beginPath();x.ellipse(100,92,26,16,-.6,0,7);x.fill()}
 else if(imgs[o.s])x.drawImage(imgs[o.s],40,40,176,176);
 p.t.needsUpdate=true}
for(const k in SHP){const i=new Image();i.onload=()=>imgs[k]=i;i.src=uri(shp(k,'#0f8f8d'))}

// Zarrachalar
const PN=180,pg=new T.BufferGeometry(),pp=new Float32Array(PN*3),pc=new Float32Array(PN*3),pv=[...Array(PN)].map(()=>({l:0,x:0,y:0,z:0}));let pi=0;pp.fill(-99);
pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));
const pts=new T.Points(pg,new T.PointsMaterial({size:.3,vertexColors:true,transparent:true,depthWrite:false,map:tex(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.35,'#ffffffd0');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64)})}));pts.frustumCulled=false;scene.add(pts);
function burst(x,y,z,n,cols,v=5){const c=new T.Color();while(n--){const i=pi++%PN;pp[i*3]=x;pp[i*3+1]=y;pp[i*3+2]=z;c.set(pick(cols));pc.set([c.r,c.g,c.b],i*3);const a=Math.random()*6.28;pv[i]={l:.5+Math.random()*.5,x:Math.cos(a)*v*Math.random(),y:2+Math.random()*v,z:Math.sin(a)*v*Math.random()}}pg.attributes.color.needsUpdate=true}
function stepParts(dt,mv){for(let i=0;i<PN;i++){const v=pv[i];if(v.l<=0)continue;v.l-=dt;v.y-=14*dt;pp[i*3]+=v.x*dt;pp[i*3+1]+=v.y*dt;pp[i*3+2]+=v.z*dt+mv*.5;if(v.l<=0)pp[i*3+1]=-99}pg.attributes.position.needsUpdate=true}


// ===== Qahramon: 3D model va umumiy skelet =====
const HH=2.7,hero=new T.Group(),heroS=blob(),H3=new Hero3(HH);hero.add(H3.g);scene.add(hero,heroS);heroS.scale.set(1.7,1.1,1);heroS.position.y=.04;let yaw=0,yawT=0;
// Qalqon: o'rtasi shaffof, cheti firuza
const shieldM=new T.Mesh(S(1.5,40,28),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0}},vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n;varying vec3 v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float a=smoothstep(.45,1.,f);float s=smoothstep(.86,.97,f);gl_FragColor=vec4(mix(vec3(.16,.78,1.),vec3(.8,1.,1.),s),a*.55+s*.4);}'}));shieldM.scale.set(.86,1.02,.86);shieldM.position.y=1.38;shieldM.visible=false;shieldM.renderOrder=6;hero.add(shieldM);
const trail=[];for(let i=0;i<6;i++){const m=new T.Mesh(new T.PlaneGeometry(.17,1,1,1),new T.MeshBasicMaterial({color:[0xe8304a,0xff8a1f,0xffcb1f,0x21b573,0x1c78d6,0x8a3fe0][i],transparent:true,opacity:.8}));m.rotation.x=-Math.PI/2;m.position.y=.07;m.visible=false;scene.add(m);trail.push(m)}
function resize(){const w=innerWidth,h=innerHeight;ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
