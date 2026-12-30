// ===== O'yin ma'lumotlari: matnlar, narxlar, vazifalar. Shu fayldan bemalol o'zgartiring. =====
const svg=(b,v=48)=>`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 ${v} ${v}">${b}</svg>`;
const ICON={
 coin:svg('<circle cx="24" cy="24" r="21" fill="#d98d00"/><circle cx="24" cy="22" r="20" fill="#ffc53d"/><circle cx="24" cy="22" r="14" fill="#ffe08a"/><path d="M24 11l3.5 7.5L35 22l-7.5 3.500L24 33l-3.500-7.500L13 22l7.500-3.500z" fill="#d98d00"/>'),
 star:svg('<path d="M24 3l6.500 13.500 15 2-11 10.500 2.700 14.700L24 36.500 10.800 43.700 13.500 29l-11-10.500 15-2z" fill="#ffc53d" stroke="#c97f00" stroke-width="2.500" stroke-linejoin="round"/><path d="M24 9l4 9-8 4z" fill="#fff0b8"/>'),
 user:svg('<circle cx="24" cy="15" r="10" fill="#ffb27a"/><path d="M13 13q2-11 12-10 9 0 10 10-6-4-22 0z" fill="#3a2418"/><path d="M5 45q0-18 19-18t19 18z" fill="#1c6fe0"/><path d="M18 28l6 7 6-7z" fill="#ff8a1f"/>'),
 heart:svg('<path d="M24 43C8 31 3 24 3 16 3 5 18 2 24 13 30 2 45 5 45 16c0 8-5 15-21 27z" fill="#e8304a" stroke="#fff" stroke-width="3"/><circle cx="14" cy="15" r="4" fill="#ff9aa8"/>'),
 magnet:svg('<path d="M6 42V22a18 18 0 0136 0v20H30V22a6 6 0 00-12 0v20z" fill="#e8304a"/><path d="M6 33h12v9H6zM30 33h12v9H30z" fill="#dfe4f5"/><path d="M10 20a14 14 0 017-10" stroke="#ff9aa8" stroke-width="3" fill="none" stroke-linecap="round"/>'),
 shield:svg('<path d="M24 3l18 6v14c0 12-8 19-18 23C14 42 6 35 6 23V9z" fill="#1c78d6"/><path d="M24 8v33C15 37 11 31 11 23V12z" fill="#6db6ff"/>'),
 x2:svg('<circle cx="24" cy="24" r="22" fill="#7a35c9"/><text x="24" y="33" font-family="Arial Black,Arial" font-weight="900" font-size="24" fill="#fff" text-anchor="middle">2X</text>'),
 rocket:svg('<path d="M17 34l7 12 7-12z" fill="#ffb21f"/><path d="M12 24L5 37l10-2zM36 24l7 13-10-2z" fill="#d7263d"/><path d="M24 1c9 7 12 18 9 34H15C12 19 15 8 24 1z" fill="#eef1fb"/><path d="M24 1c4 3 6 7 7.700 11H16.300C18 8 20 4 24 1z" fill="#d7263d"/><circle cx="24" cy="20" r="5" fill="#1c78d6"/>'),
 rainbow:svg('<g fill="none" stroke-width="5"><path d="M5 36a19 19 0 0138 0" stroke="#e8304a"/><path d="M10 36a14 14 0 0128 0" stroke="#ffc53d"/><path d="M15 36a9 9 0 0118 0" stroke="#21b573"/><path d="M20 36a4 4 0 018 0" stroke="#1c78d6"/></g>'),
 shoe:svg('<path d="M4 14c4 4 9 3 12-2l12 12c5 4 15 2 16 10v4H4z" fill="#0fa8a6"/><path d="M3 36h42v3a4 4 0 01-4 4H7a4 4 0 01-4-4z" fill="#ff8a1f"/><path d="M19 20l5-4M23 24l5-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
 play:svg('<path d="M12 6l30 18-30 18z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>'),
 pause:svg('<rect x="11" y="8" width="9" height="32" rx="3" fill="#fff"/><rect x="28" y="8" width="9" height="32" rx="3" fill="#fff"/>'),
 back:svg('<path d="M29 11L16 24l13 13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
 gear:svg('<g fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round"><path d="M6 14h20M38 14h4M6 34h4M22 34h20"/><circle cx="32" cy="14" r="5.500"/><circle cx="16" cy="34" r="5.500"/></g>'),
 map:svg('<path d="M17 8L5 13v28l12-5 14 5 12-5V8l-12 5z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M17 8v28M31 13v28" stroke="#fff" stroke-width="4"/>'),
 inf:svg('<path d="M24 24c-5-7-9-10-13-10a10 10 0 000 20c4 0 8-3 13-10s9-10 13-10a10 10 0 010 20c-4 0-8-3-13-10z" fill="none" stroke="#fff" stroke-width="5"/>'),
 bag:svg('<path d="M9 16h30l3 26H6z" fill="none" stroke="#fff" stroke-width="4.500" stroke-linejoin="round"/><path d="M16 21v-6a8 8 0 0116 0v6" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/>'),
 face:svg('<circle cx="24" cy="16" r="9" fill="none" stroke="#fff" stroke-width="4.500"/><path d="M7 43c1-11 8-15 17-15s16 4 17 15" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/>'),
 box:svg('<path d="M7 21h34v22H7zM4 13h40v8H4zM24 13v30" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M24 12C14 12 12 3 18 3c4 0 6 5 6 9 0-4 2-9 6-9 6 0 4 9-6 9" fill="none" stroke="#fff" stroke-width="4"/>'),
 ok:svg('<circle cx="24" cy="24" r="22" fill="#22c583"/><path d="M13 25l8 8 15-17" fill="none" stroke="#fff" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/>'),
 gift:svg('<rect x="6" y="20" width="36" height="24" rx="3" fill="#d7263d"/><rect x="3" y="13" width="42" height="10" rx="3" fill="#ff5a6e"/><path d="M20 13h8v31h-8z" fill="#ffc53d"/><path d="M24 13C12 13 11 2 18 3c4 0 6 6 6 10zm0 0c12 0 13-11 6-10-4 0-6 6-6 10z" fill="none" stroke="#ffc53d" stroke-width="4"/>'),
 cloth:svg('<path d="M16 5L3 14l5 10 5-3v23h22V21l5 3 5-10L32 5c-2 6-14 6-16 0z" fill="#fff"/>'),
 lock:svg('<rect x="9" y="21" width="30" height="22" rx="5" fill="#fff"/><path d="M15 21v-6a9 9 0 0118 0v6" fill="none" stroke="#fff" stroke-width="5"/>')
};
const uri=s=>'data:image/svg+xml,'+encodeURIComponent(s);
// Yaltiroq belgilar: ui/ papkasidagi rasmlar, qolganlari SVG
const PIC={coin:'g0',star:'g1',heart:'g2',shield:'g3',gift:'m3'},iconURL=n=>PIC[n]?'ui/'+PIC[n]+'.webp':uri(ICON[n]).replace(/'/g,'%27');
const icon=(n,c='')=>`<i class="${c}" style="display:inline-block;background:url(&quot;${iconURL(n)}&quot;) center/contain no-repeat"></i>`;
ICON.sun=svg('<g stroke="#ffda30" stroke-width="4" stroke-linecap="round"><path d="M24 3v5M24 40v5M3 24h5M40 24h5M9 9l4 4M35 35l4 4M39 9l-4 4M9 39l4-4"/></g><circle cx="24" cy="24" r="10" fill="#ffda30"/>');
// Mo'yna rangi: faqat Uchqun va Yulduz uchun
const FUR=[['','Qor rangi',0,"Asl oq va ko'k dog'lar",'u0','#f3f7ff'],['qum','Qum rangi',2000,'Qumdek oltin tus','u3','#ffb94a'],['muz','Muz rangi',3000,'Muzdek moviy tus','u4','#52dbff']];

// Do'kon: krossovkalar (har birining kuchi bor) va kiyimlar. Kalit: qahramon id. p: narx, star: yulduz
const PERK={spring:'Balandroq sakraydi',mag:'Magnit 4 soniya uzoqroq',ice:'Uzoqroq sirpanadi',gold:"Har tangaga +20%",jet:'Boshida 3 soniya uchadi',guard:'Boshida qalqon beradi',bow:'Ortidan rangli iz qoladi'};
const SHOP={
 S:{jasur:[500,'spring'],zilola:[900,'mag'],ayoz:[800,'ice'],feruza:[1000,'gold'],qoyavoy:[900,'spring'],zarrin:[1200,'gold'],kokcha:[3000,'jet'],anora:[1200,'mag'],burgut:[2600,'jet'],archavoy:[1500,'guard'],tomchi:[1000,'ice'],qirov:[1800,'guard'],gulpari:[0,'bow',24],bulbul:[1400,'spring']},
 O:{jasur:[400],zilola:[400],ayoz:[700],feruza:[900],qoyavoy:[850],zarrin:[1600],kokcha:[1500],anora:[1100],burgut:[800],archavoy:[950],tomchi:[500],qirov:[1700],gulpari:[1900],bulbul:[600]}};
// Eski sinov versiyasidagi narsalar: krossovka yangisiga almashadi, bo'yoq kiyimlarning tangasi qaytadi
const OLD={shoe:{spring:'jasur',mag:'zilola',ice:'ayoz',jet:'kokcha',bow:'gulpari'},back:{zarrin:2000,muzcha:3000,tungi:4500,doppi:300,futbol:600,polvon:900,ninja:1500,kosmo:2200,super:3000}};
const AGES=[{t:'5-7',v:9.5,h:2},{t:'8-9',v:12,h:2},{t:'10-12',v:14.5,h:2}];
const RANKS=[[0,'Yangi yuguruvchi'],[15,'Chaqqon'],[60,'Shamol'],[140,'Chaqmoq'],[260,'Sayyoh'],[400,'Afsona']];
const BONUS={magnet:['Magnit',8],shield:['Qalqon',0],x2:['2X tanga',10],rocket:['Raketa',5],rainbow:['Kamalak',6],turbo:['Supertezlik',4]};
ICON.turbo=svg('<circle cx="24" cy="24" r="22" fill="#ff6a13"/><path d="M27 5L11 27h11l-3 17 18-24H26z" fill="#fff3b0"/>');
// Har bosqichning vazifasi: r hudud (0..13), n bosqich (1..10)
function mission(r,n){const g=r>>2,W=REG[r].w;if(n===10)return{t:'Bir marta ham urilma',k:'hits',max:0};if(r===0&&n===1)return{t:"1 ta savolga to'g'ri javob ber",k:'right',n:1};
 if(n===3||n===7)return{t:`${5+g+(n>3)*2} ta ${REG[r].tok.toLowerCase()} yig'`,k:'blue',n:5+g+(n>3)*2};
 if(n===2||n===6)return{t:`${W} so'zini yig'`,k:'word',n:W.length};
 return[{t:`${6+g} marta sakra`,k:'jump',n:6+g},{t:"Hamma savolga to'g'ri javob ber",k:'allright',n:1},{t:'2 ta bonus ol',k:'bonus',n:2},{t:'Bir marta ham urilma',k:'hits',max:0},{t:`${6+g} marta sirpan`,k:'slide',n:6+g},{t:`${10+g} marta sakra`,k:'jump',n:10+g},{t:`${8+g} ta katta to'siqdan qoch`,k:'dodge',n:8+g},{t:"2 ta savolga to'g'ri javob ber",k:'right',n:2}][(n*3+r*5)%8]}

// Har hududning maxsus nishoni (5 tanga)
const _b=(c,s)=>svg(`<circle cx="24" cy="24" r="23" fill="#fff"/><circle cx="24" cy="24" r="20.500" fill="${c}"/>`+s),_pt=(n,r,f)=>[...Array(n)].map((_,i)=>f(24+Math.cos(i*6.283/n-1.571)*r,24+Math.sin(i*6.283/n-1.571)*r,i*360/n)).join('');
const TOK=[
 _b('#7a4bc2',_pt(8,14,(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#ffd34d"/>`)+'<circle cx="24" cy="24" r="9" fill="#ffc53d"/>'),
 _b('#0c6fd1','<path d="M24 7l17 17-17 17L7 24z" fill="#fff"/><path d="M24 13l11 11-11 11-11-11z" fill="#12b5b0"/><circle cx="24" cy="24" r="4" fill="#ffc53d"/>'),
 _b('#6b4026','<path d="M12 36V26q0-5 6-5h11l3-6q2-3 5 0l2 4-5 2v5q0 3-3 4v6h-3v-6H17v6z" fill="#ffe2ad"/><path d="M33 14Q27 4 19 9t2 9" fill="none" stroke="#ffe2ad" stroke-width="3" stroke-linecap="round"/>'),
 _b('#6a2bb5','<path d="M16 17h16l-3 20H19z" fill="#ffd34d"/><path d="M14 14h20v4H14zM17 36h14v4H17z" fill="#7a3d12"/><path d="M24 7v7" stroke="#7a3d12" stroke-width="3"/><path d="M24 22q5 6 0 11-5-5 0-11z" fill="#ff7a1f"/>'),
 _b('#0fa8a6',_pt(8,10,(x,y,a)=>`<path d="M${x} ${y}m-5 0l5-7 5 7-5 7z" transform="rotate(${a} ${x} ${y})" fill="#1c4fae"/>`)+'<circle cx="24" cy="24" r="7" fill="#ffc53d"/>'),
 _b('#1c78d6','<path d="M9 38V14h9v24zM30 38V14h9v24z" fill="#e9b877"/><path d="M12 17h3v18h-3zM33 17h3v18h-3z" fill="#1c4fae"/><path d="M24 17l2 5 5 .5-4 3.500 1 5-4-3-4 3 1-5-4-3.500 5-.5z" fill="#ffd34d"/>'),
 _b('#7a4a2a','<path d="M24 7q13 15 13 22a13 13 0 01-26 0Q11 22 24 7z" fill="#5fd0ff"/><path d="M17 28q0 7 6 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'),
 _b('#2f9e5b','<ellipse cx="24" cy="27" rx="10" ry="13" fill="#8a5426"/><path d="M15 22q9 6 18 0M14 28q10 6 20 0M16 34q8 5 16 0" stroke="#e0a866" stroke-width="2.500" fill="none"/><path d="M24 14V7" stroke="#5c3a1a" stroke-width="3"/>'),
 _b('#e64980','<path d="M8 18q16 30 32 0z" fill="#8bc34a"/><path d="M11 18q13 24 26 0z" fill="#ffd98a"/><path d="M15 18q9 16 18 0z" fill="#ffb84d"/>'),
 _b('#fff','<g fill="none" stroke-width="5"><path d="M10 14q7-6 14 0t14 0" stroke="#d6336c"/><path d="M8 22q8-6 16 0t16 0" stroke="#ffc53d"/><path d="M8 30q8-6 16 0t16 0" stroke="#6a2bb5"/><path d="M12 37q6-5 12 0t12 0" stroke="#12a5a3"/></g>'),
 _b('#4d8f3c',_pt(5,8,(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="#ffd3e4"/>`)+'<circle cx="24" cy="24" r="4.500" fill="#e64980"/>'),
 _b('#2b8a3e',_pt(6,9,(x,y)=>`<circle cx="${x}" cy="${y}" r="6.500" fill="#ff4f8b"/>`)+'<circle cx="24" cy="24" r="6" fill="#ffd34d"/>'),
 _b('#1c9bd6','<path d="M23 8v22H10z" fill="#fff"/><path d="M26 12v18h11z" fill="#ffd3a0"/><path d="M8 32h32l-6 8H14z" fill="#d7263d"/>'),
 _b('#2a1d63','<circle cx="24" cy="24" r="13" fill="none" stroke="#ffd34d" stroke-width="5"/><circle cx="24" cy="24" r="6" fill="none" stroke="#5ff0ff" stroke-width="3"/>')];

// Suhbatlar: [kim, matn]
const WHO={me:'Uchqun',poshna:'Poshna',changit:'Changit',boss:''};
// Qahramonning tanishuvi (HEROES: heroes.js)
const hello=(h,nm)=>[['me',`Salom${nm?', '+nm:''}! Men ${h.n}man!`+(h.title&&!h.cat?` Meni "${h.title}" deb chaqirishadi.`:' Tog\'larda yashaydigan qor qoploniman.')],['me',(h.rid?`Mening yurtim: ${GEO.find(a=>a.id===h.rid).full}. `:'')+"Yugurishni, sakrashni va jumboq yechishni yaxshi ko'raman."],['me',nm?`Bugundan mening ismim ham ${nm}! Sen yo'l ko'rsatasan, men chopaman.`:"Kel, birga yuguramiz! Sen yo'l ko'rsatasan, men chopaman."]];
const STORY={
 intro:[['me',"Hozir Qoraqalpog'istondaman. Rosti, juda sekin yuguraman..."],
 ['me',"Voy! Bobomning sandig'ida eski krossovka bor ekan."],
 ['poshna',"Nihoyat! 40 yildan beri paypoq hidlamagan edim! Oyog'ingni yuvganmisan?"],
 ['me','Krossovka... gapiryaptimi?!'],
 ['poshna',"Gapiraman, kuylayman, lekin bog'ichimni o'zim bog'lolmayman."],
 ['changit',"BUTUN O'ZBEKISTONNING RANGLARI... ENDI MENIKI!"],
 ['poshna',"Bu Changit! U ranglarni Toshkentga olib ketdi. Uni quvish uchun butun mamlakatni kesib o'tamiz!"],
 ['me','14 ta hudud... Men uddalay olamanmi?'],
 ['poshna',"Sekin emassan. Shunchaki hali men bilan yugurmagansan. CHOP!"]]};
const bossTalk=r=>r===13?[['changit',"Shuncha yo'lni bosib keldingmi? Baribir ranglarni bermayman!"],['me',"Changit, hamma ranglarni nega olding?"],['changit',"Chunki... men yolg'izman. Bo'ldi, gap tamom! Chop!"]]
 :[['boss',`To'xta! ${REG[r].n} ranglari Changit xo'jayinimga ketadi. Men ${REG[r].boss[0]}man!`],['poshna',"To'g'ri javobli darvozadan o'tsang, unga zarba uchadi!"]];
const winTalk=r=>r===13?[['changit',"Yutding... Bilasanmi, meni bobong yasagan. Keyin omborda unutib qoldirgan."],['me',"Shuning uchun ranglarni yig'dingmi? Yolg'iz bo'lmaslik uchunmi?"],['changit',"Ha. Ranglar bilan hamma yoq quvnoq edi..."],['me',"Ranglarni qaytar, biz bilan yuguraver. Do'st bo'lamiz!"],['poshna',"Changyutgich do'stim yo'q edi. Endi paypoqlar ham toza bo'ladi!"]]
 :[['boss',"Voy, simlarim! Bo'ldi, taslimman. Ranglaringni ol."],['poshna',`Qara! ${REG[r].n} yana rang-barang!`]];
// ===== Savollar =====
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const COL=[['Qizil','#e8304a'],["Ko'k",'#1c6fe0'],['Yashil','#21a557'],['Sariq','#ffcb1f'],['Binafsha','#8a3fe0']];
const SHP={c:'<circle cx="30" cy="30" r="25"/>',s:'<rect x="6" y="6" width="48" height="48" rx="3"/>',t:'<path d="M30 4l27 50H3z"/>',y:'<path d="M30 3l8 17 19 3-14 13 3.500 19L30 46l-16.500 9L17 36 3 23l19-3z"/>'};
const SHN={c:'Doira',s:'Kvadrat',t:'Uchburchak',y:'Yulduz'};
const shp=(k,c='#e8304a')=>`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 60 60"><g fill="${c}">${SHP[k]}</g></svg>`;
const APP='<circle cx="15" cy="19" r="12" fill="#e8304a"/><path d="M15 8q1-5 5-6" stroke="#5b2d0c" stroke-width="2.500" fill="none"/><path d="M17 7q7-6 10 0-6 4-10 0z" fill="#21a557"/>';
const apples=n=>`<svg viewBox="0 0 ${Math.min(n,5)*32} ${n>5?64:32}" style="height:${n>5?84:52}px">${[...Array(n)].map((_,i)=>`<g transform="translate(${i%5*32} ${(i/5|0)*32})">${APP}</g>`).join('')}</svg>`;
const EN=[['olma','apple'],['kitob','book'],['suv','water'],['it','dog'],['mushuk','cat'],['quyosh','sun'],['uy','house'],['maktab','school'],['non','bread'],['qizil','red'],["ko'k",'blue'],["do'st",'friend'],['gul','flower'],['bola','child']];
const WORDS=['KITOB','OLMA','MAKTAB','QUYOSH','DAFTAR','UZUM','TARVUZ','BOZOR','QOVUN','BAHOR','OSMON','QALAM'];
// Yetishmagan harf: boshqa haqiqiy so'z chiqadigan variantlar berilmaydi (UZUN, UZUK, O'RMON...)
const REALW=['UZUN','UZUK','UZUR','UZUB','ORMON','OLTA','OLMI','OLMO','OLMOS','OTMA','OSMA','BOLOR','BOTOR','BAKOR','NAHOR','QALAB','QALAN','QALAS','BOZOK','DAFTAK','TARVUS','OSMAN','KITOK'];
const num=(ans,min=0)=>{const s=new Set([ans]);for(let i=0;s.size<3;i++){const v=ans+pick(i>20?[3,4,5]:[-2,-1,1,2,ans>20?10:3]);if(v>=min)s.add(v)}return mk([...s].map(v=>({t:String(v)})))};
const mk=o=>{const a=o[0],s=shuf(o);return{opts:s,ok:s.indexOf(a)}};
let lastQ='';
function question(age,skill){for(let i=0;i<20;i++){const q=make(age,skill);if(q.id!==lastQ){lastQ=q.id;return q}}return make(age,skill)}
function make(age,k){
 const F=typeof TH!=='undefined'&&TH.f;if(age>0&&F&&Math.random()<.27){const f=pick(F);return{p:'Viloyat savoli',b:f[0],s:'',long:1,...mk(f.slice(1).map(t=>({t}))),say:f[1],id:f[0]}} // k: 0..3 bolaning natijasiga qarab o'zgaradi
 const out=(p,b,o,say,s='')=>({p,b,s,...o,say,id:p+b+s});
 if(age===0)switch(R(0,3)){
  case 0:{const n=R(1,4+k*2);return out('Nechta olma?','',num(n,1),n+' ta olma',apples(n))}
  case 1:{const c=shuf(COL).slice(0,3);return out(c[0][0]+' rangni top','',mk(c.map(x=>({c:x[1]}))),c[0][0],shp('c',c[0][1]))}
  case 2:{const c=shuf(Object.keys(SHP)).slice(0,3);return out(SHN[c[0]]+'ni top','',mk(c.map(x=>({s:x}))),SHN[c[0]],shp(c[0]))}
  default:{const a=R(1,2+k),b=R(1,2+k);return out("Qo'shib ko'r",`${a} + ${b} = ?`,num(a+b,1),`${a} + ${b} = ${a+b}`)}}
 if(age===1)switch(R(0,3)){
  case 0:{const a=R(3,9+k*8),b=R(2,9+k*5);return out('Nechchi?',`${a} + ${b} = ?`,num(a+b),`${a} + ${b} = ${a+b}`)}
  case 1:{const b=R(2,8+k*4),a=b+R(1,9+k*6);return out('Nechchi?',`${a} − ${b} = ?`,num(a-b),`${a} − ${b} = ${a-b}`)}
  case 2:{const w=pick(WORDS),i=R(1,w.length-1),L=w[i],o=shuf([...'AOUIEBKMRSTN'].filter(x=>x!==L&&!REALW.includes(w.slice(0,i)+x+w.slice(i+1)))).slice(0,2);return out('Qaysi harf yetishmayapti?',w.slice(0,i)+' _ '+w.slice(i+1),mk([L,...o].map(t=>({t}))),w)}
  default:{const s=pick([2,3,5,10]),a=s*R(1,3+k),v=a+3*s;return out('Keyingisi qaysi?',`${a}, ${a+s}, ${a+2*s}, ?`,num(v),`Keyingisi ${v}`)}}
 switch(R(0,4)){
  case 0:case 1:{const a=R(3,6+k),b=R(3,9);return out('Nechchi?',`${a} × ${b} = ?`,mk([a*b,a*(b+1),(a-1)*b===a*(b+1)?a*b+1:(a-1)*b].map(t=>({t:String(t)}))),`${a} × ${b} = ${a*b}`)}
  case 2:{const b=R(2,6+k),v=R(3,9);return out('Nechchi?',`${b*v} : ${b} = ?`,num(v,1),`${b*v} : ${b} = ${v}`)}
  case 3:{const w=shuf(EN).slice(0,3);return out('Inglizchasi qaysi?',w[0][0],mk(w.map(x=>({t:x[1]}))),`${w[0][0]} = ${w[0][1]}`)}
  default:{const a=R(1,4),m=R(2,3);if(R(0,1)){const v=a*m*m*m;return out('Keyingisi qaysi?',`${a}, ${a*m}, ${a*m*m}, ?`,mk([v,v+a*m,v-(a===1&&m===2?2:a)].map(t=>({t:String(t)}))),`${a*m*m} × ${m} = ${v}`)}const v=a+1+2+3+4;return out('Keyingisi qaysi?',`${a}, ${a+1}, ${a+3}, ${a+6}, ?`,num(v),`Keyingisi ${v}`)}}
}
