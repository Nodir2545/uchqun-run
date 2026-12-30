// Telegram Mini App ulanishi. Telegramdan tashqarida hech narsa qilmaydi.
const TG={w:null,badge:/netlify\.app$/.test(location.hostname)||window.BADGE?66:0, // Netlify bepul tarif yozuvi uchun pastdan joy
 cloud:null,
 ok:v=>TG.w&&TG.w.isVersionAtLeast(v),
 hap(k){try{if(TG.ok('6.1'))k==='win'?TG.w.HapticFeedback.notificationOccurred('success'):TG.w.HapticFeedback.impactOccurred(k)}catch(e){}},
 inset(){const s=TG.w.safeAreaInset||{},c=TG.w.contentSafeAreaInset||{},r=document.documentElement.style,t=(s.top||0)+(c.top||0);let b=(s.bottom||0)+(c.bottom||0);t?r.setProperty('--top',t+'px'):r.removeProperty('--top');b=Math.max(b,TG.badge);b?r.setProperty('--foot',b+'px'):r.removeProperty('--foot')},
 put(k,s){if(TG.cloud&&s.length<=4096)TG.cloud.setItem(k,s,()=>{})},
 get:k=>new Promise(ok=>{if(!TG.cloud)return ok(null);setTimeout(()=>ok(null),2500);try{TG.cloud.getItem(k,(e,v)=>ok(e?null:v||null))}catch(e){ok(null)}})};
if(TG.badge){document.documentElement.style.setProperty('--foot',TG.badge+'px');document.documentElement.classList.add('bdg')}
const tgReady=(/tgWebApp/.test(location.hash)||window.TelegramWebviewProxy)?new Promise(ok=>{
 const s=document.createElement('script');s.src=window.TG_SDK||'https://telegram.org/js/telegram-web-app.js';s.onerror=()=>ok();setTimeout(ok,5000);
 s.onload=()=>{try{const w=TG.w=window.Telegram.WebApp;w.ready();w.expand();if(TG.ok('6.1')){w.setHeaderColor(TG.ok('6.9')?'#071638':'secondary_bg_color');w.setBackgroundColor('#071638')}
  if(TG.ok('7.7'))w.disableVerticalSwipes();   // pastga surish o'yinni yopib qo'ymasin
  if(TG.ok('6.9'))TG.cloud=w.CloudStorage;if(TG.ok('8.0')){TG.inset();w.onEvent('safeAreaChanged',TG.inset);w.onEvent('contentSafeAreaChanged',TG.inset)}}catch(e){console.log('tg',e)}ok()};
 document.head.append(s)}):Promise.resolve();
