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
 async function enter() {
   try {
     const response = await fetch('https://dnevnik.speakandsmile.ru/d/j27/' + cfg.resource,
       {credentials:'include',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout?.(18000)});
     if (response.status === 401 || response.status === 403) {
       if (cfg.basic) return basic();
       info(response.status === 401
          ? 'Войди в Дневник как ученик. Затем вернись сюда и нажми «Проверить доступ». Если у тебя ещё нет входа, обратись к учителю.'
          : 'Проверь, что ты вошёл как ученик и открыл ссылку из домашнего задания своей группы. Если всё верно, попроси учителя проверить доступ.');
       return;
     }
     await show(response,cfg.digest);
   } catch {
     info('Не удалось загрузить урок. Проверь интернет и попробуй ещё раз.');
   }
 }
 enter();
})();
