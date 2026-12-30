// ===== O'yin mantig'i =====
{
const $=i=>document.getElementById(i),LX=2.25;
document.querySelectorAll('i[data-i]').forEach(e=>e.style.backgroundImage=`url("${iconURL(e.dataset.i)}")`);
// --- Saqlash ---
const KEY='chopqir1',def={coins:0,stars:{},own:[],out:null,sh:null,fur:null,reg:0,rc:{},best:0,age:null,snd:true,mv:.6,fv:.8,gift:'',day:0,intro:false,skill:1,crystal:false};
let sv={...def,v:0};try{sv={...def,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
if(!sv.rc||!Object.keys(sv.rc).length)sv.rc={0:Object.keys(sv.stars).length*110}; // eski sinov versiyasidan o'tkazish
if(!(sv.v>=3)){const S={};for(const k in sv.stars){const n=+k,q=Math.ceil(n/10)-1;S[q===2?n+10:q===3?n-10:n]=sv.stars[k]}sv.stars=S;const c=sv.rc[2];sv.rc[2]=sv.rc[3]||0;sv.rc[3]=c||0;if(sv.reg===2)sv.reg=3;sv.v=3} // Navoiy va Buxoro o'rni almashdi
if(sv.v<4){for(const k of sv.own){if(OLD.shoe[k])sv.own=[...sv.own,'S_'+OLD.shoe[k]];sv.coins+=OLD.back[k]||0}if(OLD.shoe[sv.shoe])sv.sh=OLD.shoe[sv.shoe];sv.own=sv.own.filter(k=>/^[SO]_/.test(k));for(const k of['shoe','suit','char'])delete sv[k];sv.v=4} // eski do'kondan yangi do'konga
let cT=0;const cPut=()=>{if(cT){clearTimeout(cT);cT=0;TG.put(KEY,JSON.stringify(sv))}};
const save=()=>{sv.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(sv))}catch(e){}if(TG.cloud){clearTimeout(cT);cT=setTimeout(cPut,1200)}};
// Telegram bulutidagi nusxa yangiroq bo'lsa (telefon almashgan yoki xotira tozalangan), o'shani olamiz
const cGet=async()=>{const v=await TG.get(KEY);if(!v)return;try{const c=JSON.parse(v);if(c.v>=4&&(c.t||0)>(sv.t||0)){sv={...def,...c};localStorage.setItem(KEY,JSON.stringify(sv))}}catch(e){}};
// Tanlangan qahramon. Sovg'a qahramon o'z hududining 10 vazifasi bajarilganda ochiladi
const hOf=id=>HEROES.find(h=>h.id===id)||HEROES.find(h=>h.id==='uchqun'),hReg=h=>GEO.findIndex(a=>a.id===h.rid),hOpen=h=>!!h.free||done(hReg(h),10),giftOf=q=>HEROES.find(h=>!h.free&&h.rid===GEO[q].id);
const heroNow=()=>hOf(sv.who||(sv.sex===1?'yulduz':'uchqun'));
// Kiyilgan narsalar: null = qahramonning o'ziniki
const owns=(k,id)=>sv.own.includes(k+'_'+id),perk=()=>sv.sh&&owns('S',sv.sh)?SHOP.S[sv.sh][1]:'';
const furOK=f=>f&&owns('C',f)?f:null;
const wear=(h,o,s,f)=>H3.set(h||heroNow().id,o||null,s||null,f===undefined?furOK(sv.fur):f);
const setWho=()=>{WHO.me=sv.name||heroNow().n;return wear(heroNow().id,sv.out,sv.sh)};
const cnt=m=>[1,2,4].reduce((n,b)=>n+(m&b?1:0),0),stars=()=>Object.values(sv.stars).reduce((n,m)=>n+cnt(m),0);
const rank=()=>RANKS.filter(r=>stars()>=r[0]).pop()[1];
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};

