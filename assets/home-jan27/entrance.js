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
 const page = location.origin + location.pathname;
 const primary = /^[a-z0-9-]{1,48}\/main\.bin$/.test(cfg.resource);
 const pattern = /^#j([0-9a-f]{48})(?:-(p[1-4]))?$/;
 const ask = 'Для входа нужна полная ссылка. Скопируйте её долгим нажатием прямо в сообщении школы и вставьте ниже. В адресной строке открытого урока код уже скрыт.';
 function offer(parent, url) {
   const box = document.createElement('div');
   box.style.cssText = 'display:block;width:100%;text-align:center;padding:6px;box-sizing:border-box;position:relative';
   const root = box.attachShadow({mode:'closed'});
   const button = document.createElement('button');
   button.type = 'button';
   button.style.cssText = 'max-width:100%;padding:10px 14px;min-height:44px;font:600 15px/1.3 system-ui;background:#f3efff;color:#512aa6;border:1px solid #d6cbff;border-radius:16px;cursor:pointer';
   button.textContent = 'Скопировать ссылку для ребёнка';
   button.setAttribute('aria-live','polite');
   button.onclick = async e => {
     if (!e.isTrusted) return;
     try {
       await navigator.clipboard.writeText(url);
       button.textContent = '✓ Ссылка скопирована';
     } catch {
       if (navigator.share) {
         try { await navigator.share({url}); return; } catch (err) { if(err.name==='AbortError')return; }
       }
       window.prompt('Скопируйте полную ссылку для ребёнка',url);
     }
   };
   root.append(button);
   parent.prepend(box);
 }
 function recover(text) {
   if (!primary) return info('Открой задание из основного урока.');
   info(text);
   if (controls.querySelector('input')) return;
   const field = document.createElement('input');
   field.type='password';
   field.autocomplete='off';
   field.placeholder='Вставьте полную ссылку';
   field.setAttribute('aria-label',field.placeholder);
   field.style.cssText='width:100%;min-height:48px;font:inherit;border:1px solid #8972cc;border-radius:12px;padding:10px';
   const open = document.createElement('button');
   open.type='button';
   open.textContent='Открыть урок по ссылке';
   open.style.cssText='background:#5a35b4;color:white';
   open.onclick=()=>{
     const value=field.value.trim();
     field.value='';
     const fragment=value.slice(page.length);
     if (!value.startsWith(page) || !pattern.test(fragment)) {
       status.textContent='Нужна полная ссылка именно на этот урок, включая всё после знака #. Попросите переслать исходное сообщение школы.';
       return;
     }
     controls.hidden=true;
     status.textContent='Открываем урок…';
     enter(fragment);
   };
   field.onkeydown=e=>{if(e.key==='Enter')open.click();};
   controls.prepend(field,open);
 }
 async function enter(fragment=location.hash) {
   const signed = fragment.startsWith('#j');
   let verified='';
   try {
     if (signed) {
       const match = pattern.exec(fragment);
       const code = /^([a-z0-9-]{1,48})\/main\.bin$/.exec(cfg.resource);
       if (!match || !code) return recover(ask);
       const ticket = await fetch(api+'pass/'+code[1], {...options(),method:'POST',
         headers:{'Content-Type':'text/plain'},body:match[1]});
       if (ticket.status !== 204) {
         if(ticket.status>=500)throw Error();
         return recover(ask);
       }
       verified=page+fragment;
       history.replaceState(null,'',location.pathname+location.search+(match[2]?'#'+match[2]:''));
     }
     const response = await fetch(api+cfg.resource,options());
     if (response.status === 401 || response.status === 403) {
       if (verified) {
         info('Браузер не сохранил доступ. Скопируйте ссылку и откройте её в Safari или Chrome.');
         offer(controls,verified);
         return;
       }
       if (!signed && cfg.basic) return basic();
       return recover(ask);
     }
     await show(response,cfg.digest);
     if (verified) offer(document.body,verified);
   } catch {
     info('Не удалось загрузить урок. Проверь интернет и попробуй ещё раз.');
     if (verified) offer(controls,verified);
   }
 }
 enter();
})();
