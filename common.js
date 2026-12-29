const API='https://script.google.com/macros/s/AKfycbzB-cSBzeJSH7t3jlxsLErKYRAO4Sas3uuhi5vZ-kaiDIzYe_r3JlM82QqUTA_wsktJiQ/exec';
const KEY=(/[#&]k=([0-9a-f]+)/.exec(location.hash)||[])[1]||'';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s??'').replace(/[\u0591-\u05C7]/g,'').replace(/[׳’`']/g,"'").replace(/[״”“"]/g,'"').replace(/קרית/g,'קריית').replace(/\s+/g,' ').trim().toLowerCase();
const digits=s=>String(s??'').replace(/\D/g,'');
const byName=(a,b)=>(a.first+' '+a.last).localeCompare(b.first+' '+b.last,'he');
const hit=(r,q)=>{q=norm(q);if(!q)return true;const d=digits(q);if(d.length>2&&digits(r.phone).includes(d))return true;const t=norm([r.first,r.last,r.city,r.job].join(' '));return q.split(' ').every(w=>t.includes(w))};
const group=j=>{j=norm(j);if(!j)return'';if(/^לא מתחום החינוך/.test(j))return'לא מתחום החינוך';if(/קלינא|הפרעות בתקשורת/.test(j))return'קלינאיות תקשורת';if(/ריפוי בעיסוק|מרפאה בעיסוק/.test(j))return'מרפאות בעיסוק';if(/גננת|מנהלת גן/.test(j))return'גננות';if(/מורה|מורת|מחנכת/.test(j))return'מורות';return'מקצוע אחר'};
async function load(){const r=await fetch(API+'?key='+encodeURIComponent(KEY)+'&t='+Date.now(),{credentials:'omit'});const j=await r.json();if(!j.ok)throw new Error(j.error);j.rows.sort(byName);return j}
async function send(b){const r=await fetch(API,{method:'POST',credentials:'omit',body:JSON.stringify({key:KEY,...b})});return r.json()}