// --- Ovoz ---
let ac,mg,mus,eff,mQ=false;const vol=v=>v**1.6; // mus: musiqa, eff: tovushlar
function audio(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.connect(ac.destination);mus=ac.createGain();mus.connect(mg);eff=ac.createGain();eff.connect(mg)}catch(e){ac=null;return}}if(ac.state!=='running'&&!document.hidden)ac.resume().catch(()=>{});setVol()}
function setVol(){if(!ac)return;const t=ac.currentTime;mg.gain.setTargetAtTime(sv.snd?1:0,t,.02);mus.gain.setTargetAtTime(vol(sv.mv)*(mQ?.5:1),t,.08);eff.gain.setTargetAtTime(vol(sv.fv)*1.43,t,.02)}
function tone(f,d=.1,ty='square',v=.06,t=0,f2){if(!ac||!sv.snd)return;const o=ac.createOscillator(),g=ac.createGain(),s=Math.max(ac.currentTime,t||0);o.type=ty;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g);g.connect(eff);o.start(s);o.stop(s+d+.02)}
const seq=(a,st=.08,ty='triangle',v=.13)=>ac&&a.forEach((f,i)=>tone(f,.18,ty,v,ac.currentTime+i*st));
let cp=0,cpT=0;
const sfx={coin(){const n=performance.now();cp=n-cpT<500?Math.min(cp+1,12):0;cpT=n;tone(880*2**(cp/12),.09,'square',.035)},jump(){tone(300,.2,'triangle',.16,0,720)},slide(){tone(520,.25,'sawtooth',.05,0,130)},move(){tone(420,.06,'triangle',.07,0,560)},ok(){seq([523,659,784,1047])},no(){seq([330,262],.14)},hit(){TG.hap('medium');tone(170,.25,'sawtooth',.12,0,60)},bonus(){seq([659,880,1175],.06)},win(){TG.hap('win');seq([523,523,659,784,659,784,1047],.12)},tap(){tone(600,.05,'triangle',.08)}};
// Kuylar mus/ papkasida (o'zimizniki). Faqat kerak bo'lganda yuklanadi va choksiz takrorlanadi
window.MUS={};const mBuf={};let mNow='',mSrc=null;
const mLoad=k=>mBuf[k]||(mBuf[k]=new Promise((ok,no)=>{const s=document.createElement('script');s.src='mus/'+k+'.js';s.onload=()=>{s.remove();ok()};s.onerror=()=>{s.remove();no()};document.head.append(s)}).then(()=>{const b=atob(MUS[k][1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const len=MUS[k][0];delete MUS[k];return new Promise((ok,no)=>{const p=ac.decodeAudioData(u.buffer,ok,no);if(p&&p.catch)p.catch(no)}).then(b=>({b,len}))}).catch(()=>{setTimeout(()=>delete mBuf[k],8000);return null}));
const mStop=()=>{if(mSrc){const{s,v}=mSrc,t=ac.currentTime;v.gain.cancelScheduledValues(t);v.gain.setTargetAtTime(0,t,.15);s.stop(t+.9);mSrc=null}mNow=''};
function music(){if(!ac)return;const Q=!!g&&!$('q').hidden;if(Q!==mQ){mQ=Q;setVol()} // savol paytida musiqa pasayadi
 const k=!sv.snd||!sv.mv?'':!g?'menu':g.boss?'boss':g.q%2?'run2':'run1';if(k===mNow)return;mStop();mNow=k;if(!k)return;
 mLoad(k).then(r=>{if(!r){if(mNow===k)mNow='';return}if(mNow!==k||mSrc)return;const s=ac.createBufferSource(),v=ac.createGain(),t=ac.currentTime;s.buffer=r.b;s.loop=true;s.loopStart=.25;s.loopEnd=.25+r.len;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(1,t+.35);s.connect(v);v.connect(mus);s.start(t,.25);mSrc={s,v}})}
// Ovoz surgichlari: sozlamalar va pauzada
const volUI=()=>[['mv','Musiqa'],['fv','Tovushlar']].map(([k,n])=>`<label class="vol"><span>${n}</span><b>${sv.snd?Math.round(sv[k]*100):0}%</b><input type="range" min="0" max="100" step="5" data-v="${k}" value="${sv.snd?Math.round(sv[k]*100):0}" aria-label="${n} balandligi"></label>`).join('');
function volOn(){const A=[...document.querySelectorAll('#modal [data-v]')],put=e=>{e.style.setProperty('--p',e.value+'%');e.previousElementSibling.textContent=e.value+'%'};A.forEach(e=>{put(e);e.oninput=()=>{audio();if(!sv.snd){sv.snd=true;A.forEach(o=>{if(o!==e){o.value=Math.round(sv[o.dataset.v]*100);put(o)}});const b=$('sS');if(b)b.textContent='Ovoz: yoqilgan'}sv[e.dataset.v]=e.value/100;put(e);setVol()};e.onchange=()=>{save();if(e.dataset.v==='fv')sfx.coin()}})}

// --- Ekranlar ---
let mode='menu',scr='home',g=null;
function show(s){const old=scr;scr=s;if(old!==s&&(old==='shop'||old==='heroes'))setWho();document.body.dataset.scr=s;yawT=0;for(const i of['home','map','shop','hud','heroes'])$(i).hidden=i!==s;if(s!=='hud')stat();if(s==='map')drawMap();if(s==='shop')drawShop();if(s==='heroes')drawHeroes();if(s==='home')whoCb=null}
const fmt=n=>n<1e5?''+n:n<1e6?Math.floor(n/1e3)+'k':(n/1e6).toFixed(1)+'M';
const zil=()=>scr==='home'&&(sv.who==null||sv.who==='zilola')&&!sv.out&&!sv.sh; // rasmda Zilola o'z kiyimida chizilgan
const num=(s,n,t)=>document.querySelectorAll(s).forEach(e=>{e.textContent=fmt(n);e.setAttribute('aria-label',n+' '+t)});
function stat(){num('.coins',sv.coins,'tanga');num('.stars',stars(),'yulduz');const h=sv.who==null?hOf('zilola'):heroNow();document.querySelector('.hi').textContent=sv.name||h.n;document.querySelector('.rank').textContent=rank();$('bSet2').setAttribute('aria-label',(sv.name||h.n)+', '+rank()+'. Qahramonlar');document.querySelector('.ava img').src='heroes/'+h.id+'_front.webp';$('bGift').classList.toggle('has',sv.gift!==today())}
function modal(h,binds={}){$('modal').innerHTML='<div class="card">'+h+'</div>';$('modal').hidden=false;for(const k in binds){const b=$(k);if(b)b.onclick=()=>{sfx.tap();binds[k](b)}}}
const close=()=>$('modal').hidden=true;
document.addEventListener('click',e=>{audio();const b=e.target.closest('[data-go]');if(b){sfx.tap();show(b.dataset.go)}});
$('bPlay').onclick=()=>{audio();sfx.tap();if(!sv.name)return askName(()=>$('bPlay').click());if(sv.who==null)return askWho(()=>$('bPlay').click());if(!sv.age&&sv.age!==0)return askAge(()=>$('bPlay').click());if(!sv.intro)return talk('intro',()=>{sv.intro=true;save();start(0,1)});show('map')};
$('bEnd').onclick=()=>{audio();sfx.tap();if(!sv.name)return askName(()=>$('bEnd').click());if(sv.who==null)return askWho(()=>$('bEnd').click());if(sv.age==null)return askAge(()=>$('bEnd').click());modal(`<h2>Cheksiz yugurish</h2><p style="font-size:18px">${REG[sv.reg].n}. Tezlik oshib boradi. Qayergacha yetasan?</p><p style="font-size:24px">Rekord: ${sv.best} m</p><button class="big" id="go">Chop!</button><button class="tile" id="x">Orqaga</button>`,{go(){close();start(sv.reg,0)},x:close})};
$('bShop').onclick=()=>{sfx.tap();show('shop')};
$('bGift').onclick=()=>{sfx.tap();if(sv.gift===today())return modal("<div class='hero-ic'>"+icon('gift')+"</div><h2>Bugungi sovg'a olindi</h2><p>Ertaga yangisi tayyor bo'ladi.</p><button class='big' id='x'>Yaxshi</button>",{x:close});
 const n=[60,80,100,120,150,200][Math.min(sv.day,5)];sv.day++;sv.gift=today();sv.coins+=n;save();stat();audio();sfx.bonus();modal(`<div class="hero-ic">${icon('gift')}</div><h2>Kunlik sovg'a</h2><p class="sum">${icon('coin')}+${n}</p><button class="big" id="x">Rahmat!</button>`,{x:close});};
// Bolaning ismi: faqat shu qurilmada saqlanadi
const cleanName=t=>t.replace(/[^\p{L}\p{M}'’‘ʻʼ\- ]/gu,'').replace(/[’‘ʻʼ]/g,"'").replace(/\s+/g,' ').trim().slice(0,14);
function askName(cb){modal(`<h2>Isming nima?</h2><p>Qahramon sening isming bilan yuguradi.</p><input id="nm" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="Isming" placeholder="Ismingni yoz"><button class="big" id="ok">Tayyor</button><p class="sm">Ism faqat shu qurilmada saqlanadi.</p>`,{ok(){const t=cleanName($('nm').value);if(!t){$('nm').classList.add('er');$('nm').focus();return}sv.name=t[0].toUpperCase()+t.slice(1);save();$('nm').blur();close();setWho();stat();cb&&cb()}});
 const e=$('nm');e.value=sv.name||'';e.oninput=()=>e.classList.remove('er');e.onkeydown=k=>{k.stopPropagation();if(k.key==='Enter')$('ok').click()};setTimeout(()=>e.focus(),80)}
// Tanishuv: Jasur yoki Zilola, keyin qahramon o'zini tanishtiradi
let whoCb=null;const hImg=h=>`<img src="heroes/${h.id}_front.webp" alt="" width="512" height="512">`;
function pickHero(h,cb){sv.who=h.id;save();close();setWho().then(()=>{WHO.me=h.n;talk(hello(h,sv.name),()=>{WHO.me=sv.name||h.n;cb&&cb()})})}
function askWho(cb){const L=HEROES.slice(0,2);modal(`<h2>${sv.name?sv.name+', kim':'Kim'} bilan yugurasan?</h2>`+'<div class="who">'+L.map(h=>`<button id="w_${h.id}"><q>Salom! Men ${h.n}man!</q><span>${hImg(h)}</span><b>${h.n}</b></button>`).join('')+'</div><button class="tile" id="wA">Barcha qahramonlar</button>',{...Object.fromEntries(L.map(h=>['w_'+h.id,()=>pickHero(h,cb)])),wA(){close();whoCb=cb;hSel=null;show('heroes')}})}
let hSel=null;
function drawHeroes(){const now=heroNow(),h=hSel=hSel||now,o=hOpen(h),q=hReg(h);$('hn').textContent=HEROES.filter(hOpen).length+'/'+HEROES.length;
 $('hinf').innerHTML=`<h3>${h.n}</h3>${h.title}${q<0?'':', '+REG[q].n}`;
 $('hact').innerHTML=o?`<button class="big" id="hs">${sv.who===h.id?'Shu qahramon tanlangan':h.n+'ni tanlash'}</button>`:`<div class="lk2">${icon('lock')}<span>${REG[q].n}: ${nDone(q)}/10 vazifa. Hammasini bajarsang, ${h.n} sovg'a bo'ladi</span></div><button class="big" id="hm">Xaritada ko'rish</button>`;
 const y=$('hg').scrollTop;$('hg').innerHTML=HEROES.map(a=>`<button data-h="${a.id}" class="${a===h?'on':''} ${hOpen(a)?'':'shut'}" style="--c:${a.c}" aria-label="${a.n}, ${a.kind}${hOpen(a)?'':", yopiq, "+REG[hReg(a)].n+" sovg'asi"}"><span>${hImg(a)}</span><b>${a.n}</b>${hOpen(a)?'':icon('lock','lk')}${sv.who===a.id?icon('ok','ck1'):''}</button>`).join('');$('hg').scrollTop=y;
 $('hg').querySelectorAll('button').forEach(b=>b.onclick=()=>{sfx.tap();heroCard(hOf(b.dataset.h))});
 if($('hs'))$('hs').onclick=()=>{sfx.tap();const cb=whoCb;whoCb=null;if(sv.who===h.id&&!cb)return show('home');show('home');pickHero(h,cb)};
 if($('hm'))$('hm').onclick=()=>{sfx.tap();if(sv.who==null)return askWho(whoCb);selectRegion(h.rid)}}
function stage(e,h,o,s,f){const p=wear(h,o,s,f);$(e).classList.add('ld');return p.then(()=>$(e).classList.remove('ld'))}
function heroCard(h){hSel=h;yawT=0;if($('heroes').hidden){const cb=whoCb;show('heroes');whoCb=cb}else drawHeroes();stage('stage2',h.id,h.id===heroNow().id?sv.out:null,h.id===heroNow().id?sv.sh:null)}
$('bSet2').onclick=()=>$('bHero').click();
$('bHero').onclick=()=>{sfx.tap();hSel=null;show('heroes')};
// Hudud tugadi: sovg'a qahramon
function heroGift(q,cb){const h=giftOf(q);if(!h)return cb();sfx.win();modal(`<h2>Sovg'a: yangi qahramon!</h2><div class="hv gf" style="--c:${h.c}">${hImg(h)}</div><h2>${h.n}</h2><p style="font-size:18px">${REG[q].n}dagi 10 vazifani bajarding. Endi ${h.n} ham sen bilan yuguradi!</p><button class="big" id="hs">${h.n} bilan yuguraman</button><button class="tile" id="x">Keyinroq</button>`,{hs(){sv.who=h.id;save();close();setWho().then(cb)},x(){close();cb()}})}
function askAge(cb){modal('<h2>Yoshing nechada?</h2><p>Savollar va tezlik shunga moslashadi.</p><div class="row">'+AGES.map((a,i)=>`<button class="tile ${sv.age===i?'on':''}" id="a${i}"><b>${a.t}</b>yosh</button>`).join('')+'</div>',Object.fromEntries(AGES.map((a,i)=>['a'+i,()=>{sv.age=i;sv.skill=1;save();close();cb&&cb()}])))}
$('bSet').onclick=()=>{sfx.tap();settings()};
function settings(){modal(`<h2>Sozlamalar</h2>${volUI()}<button class="tile" id="sS">Ovoz: ${sv.snd?'yoqilgan':"o'chirilgan"}</button><button class="tile" id="sN">Ism: ${sv.name||'yozilmagan'}</button><button class="tile" id="sW">Qahramon: ${sv.who?heroNow().n:'tanlanmagan'}</button><button class="tile" id="sA">Yosh: ${sv.age==null?'tanlanmagan':AGES[sv.age].t}</button><button class="tile" id="sI">Hikoyani qayta ko'rish</button><button class="tile" id="sR">Hammasini boshidan boshlash</button><button class="big" id="x">Yopish</button><p class="by">Asoschi: <b>F&amp;F Marmalad</b></p>`,
 {sS(){sv.snd=!sv.snd;save();audio();settings()},sN(){askName(settings)},sW(){close();hSel=null;show('heroes')},sA(){askAge(settings)},sI(){close();talk('intro',()=>{})},sR(b){if(b.dataset.y){sv={...def,own:[],stars:{},rc:{},v:4};save();setWho();close();show('home')}else{b.dataset.y=1;b.textContent="Tangalar ham o'chadi. Aniqmi? Yana bos"}},x:close});volOn()}

// --- Suhbat ---
let bossR=0,talkK='idle',talkB=null;
function talk(k,cb){let i=0;const L=typeof k==='string'?STORY[k]:k,D=$('dlg'),old=mode;mode='talk';let bm=null;const h0=[...document.querySelectorAll('#home,#hud,#map')].filter(e=>!e.hidden);h0.forEach(e=>e.hidden=true);
 const end=()=>{D.hidden=true;if(bm){give(bm);bm=null}hero.visible=heroS.visible=true;talkK='idle';D.onclick=null;mode=old;h0.forEach(e=>e.hidden=false);cb()};
 const step=()=>{const[w,t]=L[i],me=w==='me',bs=REG[bossR].boss;hero.visible=heroS.visible=me;talkK=me?(i%2?'wave':'idle'):'';if(bm){give(bm);bm=null}if(w==='boss'||w==='changit'){bm=bossMesh(w==='boss'?bossR:13);bm.scale.setScalar(.9);bm.position.set(0,0,0);talkB=bm}
  D.innerHTML=`<div class="in">${w==='poshna'?'<div class="pic"><img src="heroes/poshna.webp" alt=""></div>':''}<div class="box"><h3>${w==='boss'?bs[0]:WHO[w]}</h3><p>${t}</p><div class="f"><button id="skip">O'tkazib yuborish</button><button class="n">Davom</button></div></div></div>`;
  U.front.value=k==='intro'?(i>=5?4:200):cb.win?(i?200:30):U.front.value;$('skip').onclick=e=>{e.stopPropagation();end()};
  if(w==='changit'||w==='boss')tone(110,.5,'sawtooth',.08,0,60);else tone(me?520:680,.08,'triangle',.08)};
 D.hidden=false;step();D.onclick=()=>{audio();if(++i>=L.length)end();else step()}}

// --- Xarita: O'zbekiston ---
const done=(q,n)=>!!(sv.stars[q*10+n]&1),nDone=q=>[1,2,3,4,5,6,7,8,9,10].filter(n=>done(q,n)).length,quota=(q,n)=>n===10?60:50+n*4+q*2;
let sel=0,vb=null,whole=true,head='',vr=0;
function vTo(q,ms=500){const[x,y]=GEO[q].anchor,el=$('uz'),wide=el.clientWidth>=700,k=el.clientHeight/el.clientWidth,w=whole?(wide?Math.max(1320,880/k):Math.max(1040,690/k)):430,h=w*k,t=whole?[540-w/2-(wide?0:40),(wide?350:330)-h/2,w,h]:[x-w/2,y-h/2,w,h];cancelAnimationFrame(vr);const a=vb||t,t0=performance.now();const f=()=>{const k=Math.min(1,(performance.now()-t0)/ms),e=k*k*(3-2*k);vb=t.map((v,i)=>a[i]+(v-a[i])*e);$('uzs').setAttribute('viewBox',vb.map(v=>v.toFixed(1)).join(' '));if(k<1)vr=requestAnimationFrame(f)};f()}
function drawMap(keep){if(!keep)sel=sv.reg;head='heroes/'+heroNow().id+'_front.webp';
 const wide=$('uz').clientWidth>=700,OP=q=>q<=sv.reg,P=GEO.map((a,i)=>i),AT=i=>GEO[i].anchor;$('uz').classList.toggle('wide',wide);
 $('uzs').innerHTML=`<g transform="translate(5 9)" fill="#0b5a7d">${GEO.map(a=>`<path d="${a.d}" fill-rule="evenodd"/>`).join('')}</g>`
  +P.map(i=>`<path class="r" role="button" tabindex="0" aria-label="${i+1}. ${GEO[i].full}${OP(i)?'':', hali yopiq'}" data-r="${i}" d="${GEO[i].d}" fill="${GEO[i].color}" fill-rule="evenodd" ${OP(i)?'':'opacity=".62"'}/>`).join('')
  +`<path d="${GEO[sel].d}" fill="none" stroke="#ffe14d" stroke-width="7" stroke-linejoin="round" pointer-events="none"/><path d="M${P.map(i=>AT(i).join(' ')).join('L')}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round" pointer-events="none"/>`
  +(wide?P.map(i=>{const[x,y]=GEO[i].art,[a,b]=AT(i),far=Math.hypot(a-x-60,b-y-45)>90;return(far?`<path d="M${a} ${b}L${x+60} ${y+45}" stroke="#fff6c9" stroke-width="2.500" pointer-events="none"/>`:'')}).join(''):`<path d="M772 334L728 262" stroke="#fff6c9" stroke-width="3" pointer-events="none"/>`)
  +P.map(i=>{const c=!wide&&i===13?[720,250]:AT(i),z=whole&&!wide?(i===13?25:21):14;return`<g class="pin" data-r="${i}"><circle cx="${c[0]}" cy="${c[1]}" r="${z}" fill="${OP(i)?'#ffcb3d':'#8fb3c9'}" stroke="#08204b" stroke-width="3"/><text x="${c[0]}" y="${c[1]+z*.36}" style="font-size:${z*1.15}px" fill="#08204b">${i+1}</text></g>`}).join('')
  +(wide?P.map(i=>{const[x,y]=GEO[i].art;return`<g class="pin" data-r="${i}" transform="translate(${x} ${y})"><rect width="120" height="68" x="-2" y="-2" rx="13" fill="${i===sel?'#ffe14d':'#fff'}"/><svg x="1" y="1" width="114" height="62" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><image href="thumbs/${GEO[i].img}" width="320" height="180"/></svg><rect x="-4" y="56" width="124" height="27" rx="13" fill="#08204b" stroke="#fff" stroke-width="1.500"/><text x="58" y="75" style="font-size:${i?16:13}px" fill="#fff">${i+1}. ${REG[i].n.replace('Toshkent viloyati','Tosh. viloyati').replace('Toshkent shahri','Toshkent sh.')}</text></g>`}).join(''):'')
  +`<g id="me" pointer-events="none" transform="translate(${AT(sv.reg).join(' ')})"><path d="M0 -14l-9 -14h18z" fill="#fff"/><circle cy="-50" r="29" fill="#fff"/><circle cy="-50" r="26" fill="${heroNow().c}"/><svg x="-26" y="-76" width="52" height="52" viewBox="140 0 232 232"><image href="${head}" width="512" height="512"/></svg></g>`;
 const go=q=>{sfx.tap();selectRegion(GEO[q].id)};$('uzs').querySelectorAll('[data-r]').forEach(p=>{p.onclick=()=>go(+p.dataset.r);p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(+p.dataset.r)}}});
 $('pick').innerHTML=P.map(i=>`<button data-r="${i}" class="${i===sel?'on':''} ${OP(i)?'':'shut'}" aria-pressed="${i===sel}" aria-label="${GEO[i].full}${OP(i)?'':', yopiq'}"><img src="thumbs/${GEO[i].img}" alt="" width="104" height="58"><span>${i+1}. ${REG[i].n}</span>${OP(i)?'':icon('lock','lk')}</button>`).join('');$('pick').querySelectorAll('button').forEach(b=>b.onclick=()=>go(+b.dataset.r));
 const on=$('pick').children[sel];$('pick').scrollLeft=on.offsetLeft-$('pick').clientWidth/2+60;preload(sel);if(sel<13)preload(sel+1);
 $('zoom').textContent=whole?'Yaqinlashtir':'Butun xarita';vTo(sel);regCard()}
// Tashqaridan ham chaqirsa bo'ladi: onSelectRegion('UZ-SA')
function selectRegion(id){const q=GEO.findIndex(a=>a.id===id);if(q<0)return false;sel=q;if($('map').hidden){show('map');sel=q}drawMap(1);return true}
window.onSelectRegion=selectRegion;
$('zoom').onclick=()=>{whole=!whole;sfx.tap();drawMap(1)};
function regCard(){const q=sel,R0=REG[q],open=q<=sv.reg,c=sv.rc[q]||0,nd=need(q),dn=nDone(q),ready=q===sv.reg&&q<13&&dn===10&&c>=nd;let nx=1;while(nx<=10&&done(q,nx))nx++;
 $('reg').innerHTML=`<div class="pc"><img src="${SRC(q)}" alt="${GEO[q].place}" width="1672" height="941"><b>${q+1}</b></div><div class="rh"><button class="ic" id="rP" ${q?'':'disabled'} aria-label="Oldingi hudud">${icon('back','a1')}</button><div><h3>${GEO[q].full}</h3><p>${GEO[q].place}</p></div><button class="ic" id="rN" ${q<13?'':'disabled'} aria-label="Keyingi hudud">${icon('back','a2')}</button></div><div class="ab"><h4>${GEO[q].level}</h4><p>${GEO[q].task}</p><p class="s">${dn===10?'Esdalik: '+R0.g:open?dn+'/10 bosqich':'Hali yopiq: avval oldingi hududni tugat'}</p></div><div class="ec"><img src="enc/${GEO[q].id}.webp" alt=""><span><b>${LV(q).name}</b>Yo'lda: ${LV(q).animal}. To'siq: ${LV(q).obstacle.toLowerCase()}</span></div>`+(giftOf(q)?`<button class="gh ${dn===10?'':'shut'}" id="gh">${hImg(giftOf(q))}<span><b>${dn===10?giftOf(q).n+' sen bilan!':"Sovg'a: "+giftOf(q).n}</b>${dn===10?'Qahramonni tanlash':'10 vazifani bajar, u senga qo\'shiladi'}</span></button>`:'')
 +(open&&!ready?`<button class="big" id="pl">${icon('play','a3')}O'ynash</button>`:'')
 +(q<13?`<div class="meter"><p><span>${REG[q+1].n}ga yo'l puli</span><span>${Math.min(c,nd)}/${nd} tanga</span></p><div><i style="width:${Math.min(100,c/nd*100)}%"></i></div></div>`:'<div class="meter"><p>Sayohatning oxirgi manzili. Changit shu yerda!</p></div>')
 +(ready?`<button class="big" id="go2">${REG[q+1].n} sari!</button><p style="height:14px"></p>`:q===sv.reg&&dn===10&&q<13?`<p style="margin-bottom:12px">Hamma vazifa bajarildi! Yana ${nd-c} tanga kerak: istalgan bosqichni qayta yugur.</p>`:'')
 +`<div class="gr">`+[...Array(10)].map((_,i)=>{const n=i+1,m=sv.stars[q*10+n]||0,o=open&&n<=nx;return`<button class="lv ${o?'':'off'} ${o&&n===nx?'now':''} ${n===10?'boss':''}" data-n="${n}" ${o?'':'disabled'} aria-label="${n}-bosqich">${n===10?'Boss':n}${m?`<span>${[1,2,4].map(b=>icon('star',m&b?'':'dim')).join('')}</span>`:''}</button>`}).join('')+'</div>';
 for(const a of['a1','a2']){const e=document.querySelector('.'+a);e.style.width=e.style.height='26px';if(a==='a2')e.style.transform='scaleX(-1)'}
 $('rP').onclick=()=>{sfx.tap();sel--;drawMap(1)};if($('gh'))$('gh').onclick=()=>{sfx.tap();heroCard(giftOf(q))};if($('pl')){$('pl').onclick=()=>{sfx.tap();brief(q,Math.min(nx,10))};const e=document.querySelector('.a3');e.style.width=e.style.height='26px'}
 $('rN').onclick=()=>{sfx.tap();sel++;drawMap(1)};if(ready)$('go2').onclick=()=>travel();
 $('reg').querySelectorAll('.lv').forEach(b=>b.onclick=()=>{sfx.tap();brief(q,+b.dataset.n)})}
function travel(){const a=GEO[sv.reg].anchor,b=GEO[sv.reg+1].anchor;sv.reg++;save();sel=sv.reg;whole=false;setTheme(sv.reg);sfx.win();$('reg').innerHTML='<div class="rh"><span></span><h3>Yo\'lga chiqdik!</h3></div>';vTo(sel,2200);const t0=performance.now(),me=$('me');$('uzs').append(me);
 const f=()=>{const k=Math.min(1,(performance.now()-t0)/2200),e=k*k*(3-2*k);me.setAttribute('transform',`translate(${a[0]+(b[0]-a[0])*e} ${a[1]+(b[1]-a[1])*e-Math.abs(Math.sin(k*18))*8})`);if(k<1)return requestAnimationFrame(f);drawMap();const q=sv.reg;modal(`<h2>${REG[q].n}</h2><div class="pz"><img src="scenes/${GEO[q].img}" alt=""></div><p style="font-size:18px">${REG[q].hi}</p><button class="big" id="go">Chop!</button>`,{go(){brief(q,1)}});};f()}
function brief(q,n){const m=sv.stars[q*10+n]||0,c=(b,t)=>`<div>${icon('star',m&b?'':'dim')}<span>${t}</span></div>`;modal(`<h2>${n===10?REG[q].boss[0]:n+'-bosqich'}</h2><p>${REG[q].n}</p><div class="ck">${c(1,n===10?'Bossni yeng':'Marraga yetib bor')}${c(2,mission(q,n).t)}${c(4,quota(q,n)+" ta tanga yig'")}</div><button class="big" id="go">Chop!</button><button class="tile" id="x">Orqaga</button>`,{go(){close();if(n===10){bossR=q;setTheme(q);talk(bossTalk(q),()=>start(q,10))}else start(q,n)},x:close})}

// --- Do'kon: jonli 3D ko'rinish va haqiqiy mahsulotlar ---
let tab='S',tr={};const KEYS={S:'sh',O:'out',C:'fur'};
for(const t of'SOC')$('t'+t).onclick=()=>{if(tab===t)return;tab=t;yawT=0;sfx.tap();drawShop(1);$('items').scrollTop=0;fit()};
const item=(t,id)=>{if(t==='C'){const f=FUR.find(a=>a[0]===id);return{id,n:f[1],p:f[2],d:f[3],img:`ui/${f[4]}.webp`,sw:f[5]}}const h=hOf(id),a=SHOP[t][id];return{id,n:t==='S'?h.shoes:h.outfit,p:a[0],k:a[1],star:a[2],d:t==='S'?PERK[a[1]]:h.n+' uslubi',c:h.c,img:`heroes/${id}_${t==='S'?'shoes':'outfit'}.webp`}};
// Rang bo'limida sahnada doim qor qoploni turadi: rang faqat ularning mo'ynasiga tegishli
const shopHero=()=>{const m=heroNow();return tab==='C'&&!m.cat?hOf('uchqun'):m},fit=()=>{const m=shopHero(),me=m===heroNow();return stage('stage',m.id,me?tr.O:null,me?tr.S:null,m.cat?tr.C||null:null)};
const has=(t,id)=>!id||owns(t,id),can=a=>a.star?stars()>=a.star:sv.coins>=a.p;
function drawShop(keep){if(!keep){tr={O:sv.out,S:sv.sh,C:furOK(sv.fur)};fit()}const me=heroNow(),key=KEYS[tab];for(const t of'SOC'){$('t'+t).className=tab===t?'on':'';$('t'+t).setAttribute('aria-pressed',tab===t)}
 const y=$('items').scrollTop,own={id:'',n:tab==='S'?me.cat?"O'ziniki":me.shoes:me.outfit,c:me.c,img:me.cat&&tab==='O'?(me.id==='uchqun'?'ui/u0.webp':'heroes/yulduz_front.webp'):`heroes/${me.cat?me.id==='uchqun'?'jasur':'zilola':me.id}_${tab==='S'?'shoes':'outfit'}.webp`};
 const L=tab==='C'?FUR.map(f=>item('C',f[0])):[own,...Object.keys(SHOP[tab]).filter(id=>id!==me.id).map(id=>item(tab,id)).sort((a,b)=>(a.star?1e4:a.p)-(b.star?1e4:b.p))];
 $('items').className=tab==='S'?'sh':'';
 $('items').innerHTML=L.map(a=>{const s=(tr[tab]||'')===a.id,w=(sv[key]||'')===a.id,o=has(tab,a.id),f=w?'Tanlangan':o?'Seniki':a.star?icon('star')+a.star:icon('coin')+a.p;return`<button class="pc2 ${s?'sel':''}" data-id="${a.id}" style="--c:${a.c||a.sw}" aria-pressed="${s}" aria-label="${a.n}, ${w?'tanlangan':o?'seniki':a.star?a.star+' yulduz':a.p+' tanga'}"><span><img src="${a.img}" alt=""></span>${a.sw?`<span class="sw" style="background:${a.sw}"></span>`:''}<b>${a.n}</b><small class="${o?'own':''}">${f}</small>${w?icon('ok','ck1'):''}</button>`}).join('');$('items').scrollTop=y;
 $('items').querySelectorAll('button').forEach(b=>b.onclick=()=>{sfx.tap();tr[tab]=b.dataset.id||null;drawShop(1);fit()});buyBar()}
function buyBar(){const me=heroNow(),sh=shopHero(),key=KEYS[tab],id=tr[tab],a=id?item(tab,id):tab==='C'?item('C',''):null,own=has(tab,id),on=(sv[key]||null)===(id||null),ok=a&&can(a);
 $('wearer').textContent=sh.n;$('cap').innerHTML=`<b>${a?a.n:tab==='S'?me.shoes:me.outfit}</b>${a?a.d:me.n+"ning o'z "+(tab==='S'?'oyoq kiyimi':'kiyimi')}`;
 const hint=tab==='C'?me.cat?"Rang faqat mo'ynani o'zgartiradi.":`Uchqun va Yulduz uchun. Hozir ${me.n} tanlangan.`:`${me.n} uchun ${tab==='S'?'oyoq kiyim':'kiyim'} tanla.`;
 $('buy').innerHTML=`<small>${hint}</small><button class="big ${on?'done':own||ok?'':'no'}" id="bb">${on?icon('ok')+'Tanlangan':own?'Tanlash':!ok?(a.star?`${a.star-stars()} yulduz yetishmaydi`:`${a.p-sv.coins} tanga yetishmaydi`):'Sotib olish '+(a.star?icon('star')+a.star:icon('coin')+a.p)}</button>`;
 $('bb').onclick=()=>{if(on)return sfx.tap();if(own){sfx.bonus();return put(tab,id)}if(!ok)return sfx.no();sfx.tap();askBuy(tab,id)}}
function put(t,id){sv[KEYS[t]]=id||null;save();drawShop(1);fit()}
// Tasdiqlash: narx, qoldiq; bosilganda egalik va balans qayta tekshiriladi, ikki marta bosish bitta xarid
function askBuy(t,id){const a=item(t,id);let used=false;modal(`<h2>${a.n}</h2><img class="buyi" src="${a.img}" alt=""><div class="buyc"><p>Narxi<b>${icon(a.star?'star':'coin')}${a.star||a.p}</b></p>${a.star?'<p>Yulduzlaring sarflanmaydi</p>':`<p>Senda qoladi<b>${icon('coin')}${sv.coins-a.p}</b></p>`}</div><button class="big" id="yes">Sotib olish</button><button class="tile" id="x">Bekor qilish</button>`,
 {yes(){if(used)return;used=true;close();if(owns(t,id))return put(t,id);if(!can(a)){sfx.no();return drawShop(1)}const old={coins:sv.coins,own:sv.own,v:sv[KEYS[t]]};sv.coins-=a.star?0:a.p;sv.own=[...sv.own,t+'_'+id];sfx.win();cheer=1.6;stat();put(t,id);
  try{localStorage.setItem(KEY,JSON.stringify(sv))}catch(e){sv.coins=old.coins;sv.own=old.own;sv[KEYS[t]]=old.v;stat();drawShop(1);fit()}},x:close})}
// Aylantirish: faqat asl chizmasi bor ko'rinishlar orasida (old, yon, orqa)
let cheer=0,dr=null;const turn=k=>{const s=H3.hm&&H3.hm.s?Math.PI/2:Math.PI;yawT=s*(Math.round(yawT/s)+k)};
for(const b of['turn','turn2'])$(b).onclick=()=>{sfx.move();turn(1)};
for(const e of[$('stage'),$('stage2')]){e.addEventListener('pointerdown',v=>{dr=v.clientX;try{e.setPointerCapture(v.pointerId)}catch(_){}});e.addEventListener('pointermove',v=>{if(dr!=null&&Math.abs(v.clientX-dr)>34){turn(Math.sign(v.clientX-dr));dr=null}});for(const k of['pointerup','pointercancel'])e.addEventListener(k,()=>dr=null)}

// --- Bosqich yaratish ---
function maker(lv,v0){const L=[],o={L,d:v0*2.2,v:v0,lv};let last=-1,bi=R(0,5);
 const add=o.add=(k,lane,d,e={})=>L.push({k,lane,d,y:0,...e}),v=()=>o.v,s3=()=>shuf([-1,0,1]);
 const line=o.line=(lane,d,c=6,y=.8,st=1.7)=>{for(let i=0;i<c;i++)add(lv>0&&i===c-1&&R(0,9)<4?'blue':'coin',lane,d+i*st,{y})};
 const arc=o.arc=(lane,d)=>{for(let i=-2;i<=2;i++)add('coin',lane,d+i*v()*.13,{y:2.2-i*i*.3})};
 const row=(k,d)=>{for(const l of[-1,0,1])add(k,l,d)};
 // [qaysi bosqichdan boshlab, qo'yish funksiyasi -> qo'shimcha uzunlik]
 const P=[[0,d=>{const s=s3();add('cart',s[0],d);line(s[1],d-3)}],[1,d=>{const s=s3();add('cart',s[0],d);add('cart',s[1],d);line(s[2],d-4,7)}],
  [0,d=>{row('low',d);arc(R(-1,1),d)}],[0,d=>{row('high',d);line(R(-1,1),d-3,5,.5)}],
  [2,d=>{const l=R(-1,1);add('roll',l,d+v()*.4,{mv:v()*.35});line(l===1?-1:l+1,d-2,6)}],[2,d=>{add('water',0,d,{full:1});arc(R(-1,1),d)}],
  [4,d=>{const s=s3();add('low',s[0],d);add('high',s[1],d);add('cart',s[2],d);arc(s[0],d)}],
  [3,d=>{const s=s3();add('long',s[0],d);line(s[1],d-2,9);return 15}],[5,d=>{add('side',0,d,{sw:R(0,6)});line(R(-1,1),d-3,5)}],
  [7,d=>{const s=s3();add('car',s[0],d+v()*.4,{mv:v()*.4});add('low',s[1],d);line(s[2],d-3)}],
  [9,d=>{const g=v()*1.05;row('low',d);row('high',d+g);line(R(-1,1),d+g-2,4,.5);return g}],
  [12,d=>{const s=s3();add('long',s[0],d);add('long',s[1],d+4);line(s[2],d-2,10);return 19}],
  [16,d=>{const s=s3();add('roll',s[0],d+v()*.3,{mv:v()*.35});add('roll',s[1],d+v()*.6,{mv:v()*.35});line(s[2],d-2,7)}],
  [22,d=>{const s=s3(),g=v()*1;add('cart',s[0],d);add('cart',s[1],d);add('cart',s[1],d+g);add('cart',s[2],d+g);line(s[2],d-3,3);line(s[0],d+g-2,4);return g}],
  [30,d=>{const g=v()*1;add('water',0,d,{full:1});arc(0,d);const s=s3();add('high',s[0],d+g);add('cart',s[1],d+g);add('cart',s[2],d+g);return g}]];
 o.pat=()=>{const p=P.map((a,i)=>i).filter(i=>P[i][0]<=lv);let i;do i=pick(p);while(i===last);last=i;const e=P[i][1](o.d)||0;o.d+=e+v()*Math.max(1.22,1.62-lv*.0045);add('letter',R(-1,1),o.d-v()*.55,{y:1})};
 o.gate=()=>{const D=v()*5;line(R(-1,1),o.d,5);add('gate',0,o.d+D);o.d+=D+v()*1.3};
 o.bonus=b=>{const K=['magnet','x2','shield','rainbow','rocket','turbo'];add('bonus',R(-1,1),o.d,{b:b||K[bi++%6],y:1});o.d+=v()*1.1};
 // Hayvon va to'siq: faqat bitta yo'lak band, atrofida boshqa to'siq yo'q
 o.enc=q=>{const l=LV(q),d=o.d+v()*1.1;add('enc',l.lane,d,{q});line(l.lane===1?-1:l.lane+1,d-4,6);o.d=d+v()*1.35};
 o.sort=from=>{const t=L.splice(from).sort((a,b)=>a.d-b.d);L.push(...t)};return o}
function build(q,n,v){const lv=q*10+n-1,m=maker(lv,v),{add,line,arc}=m;
 if(n===10){for(let k=0;k<30;k++){for(let j=0;j<4+(q>5);j++){const s=shuf([-1,0,1]),d=m.d+v*.5;if(q>2&&j===2)for(const l of[-1,0,1])add(k%2?'high':'low',l,d);else for(let i=0;i<(j%2?2:1);i++)add('roll',s[i],d,{mv:v*.4,boss:1});line(s[2],m.d-3,5);m.d+=v*1.75}add('gate',0,m.d+v*3.6);m.d+=v*5.2}m.sort(0);return{m,len:1e9}}
 if(lv===0){let d=m.d;line(0,d-v*.6,4);add('cart',0,d+v*.9,{tut:'side'});line(1,d+v*.8,5);d+=v*3.3;for(const l of[-1,0,1])add('low',l,d,{tut:'up'});arc(0,d);d+=v*3;for(const l of[-1,0,1])add('high',l,d,{tut:'down'});line(0,d-2,4,.5);m.d=d+v*2}
 const len=v*(48+n*1.2);let ne=lv<1?len*.5:60;const ES=Math.max(85,len/5),gaps=(lv<3?[.42,.8]:[.27,.54,.83]).map(f=>f*len),bon=(lv<2?[.58]:[.13,.42,.7]).map(f=>f*len);let gi=0,b=0;
 while(m.d<len-v*2.6){if(gi<gaps.length&&m.d>=gaps[gi]){gi++;m.gate()}else if(b<bon.length&&m.d>=bon[b]){b++;m.bonus(lv<2&&'magnet')}else if(m.d>=ne){ne=m.d+ES;m.enc(q)}else m.pat()}
 const F=Math.max(len,m.d+v);add('fin',0,F);m.sort(0);return{m,len:F}}
function more(){const J=g,m=J.m,from=J.i;m.v=J.v;while(m.d<J.d+260){if(m.d>=J.nE){J.nE+=J.eA=J.eA===85?115:85;m.enc(J.pr)}else if(m.d>=J.nG){J.nG+=J.v*24;m.gate()}else if(m.d>=J.nB){J.nB+=J.v*17;m.bonus()}else m.pat()}m.sort(from)}

// --- Yugurish ---
function start(q,n){clean();audio();const A=AGES[sv.age??1],end=!n,v=A.v*(end?1:1+q*.02+n*.012);setTheme(q);let b=end?{m:maker(18,v),len:1e9}:build(q,n,v);
 // Vazifani bajarish uchun yetarli narsa borligiga ishonch hosil qilamiz
 if(!end&&n<10){const ms=mission(q,n),cn=k=>b.m.L.filter(o=>k.includes(o.k)).length,ok=()=>ms.k==='dodge'?cn(['cart','car','long'])>=ms.n+5:ms.k==='blue'?cn(['blue'])>=ms.n+5:ms.k==='word'?cn(['letter'])>=ms.n+5:true;for(let i=0;i<60&&!ok();i++)b=build(q,n,v)}
 g={q,n,end,v,base:v,m:b.m,L:b.m.L,len:b.len,i:0,d:0,on:[],lane:0,x:0,y:0,vy:0,air:false,sl:0,inv:0,hp:A.h,mhp:A.h,coins:0,t:0,pw:{},shield:false,c:{jump:0,slide:0,right:0,wrong:0,gates:0,bonus:0,hits:0,blue:0,dodge:0,word:0},q0:null,slow:1,tut:null,mis:end?null:mission(q,n),word:!end&&(n===2||n===6)||end?REG[q].w:'',boss:n===10?{hp:q===13?7:5,m:null,hit:0,x:0}:null,done:0,quota:end?0:quota(q,n),shake:0,pr:q,nP:200,nE:60,eA:115,nG:v*22,nB:v*8};
 if(g.boss){g.boss.mx=g.boss.hp;const m=bossMesh(q);m.scale.setScalar(q===13?2:1.5);m.position.set(0,0,-30);g.boss.m=m}if(end)more();
 $('tip').hidden=$('q').hidden=true;$('bar').className=g.boss?'boss':'';$('bar').hidden=end;mode='run';misK=dsK='';cueHud(null);show('hud');hud();misHud();pwHud();wordHud();toast(n===10?'Boss jangi!':end?'Cheksiz yugurish':REG[q].n+', '+n);
 const pk=g.pk=perk();if(pk==='jet')power('rocket',3);if(pk==='guard'){g.shield=true;pwHud()}}
function wordHud(){$('word').innerHTML=[...g.word].map((c,i)=>`<b class="${i<g.c.word?'y':''}">${c}</b>`).join('')}
function letter(o){const w=g.word;burst(o.x,1.2,0,16,[0xd7263d,0xffffff,0xffc53d],6);sfx.ok();g.c.word++;wordHud();if(g.c.word>=w.length){g.coins+=30;hud();toast(w+'! +30');sfx.win();if(g.end)setTimeout(()=>{if(g&&g.end&&g.c.word>=g.word.length){g.word=REG[TH.id].w;g.c.word=0;wordHud()}},1500)}
 for(const p of g.on)if(p.k==='letter'&&!p.dead&&p!==o){const z=p.m.position.z;give(p.m);if(g.c.word>=w.length)p.dead=1;else{p.m=letterMesh(w[g.c.word]);p.m.position.set(p.x,1.2,z)}}}
function clean(){if(!g)return;g.on.forEach(o=>o.dead||give(o.m));if(g.boss){give(g.boss.m);if(g.boss.p)give(g.boss.p)};trail.forEach(m=>m.visible=false);hero.position.set(0,0,0);hero.rotation.set(0,0,0);H3.g.rotation.set(0,0,0);yaw=yawT=0;hero.scale.set(1,1,1);hero.visible=true;shieldM.visible=false;g=null}
const hud=()=>{$('hc').textContent=g.coins;$('hearts').setAttribute('aria-label',g.hp+' ta jon');$('hearts').innerHTML=[...Array(g.mhp)].map((_,i)=>icon('heart',i<g.hp?'':'dim')).join('')};
function misState(){const m=g.mis,c=g.c;if(m.k==='hits')return[c.hits<=m.max,`${c.hits} marta urildi`,c.hits>m.max];if(m.k==='allright')return[c.wrong===0&&c.right>0,`${c.right} to'g'ri`,c.wrong>0];return[c[m.k]>=m.n,`${Math.min(c[m.k],m.n)}/${m.n}`,false]}
let misK='',dsK='';function misHud(){const ds=g.end?Math.floor(g.d)+' m':g.boss?`${Math.max(0,g.boss.hp)} / ${g.boss.mx}`:`${Math.floor(Math.max(0,Math.min(g.d,g.len)))} / ${Math.round(g.len)} m`;if(ds!==dsK){dsK=ds;$('dist').textContent=ds}
 const nm=g.boss?REG[g.q].boss[0]:REG[TH.id].n;if($('rn').textContent!==nm)$('rn').textContent=nm;
 if(g.end){const k='e'+sv.best;if(k!==misK||g.t<.1){misK=k;$('mis').className='';$('mis').innerHTML=sv.best?`${icon('star')}<span>Rekord</span><strong>${sv.best} m</strong>`:''}return}
 const[ok,t]=misState(),fin=ok&&!['hits','allright'].includes(g.mis.k),e=$('mis'),k=g.q+'/'+g.n+t+ok;if(k===misK&&g.t>.1)return;misK=k;const was=e.className;e.className=fin?'ok':'';e.innerHTML=`${icon(fin?'ok':'sun')}<span>${g.mis.t}</span><strong>${fin?'Bajarildi':t.replace('/',' / ')}</strong>`;if(fin&&was!=='ok'&&g.t>.5){sfx.bonus();toast('Vazifa bajarildi!')}}
// Tanga mukofoti savol javobi bilan adashmasligi uchun hisob yonida chiqadi
function plus(c){const e=document.createElement('i');e.className='plus';e.textContent='+'+c+' tanga';$('hud').append(e);setTimeout(()=>e.remove(),1900)}
function toast(t){const e=$('toast');e.textContent=t;e.classList.toggle('two',t.includes('\n'));e.classList.remove('go');void e.offsetWidth;e.classList.add('go')}
let pwKey='';function pwHud(){const a=Object.keys(g.pw).map(k=>[k,Math.ceil(g.pw[k].t)+' s']);if(g.shield)a.unshift(['shield','Qalqon']);const key=a.map(x=>x[0]).join();if(key!==pwKey||!a.length){pwKey=key;$('pw').innerHTML=a.map(x=>`<div>${icon(x[0])}<span></span></div>`).join('')}[...$('pw').children].forEach((e,i)=>{if(e.lastChild.textContent!==a[i][1])e.lastChild.textContent=a[i][1]})}
function power(k,t){if(k==='shield')g.shield=true;else{let m=t||BONUS[k][1];if(k==='magnet'&&g.pk==='mag')m+=4;g.pw[k]={t:m,m}}
 if(k==='rocket'){const T0=g.pw.rocket.m;let l=0;for(let i=0;i<T0*g.v/2.2-4;i++){if(i%6===0)l=Math.max(-1,Math.min(1,l+pick([-1,0,1])));spawn({k:'coin',lane:l,d:g.d+10+i*2.2,y:5})}}
 if(k==='rainbow')for(const o of g.on)if(HZ.includes(o.k))toCoin(o);pwHud()}
function toCoin(o){const z=o.m.position.z;o.x=o.lane*LX;o.full=o.sw=0;burst(o.lane*LX,1,z,6,[0xff4fa0,0xffc53d,0x21b573,0x1c78d6]);give(o.m);o.k='coin';o.y=.8;o.mv=0;o.m=model('coin');o.d=g.d-z}
function spawn(o){o={...o,x:o.lane*LX};if(o.k==='enc'){const e=ENC[GEO[o.q].id];if(!e||!e.ok)return}if(g.pw.rainbow&&HZ.includes(o.k)){o.k='coin';o.y=.8;o.mv=o.full=o.sw=0}
 if(o.k==='letter'){if(!g.word||g.c.word>=g.word.length)return;o.m=letterMesh(g.word[g.c.word])}else if(o.k==='enc'){o.l=LV(o.q);o.m=encMesh(o.l,ENC[GEO[o.q].id]);o.m.visible=true}else
 if(o.k==='gate'){o.q=question(sv.age??1,sv.skill);o.m=gateMesh(o.q)}else if(o.k==='bonus')o.m=bonusMesh(o.b);else o.m=o.k==='fin'?finMesh():model(o.k);
 
 o.m.position.set(o.x,o.y,-(o.d-g.d));g.on.push(o)}
function showQ(o){g.q0=o;$('q').className=o.q.long?'lg':'';const q=o.q;$('q').innerHTML=`<p>${q.p}</p>${q.s}${q.b?`<b>${q.b}</b>`:''}<div class="op ${q.opts.some(x=>x.t&&x.t.length>4)?'w':''}">${q.opts.map(x=>`<span>${x.t||(x.c?shp('c',x.c):shp(x.s,'#0f8f8d'))}</span>`).join('')}</div>`;$('q').hidden=false}
function gate(o){const i=g.lane+1,q=o.q,ok=i===q.ok;$('q').hidden=true;g.q0=null;g.c.gates++;o.m.userData.p.forEach((p,j)=>{if(j===i||j===q.ok){const c=j===q.ok?'#8fe3a4':'#ffa3ac';panel(p,q.opts[j],c);p.v.material.color.set(j===q.ok?0x21b573:0xe8304a)}});
 if(ok){g.c.right++;sv.skill=Math.min(3,sv.skill+.34);sfx.ok();const c=g.pw.x2?40:20;g.coins+=c;toast(pick(["To'g'ri!",'Barakalla!',sv.name?`Qoyil, ${sv.name}!`:'Qoyil!'])+'\n'+q.say);plus(c);burst(g.x,1.6,-1,40,[0xffc53d,0x21b573,0xffffff,0x12a5a3],8);if(g.boss){g.boss.hp--;g.boss.fly=1}}
 else{g.c.wrong++;sv.skill=Math.max(0,sv.skill-.5);sfx.no();toast("To'g'ri javob:\n"+q.say);g.slow=.55}hud()}
function hurt(o){if(g.inv>0||g.pw.rocket)return;if(g.pw.turbo){burst(g.x,1,-1,24,[0xff6a13,0xffc53d,0xffffff],9);give(o.m);o.dead=1;g.coins+=2;sfx.hit();hud();return}burst(g.x,1,-.5,18,[0xc98a4b,0xff8a1f,0x2f8a3e,0xe8304a],6);give(o.m);o.dead=1;if(g.shield){g.shield=false;g.inv=1;sfx.bonus();toast('Qalqon saqladi!');pwHud();return}
 g.hp--;g.c.hits++;g.inv=1.6;g.slow=.45;g.shake=.35;sfx.hit();if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}hud();if(g.hp<=0)fail()}
function act(a){if(mode!=='run'||!g||g.done)return;if(g.tut){if(a!==g.tut.tut&&!(g.tut.tut==='side'&&(a==='left'||a==='right')))return;g.tut.tut=null;g.tut=null;$('tip').hidden=true}
 if(a==='left'||a==='right'){const l=Math.max(-1,Math.min(1,g.lane+(a==='left'?-1:1)));if(l!==g.lane){g.lane=l;sfx.move()}}
 else if(a==='up'){if(!g.air&&!g.pw.rocket){g.air=true;g.sl=0;g.vy=g.pk==='spring'?11.6:10;g.c.jump++;sfx.jump();burst(g.x,.1,.2,6,[0xffe6b8,0xffffff],2)}}
 else if(a==='down'&&!g.pw.rocket){if(g.air)g.vy=-16;if(g.sl<=0){g.c.slide++;sfx.slide()}g.sl=g.pk==='ice'?1.15:.75}}
const TIP={side:["Yonga sur",'M20 40h50M54 24l18 16-18 16','translateX(18px)'],up:['Tepaga sur va sakra','M40 66V16M24 34l16-18 16 18','translateY(-14px)'],down:['Pastga sur va sirpan','M40 14v50M24 46l16 18 16-18','translateY(14px)']};
let cueK='';const CUE={"O'ngga o't!":0,"Chapga o't!":180,"Sakra!":-90,"Sirpan!":90};
function cueHud(l){const k=l?l.instruction:'';if(k===cueK)return;cueK=k;const e=$('cue');e.className=k?'on':'';if(k)e.innerHTML=`<svg viewBox="0 0 60 60" style="transform:rotate(${CUE[k]}deg)"><path d="M8 30h40M32 12l18 18-18 18" fill="none" stroke="#ffc53d" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>${k}`}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function step(dt0){if(cam.view)cam.clearViewOffset();g.dtf=dt0;let dt=dt0;const J=g;J.t+=dt;if(J.tut)dt*=.06;
 J.slow=Math.min(1,J.slow+dt*.5);const rk=J.pw.rocket,tb=J.pw.turbo;if(J.end){J.v=J.base*(1+Math.min(.6,J.d/7000));if(J.L.length-J.i<60)more()}const sp=J.v*J.slow*(rk?1.45:tb?1.6:1)*(J.done?Math.max(0,1-J.done*.9):1),mv=sp*dt;J.d+=mv;if(J.inv>0)J.inv-=dt;if(J.sl>0)J.sl-=dt;
 for(const k in J.pw){J.pw[k].t-=dt;if(J.pw[k].t<=0){delete J.pw[k];if(k==='rocket'){J.air=true;J.vy=0}J.inv=Math.max(J.inv,k==='rocket'||k==='turbo'?1.2:0)}}if(Object.keys(J.pw).length||pwKey)pwHud();
 J.x+=(J.lane*LX-J.x)*Math.min(1,dt*13);
 if(rk){J.y+=(4.2-J.y)*Math.min(1,dt*6);J.sl=0}else if(J.air){J.y+=J.vy*dt;J.vy-=26*dt;if(J.y<=0){J.y=0;J.air=false;J.vy=0;burst(J.x,.1,.2,5,[0xffe6b8],2)}}
 while(J.i<J.L.length&&J.L[J.i].d<J.d+(J.L[J.i].boss?26:92)){if(J.boss&&J.boss.hp<=0){J.i++;continue}const o=J.L[J.i++];spawn(o)}
 let cue=null;const mag=J.pw.magnet,spin=J.t*3.4;
 for(const o of J.on){if(o.dead)continue;if(o.mv&&!o.passed){o.d-=o.mv*dt;const u=o.m.userData;if(u.b)u.b.rotation.x+=o.mv*dt/u.r}const m=o.m,z=-(o.d-J.d);m.position.z=z;
  if(o.k==='coin'||o.k==='blue'){m.rotation.y=spin+o.d*.25;if((mag||rk)&&z>-13&&z<1&&(o.y<4||rk)&&(mag||o.y>4)){const f=Math.min(1,dt*9);o.x+=(J.x-o.x)*f;o.y+=(J.y+1-o.y)*f;if(z>-6)o.d-=dt*9}m.position.x=o.x;m.position.y=o.y;if(o.k==='blue')m.rotation.y=Math.sin(J.t*3+o.d)*.45;
   if(z>-1&&z<1.1&&Math.abs(o.x-J.x)<1&&Math.abs(o.y-(J.y+(J.sl>0?.4:1)))<1.35){let c=(o.k==='blue'?5:1)*(J.pw.x2?2:1);if(J.pk==='gold'&&(J.gl=(J.gl||0)+c*.2)>=1){const e=Math.floor(J.gl);J.gl-=e;c+=e}J.coins+=c;if(o.k==='blue')J.c.blue++;$('hc').textContent=J.coins;sfx.coin();burst(o.x,o.y,0,3,[o.k==='blue'?0xffffff:0xffe48f],o.k==='blue'?7:3);give(m);o.dead=1}continue}
  if(o.k==='bonus'){m.position.y=1.1+Math.sin(J.t*4)*.12;if(Math.abs(z)<1&&Math.abs(o.x-J.x)<1.1&&J.y<2.4){J.c.bonus++;sfx.bonus();toast(BONUS[o.b][0]+'!');burst(o.x,1.2,0,20,[0xffffff,0xffc53d,0xff4fa0],6);give(m);o.dead=1;power(o.b)}continue}
  if(o.k==='letter'){m.rotation.y=Math.sin(J.t*3)*.5;m.position.y=1.2+Math.sin(J.t*4)*.1;if((mag&&z>-9||rk&&z>-3)&&z<0)o.x+=(J.x-o.x)*Math.min(1,dt*8);m.position.x=o.x;if(Math.abs(z)<1&&Math.abs(o.x-J.x)<1.15&&(J.y<2.6||rk)){o.dead=1;give(m);letter(o)}continue}
  if(o.k==='enc'){const l=o.l,D=m.userData,sp0=Math.max(4,sp),ms=-z/sp0*1000,e=UchqunEncounter.sample(l,ms,Math.round(J.x/LX),calm),dir=l.animalSide;
   D.A.visible=D.S2.visible=e.animalOpacity>.02;D.A.material.opacity=e.animalOpacity;D.A.position.x=dir*(D.ow*.5+D.aw*.12)*Math.min(1,Math.abs(e.animalOffsetX)/.62)+dir*Math.max(0,Math.abs(e.animalOffsetX)-.62)*LX*2;D.A.position.y=l.ah/2+e.animalLift*2.2+(l.flies?l.oh*.35*Math.min(1,e.animalLift*2):0);D.S2.position.x=D.A.position.x;D.O.material.opacity=D.S1.material.opacity=z>0?Math.max(0,1-z/3):1;D.S1.material.opacity*=.5;D.S2.material.opacity=e.animalOpacity*(l.flies?.12:.45);
   if(!J.done&&!rk&&!tb&&e.cueText)cue=l;
   if(!o.passed&&UchqunEncounter.crossed(J.d-mv,J.d,o.d)){o.passed=1;const R=J.done?'clear':UchqunEncounter.result(l,{laneX:J.x/LX,jumpHeight:Math.min(1,J.y/1.9),sliding:J.sl>0,shield:J.shield,invulnerable:J.inv>0||!!rk});if(R==='clear'){if(l.action==='dodge')J.c.dodge++}else hurt(o);if(mode!=='run')return}continue}
  if(o.k==='roll'||o.k==='car'||o.k==='side')m.position.y=m.userData.r;if(o.k==='side'){o.x=Math.sin(J.t*1.5+o.sw)*2.6;m.position.x=o.x;m.userData.b.rotation.z=-o.x/.5}
  if((o.k==='cart'||o.k==='car'||o.k==='long')&&z>1.2&&!o.ct){o.ct=1;J.c.dodge++}
  if(o.k==='high')m.visible=z<.8;
  if(o.k==='gate'){m.visible=z<2.5;if(!J.q0&&z>-J.v*6.4&&z<0&&!o.passed)showQ(o);if(z>=-.2&&!o.passed){o.passed=1;gate(o)}continue}
  if(o.k==='fin'){m.visible=z<2;if(z>=-.5&&!J.done){J.done=.01;finish()}continue}
  if(o.tut&&!J.tut&&z>-(J.v*.55+(o.tut==='side'?2.5:0))&&z<0){if(o.tut==='side'&&J.lane!==0)o.tut=null;else{J.tut=o;for(const q of J.on)if(q!==o&&q.d===o.d)q.tut=null;const t=TIP[o.tut];$('tip').innerHTML=`<svg width="80" height="80" style="--m:${t[2]}"><path d="${t[1]}" fill="none" stroke="#ffc53d" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>${t[0]}`;$('tip').hidden=false}}
  if(z>-.75&&z<.6+(o.k==='long'?14.6:0)&&(o.full||Math.abs(o.x-J.x)<(o.k==='side'?.95:1.15))&&!J.done){const y=J.y;if(o.k==='cart'||o.k==='car'||o.k==='long'?y<2.6:o.k==='water'?y<.3:o.k==='high'?J.sl<=0&&y<3.2:y<.62)hurt(o);if(mode!=='run')return}}
 for(let i=J.on.length-1;i>=0;i--){const o=J.on[i];if(o.dead||o.d-J.d<(o.k==='long'?-24:-9)){if(!o.dead)give(o.m);J.on.splice(i,1)}}
 cueHud(cue);if(J.boss)bossStep(dt);if(J.done)J.done+=dt;misHud();$('bar').firstChild.style.width=(J.boss?J.boss.hp/J.boss.mx*100:Math.min(100,J.d/J.len*100))+'%';
 // Ranglar qaytishi
 const pr=J.boss?1-J.boss.hp/J.boss.mx:Math.min(1,J.d/J.len);const F=J.done||J.end?200:sv.stars[J.q*10+J.n]&&!J.boss?200:26+pr*70;U.front.value+=(F-U.front.value)*Math.min(1,dt*(J.done?1.2:3));
 // Qahramon
 hero.position.set(J.x,J.y,0);const mvr=sp/J.v;J.ph=(J.ph||0)+dt*6.2832*(1.5+J.v*.022)*mvr;
 if(!calm&&!rk&&!tb&&!J.done&&(J.fx=(J.fx||0)-J.dtf)<0){J.fx=J.sl>0?.05:.13;const f=heroNow().fx;burst(J.x+(Math.random()-.5)*.5,J.y+.15,.5,1,J.pk?[f[0],hOf(sv.sh).c]:f,1.6)}if(tb&&!J.air)burst(J.x+(Math.random()-.5),.3,.6,1,[0xff6a13,0xffc53d],2);if(rk&&Math.random()<.45)burst(J.x+(Math.random()-.5)*.3,J.y+1,1.2,1,[0xffb21f,0xff7a2a,0xffe9a8],1);
 const end1=J.done>.55;H3.play(end1?'win':rk?'fly':J.air?'jump':J.sl>0?'slide':'run',J.air?Math.min(1,(10-J.vy)/20):J.ph,J.t,J.dtf);
 yawT=end1?Math.PI:Math.max(-.5,Math.min(.5,(J.x-J.lane*LX)*.34));yaw+=(yawT-yaw)*Math.min(1,dt*(end1?6:yawT*yaw<0||Math.abs(yawT)<Math.abs(yaw)?7:16));H3.g.rotation.set(0,yaw,end1?0:(J.x-J.lane*LX)*.09);hero.visible=!(J.inv>0&&!rk&&Math.floor(J.t*14)%2);shieldM.visible=J.shield;
 heroS.position.x=J.x;const k=Math.max(.35,1-J.y*.16);heroS.scale.set(1.7*k,1.1*k,1);
 const bow=J.pk==='bow';trail.forEach((m,i)=>{m.visible=bow;if(bow){m.scale.y=3.2;m.position.set(J.x+(i-2.5)*.17,.07+J.y,2)}});
 world(mv);stepParts(dt,mv);
 const sh=J.shake>0?(J.shake-=dt0)*.5:0;camera(J.x*.55+(Math.random()-.5)*sh,4.5+J.y*.45+(Math.random()-.5)*sh,8.6,J.x*.6,2.1+J.y*.45,-7,dt0)}
function bossStep(dt){const b=g.boss;bossTick(b.m,g.t);b.x=Math.sin(g.t*1.3)*LX;const z=b.hp>0?-24:b.m.position.z-(-14)*dt;b.m.position.set(b.hp>0?b.x:b.m.position.x,b.hp>0?Math.abs(Math.sin(g.t*6))*.35:b.m.position.y+Math.max(0,3-g.done*9)*dt,b.hp>0?b.m.position.z+(z-b.m.position.z)*Math.min(1,dt*3):b.m.position.z);if(b.hit>0){b.hit-=dt;b.m.rotation.y+=dt*16}else b.m.rotation.y=Math.sin(g.t*3)*.15;
 if(b.fly){if(!b.p){b.p=model('roll');b.p.position.set(g.x,2,-1);b.ft=0}b.ft+=dt*1.7;const t=Math.min(1,b.ft);b.p.position.set(g.x+(b.m.position.x-g.x)*t,2+Math.sin(t*3.14)*4,-1+(b.m.position.z+1)*t);b.p.userData.b.rotation.x-=dt*10;if(t>=1){give(b.p);b.p=null;b.fly=0;b.hit=.8;sfx.hit();burst(b.m.position.x,2.5,b.m.position.z+2,50,[0xe8304a,0x2f8a3e,0xffffff],10);if(b.hp<=0&&!g.done){g.done=.01;sfx.win();b.hit=9;finish()}}}}
// Yo'l chetidagi tuya va jayron: sekin yuradi, yo'lga chiqmaydi
const FA=[['camel',2.5,-1],['gazelle',1.9,1]].map(([k,h,s],i)=>{const G=new T.Group(),m=new T.Mesh(UP,cutM(k)),b=blob();m.scale.set(PR[k].w/PR[k].h*h,h,1);b.scale.set(h*.9,.7,1);b.position.y=.03;G.add(b,m);G.userData={m,s,x0:5.6,w:m.scale.x,p:i*2};G.position.z=-40-i*34;scene.add(G);return G}),FQ=['UZ-QR','UZ-NW','UZ-BU'];
let fT=0;function fauna(dt,on){const v=!!on&&FQ.includes(GEO[TH.id].id);fT+=dt;for(const G of FA){G.visible=v;if(!v)continue;const u=G.userData,a=fT*.35+u.p,d=Math.cos(a);G.position.x=u.s*(u.x0+Math.sin(a)*.75);u.m.scale.x=u.w*(d*u.s>0?1:-1)*(u.s<0?-1:1);u.m.position.y=Math.abs(Math.sin(fT*4+u.p))*.05-.03;u.m.rotation.z=Math.sin(fT*4+u.p)*.025}}
function world(mv){for(const G of FA){G.position.z+=mv;if(G.position.z>9)G.position.z=-74-Math.random()*26}sandT.offset.y=(sandT.offset.y+mv/7.5)%1;for(const m of deco){m.position.z+=mv;if(m.position.z>9)m.position.z-=SPAN}roadT.offset.y=(roadT.offset.y+mv/7.4)%1}
const cp3=new T.Vector3(0,5,9),cl=new T.Vector3(0,1,-6);
function camera(x,y,z,a,b,c,dt){const f=Math.min(1,dt*7);cp3.x+=(x-cp3.x)*f;cp3.y+=(y-cp3.y)*f;cp3.z+=(z-cp3.z)*f;cl.x+=(a-cl.x)*f;cl.y+=(b-cl.y)*f;cl.z+=(c-cl.z)*f;cam.position.copy(cp3);cam.lookAt(cl);const fv=mode==='run'?Math.max(50,Math.min(74,2*Math.atan(3.5/(9.6*cam.aspect))*57.3)):50;if(Math.abs(cam.fov-fv)>.1){cam.fov+=(fv-cam.fov)*f;cam.updateProjectionMatrix()}}

// --- Natija ---
let played=0,rest=20*60;
function finish(){if(!g.boss)sfx.win();toast(g.boss?"G'alaba!":(sv.name?sv.name+' marrada!':'Marra!'));const J=g;J.inv=0;hero.visible=true;J.shield=false;J.pw={};burst(J.x,2,-3,60,[0xe8304a,0xffc53d,0x21b573,0x1c78d6],10);setTimeout(()=>{if(g!==J)return;const misOk=misState()[0],r0=rank(),m=1|(misOk?2:0)|(J.coins>=J.quota?4:0),id=J.q*10+J.n,first=J.n===10&&!done(J.q,10);sv.stars[id]=(sv.stars[id]||0)|m;const bonus=first?300:0;sv.coins+=J.coins+bonus;sv.rc[J.q]=(sv.rc[J.q]||0)+J.coins;save();mode='end';$('hud').hidden=true;clean();const f=()=>first?heroGift(J.q,()=>result(m,r0,J,bonus)):result(m,r0,J,bonus);f.win=1;if(first){bossR=J.q;talk(winTalk(J.q),f)}else f()},1700)}
function result(m,r0,J,bonus){mode='end';$('hud').hidden=true;const{q,n}=J,up=rank()!==r0,champ=bonus&&q===13,c=(b,t)=>`<div>${icon('star',m&b?'':'dim')}<span>${t}</span></div>`,rc=sv.rc[q],nd=need(q);sfx.bonus();
 modal(`<h2>${champ?"O'zbekiston chempioni!":up?'Yangi unvon: '+rank()+'!':n===10?REG[q].n+' ozod!':'Barakalla'+(sv.name?', '+sv.name:'')+'!'}</h2><div class="st">${[1,2,4].map(b=>icon('star',m&b?'':'dim')).join('')}</div>${champ?"<p style='font-size:18px'>14 hududning hammasini kesib o'tding. Ranglar uyiga qaytdi, Changit esa endi do'sting!</p>":''}<div class="ck">${c(1,n===10?'Boss yengildi':'Marraga yetding')}${c(2,J.mis.t)}${c(4,`Tanga: ${J.coins}/${J.quota}`)}</div>${bonus?`<p style="font-size:18px">Esdalik: ${REG[q].g} va +${bonus} tanga</p>`:''}<p>${q<13?`Yo'l puli: ${Math.min(rc,nd)}/${nd}`:`+${J.coins} tanga`}</p><button class="big" id="nx">${n<10?'Keyingi bosqich':'Xaritaga'}</button><div class="row"><button class="tile" id="ag">Yana bir marta</button><button class="tile" id="sh">Do'kon</button></div>`,
 {nx(){leave('map');if(n<10){sel=q;drawMap(1);brief(q,n+1)}},ag(){close();start(q,n)},sh(){leave('shop')}});tired()}
function leave(s){close();clean();mode='menu';U.front.value=200;setTheme(sv.reg);show(s)}
function fail(){mode='end';sv.coins+=g.coins;const{q,n,end}=g,c=g.coins,m=Math.floor(g.d),rec=end&&m>sv.best;if(end){if(rec)sv.best=m}else sv.rc[q]=(sv.rc[q]||0)+c;save();$('hud').hidden=true;if(rec)sfx.win();
 modal(end?`<h2>${rec?'Yangi rekord':'Zo\'r yugurding'}${sv.name?', '+sv.name:''}!</h2><p class="mega">${m} m</p><p>Rekord: ${sv.best} m</p><p style="font-size:22px">+${c} tanga</p><button class="big" id="ag">Yana chopaman</button><button class="tile" id="hm">Bosh sahifa</button>`:`<h2>Oz qoldi${sv.name?', '+sv.name:''}!</h2><p style="font-size:18px">Poshna: "Men ham bir marta loyga botganman. Yana chopamizmi?"</p><p style="font-size:22px">+${c} tanga senda qoladi</p><button class="big" id="ag">Yana urinaman</button><button class="tile" id="hm">Xaritaga</button>`,{ag(){close();start(end?sv.reg:q,n)},hm(){leave(end?'home':'map')}});tired()}
function tired(){if(played<rest)return;rest=played+20*60;const h=$('modal').innerHTML,b={};$('modal').querySelectorAll('button').forEach(e=>b[e.id]=e.onclick);modal('<h2>'+WHO.me+' charchadi</h2><p style="font-size:18px">20 daqiqa chopdik! Suv ich, ko\'zingni dam oldir, biroz sakrab kel. Tangalaring saqlandi.</p><button class="big" id="x">Dam oldim</button>',{x(){$('modal').innerHTML=h;for(const k in b)$(k).onclick=b[k]}})}
function pause(){if(mode!=='run'||!g||g.done)return;mode='pause';modal('<h2>Pauza</h2>'+volUI()+'<button class="big" id="go">Davom etish</button><button class="tile" id="ag">Boshidan</button><button class="tile" id="hm">Xaritaga</button>',{go(){close();mode='run'},ag(){const{q,n}=g;close();start(q,n)},hm(){const e=g.end;leave(e?'home':'map')}});volOn()}
$('bPause').onclick=pause;document.addEventListener('visibilitychange',()=>{if(document.hidden){cPut();pause();if(ac)ac.suspend()}else if(ac)ac.resume()});

// --- Boshqaruv ---
let p0=null;addEventListener('pointerdown',e=>{if(mode==='run'&&!e.target.closest('button'))p0=[e.clientX,e.clientY]});
addEventListener('pointermove',e=>{if(!p0||mode!=='run')return;const x=e.clientX-p0[0],y=e.clientY-p0[1];if(Math.max(Math.abs(x),Math.abs(y))<24)return;act(Math.abs(x)>Math.abs(y)?(x<0?'left':'right'):(y<0?'up':'down'));p0=null});
for(const k of['pointerup','pointercancel'])addEventListener(k,()=>p0=null);
addEventListener('keydown',e=>{const a={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',a:'left',d:'right',w:'up',s:'down',' ':'up'}[e.key];if(a&&mode==='run'){e.preventDefault();audio();act(a)}else if(e.key==='Escape')pause()});
document.addEventListener('contextmenu',e=>e.preventDefault());

// --- Asosiy sikl ---
let last=0,mt=0;
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.045,(t-last)/1000||0);last=t;tick(dt);if(g&&mode==='run')U.pr=g.end?(g.d%200)/200:g.boss?1-g.boss.hp/g.boss.mx:Math.min(1,g.d/g.len);const gr=1-Math.min(1,Math.max(0,(U.front.value-10)/26));stepAmb(dt,g&&mode==='run'?g.v*dt:0,t/1000);if(mnK)amb.visible=false;cam.updateMatrixWorld();if(TG.w)tgBack();placeScene(1.02+(g?U.pr||0:0)*.2,gr);if(scr!=='map'||mode!=='menu')ren.render(scene,cam);music()}
const cen=e=>{const r=e.getBoundingClientRect();return[r.bottom-r.height*1.22/3.02,r.height]}; // oyoq sahna supasida turadi
let mnK=null;const world3=[road,sand,amb,...deco];
function menuBg(){const k=mode==='menu'&&!g?scr==='home'?zil()?'zil':'home':scr==='shop'||scr==='heroes'?'shop':'':'';if(k===mnK)return;mnK=k;document.body.dataset.mn=k;$('bg').style.visibility=k?'hidden':'';for(const m of world3)m.visible=!k;if(!k)amb.visible=true}
function tick(dt){menuBg();fauna(dt,mode==='run'&&g?1:0);if(mode==='run'){played+=dt;return step(dt)}
 if(mode!=='menu'&&!(mode==='talk'&&!g)){stepParts(dt,0);return}
 mt+=dt;const st=mode==='menu'&&(scr==='shop'?$('stage'):scr==='heroes'?$('stage2'):null);cheer=Math.max(0,cheer-dt);
 if(mode==='menu'||hero.visible)H3.play(cheer>0?'win':mode==='talk'?talkK||'idle':scr==='home'&&mt%9>6.5?'wave':'idle',0,mt,dt);if(talkB&&mode==='talk')bossTick(talkB,mt);
 yaw+=((st?yawT:0)-yaw)*Math.min(1,dt*8);H3.g.rotation.set(0,Math.PI+yaw,0);hero.position.set(0,0,0);if(mode==='menu')hero.visible=heroS.visible=mnK!=='zil';heroS.position.x=0;heroS.scale.set(1.7,1.1,1);world(0);stepParts(dt,0);
 if(st){const[c,h]=cen(st),H=innerHeight,D=3.02*H/(h*.9326);cp3.set(0,1.32+D*.04,D);cl.set(0,1.22,0);cam.fov=50;cam.position.copy(cp3);cam.lookAt(cl);cam.setViewOffset(innerWidth,H,0,H/2-c,innerWidth,H)}
 else if(mode==='menu'&&scr==='home'){const H=innerHeight,a=document.querySelector('.brand').getBoundingClientRect().bottom+4,b=$('bPlay').getBoundingClientRect().top-H*.045,h=Math.min(b-a,innerWidth*1.05),D=3.02*H/(h*.9326);cp3.set(0,1.75,D);cl.set(0,1.22,0);cam.fov=50;cam.position.copy(cp3);cam.lookAt(cl);cam.setViewOffset(innerWidth,H,0,H/2-(b-h*1.22/3.02),innerWidth,H);cam.updateProjectionMatrix()}
 else{if(cam.view)cam.clearViewOffset();const t=mode==='talk';if(t)camera(Math.sin(mt*.4)*.35,1.9,6.6,0,.55,0,dt);else camera(0,1.75,7.4,0,1.08,0,dt)}}
window.uchqun={get au(){return{ac,mg,now:mNow,on:!!mSrc,q:mQ}},turn,askBuy,put,askName,LV,loadEnc,askWho,setWho,heroCard,heroGift,HEROES,hOpen,H3,wear,drawShop,show,brief,travel,selectRegion,setTheme,drawMap,get g(){return g},get mode(){return mode},start,act,tick,get sv(){return sv},question};
// Telegramning "orqaga" tugmasi va fonga o'tishi
const tgBack=()=>{if(!TG.ok('6.1'))return;const B=TG.w.BackButton,on=scr!=='home'||!$('modal').hidden;if(on!==tgB){tgB=on;on?B.show():B.hide()}};let tgB=false;
function tgInit(){if(!TG.w)return;if(TG.ok('6.1'))TG.w.BackButton.onClick(()=>{if(mode==='run')return pause();if(mode==='pause')return;const x=$('modal').hidden?null:$('x');if(x)return x.click();if(!$('modal').hidden||mode!=='menu')return;if(scr!=='home')show('home')});if(TG.ok('8.0'))TG.w.onEvent('deactivated',()=>{cPut();pause()})}
Promise.all([tgReady.then(cGet).then(tgInit),Promise.race([document.fonts?document.fonts.load('800 40px Rubik').catch(()=>{}):0,new Promise(r=>setTimeout(r,1800))])]).then(()=>{setTheme(sv.reg);loadEnc(sv.reg);Promise.race([setWho(),new Promise(r=>setTimeout(r,6000))]).then(()=>{show('home');$('load').remove();requestAnimationFrame(frame)})});
}
