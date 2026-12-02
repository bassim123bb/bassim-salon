// Generated from salons/bassim-salon/salon.json — do not edit, run build-salon again.
window.SALON={"name":"Bassim Salon","slug":"bassim-salon","publicUrl":"https://bassim123bb.github.io/bassim-salon","lang":"nl","ownerLang":"ar","api":"https://oubesueywvaiqfvoahgp.supabase.co/functions/v1/api","key":"sb_publishable_OloESKgA9qf5WvCASDA_Wg_Cdd28B8i","colors":{"accent":"#e8b04a","background":"#0f1115"}};
window.sfetch=(u,o)=>{o=o||{};const h=Object.assign({},o.headers||{});if(SALON.key)h.apikey=SALON.key;return fetch(u,Object.assign({},o,{headers:h}))};
(function(){const r=document.documentElement.style,c=SALON.colors||{};if(c.accent)r.setProperty('--ac',c.accent);if(c.background)r.setProperty('--bg',c.background)})();
// Inside the Android app, links to other sites (wa.me, the salon page) open in WhatsApp / the browser.
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||!window.Capacitor)return;let u;try{u=new URL(a.href,location.href)}catch(x){return}if(u.origin===location.origin)return;e.preventDefault();location.href=u.href},true);
