(() => {
 'use strict';
 const cfg = document.currentScript.dataset;
 if ('recheck' in cfg) {
   document.getElementById('j27-recheck').onclick = () => location.pathname.endsWith('/practice.html')
     ? location.replace('./' + location.hash) : location.reload();
   return;
 }
 const status = document.getElementById('notice');
 const controls = document.getElementById('controls');
 const retry = document.getElementById('retry');
 const trigger = document.getElementById('basic');
 function info(text) {
   status.textContent = text;
   controls.hidden = false;
   trigger.hidden = !cfg.basic;
 }
 retry.onclick = () => location.reload();
 // Only immutable HTML from the school's checked build. The digest is part of the static shell.
 async function show(response, digest) {
   if (response.status !== 200 || !/^[0-9a-f]{64}$/.test(digest)) throw Error();
   const bytes = await response.arrayBuffer();
   const fingerprint = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
   const hex = Array.from(fingerprint, n => n.toString(16).padStart(2, '0')).join('');
   if (hex !== digest) throw Error();
   const html = new TextDecoder('utf-8', {fatal:true}).decode(bytes);
   document.open();
   document.write(html);
   document.close();
 }
 async function basic() {
   if (!cfg.basic) return;
   try {
     await show(await fetch('./practice.html', {redirect:'error',cache:'no-store'}), cfg.basic);
   } catch {
     info('Не получилось открыть задания. Проверь интернет и попробуй ещё раз.');
   }
 }
 trigger.onclick = basic;
 const api = 'https://dnevnik.speakandsmile.ru/d/j27/';
 const options = () => ({credentials:'include',cache:'no-store',redirect:'error',
   referrerPolicy:'no-referrer',signal:AbortSignal.timeout?.(18000)});
 const ask = 'Открой ссылку целиком из домашнего задания. Если урок не откроется, попроси учителя прислать ссылку ещё раз.';
 async function enter() {
   // Only the school server sees the code from the fragment, never the static host or the hand-in.
   const signed = location.hash.startsWith('#j');
   try {
     if (signed) {
       const match = /^#j([0-9a-f]{48})(?:-(p[1-4]))?$/.exec(location.hash);
       const code = /^([a-z0-9-]{1,48})\/main\.bin$/.exec(cfg.resource);
       if (!match || !code) return info(ask);
       const ticket = await fetch(api+'pass/'+code[1], {...options(),method:'POST',
         headers:{'Content-Type':'text/plain'},body:match[1]});
       if (ticket.status !== 204) {
         if(ticket.status>=500)throw Error();
         return info(ask);
       }
       history.replaceState(null,'',location.pathname+location.search+(match[2]?'#'+match[2]:''));
     }
     const response = await fetch(api+cfg.resource,options());
     if (response.status === 401 || response.status === 403) {
       if (!signed && cfg.basic) return basic();
       return info(ask);
     }
     await show(response,cfg.digest);
   } catch {
     info('Не удалось загрузить урок. Проверь интернет и попробуй ещё раз.');
   }
 }
 enter();
})();
