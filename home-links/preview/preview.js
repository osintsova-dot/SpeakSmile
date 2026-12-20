(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const manifest=JSON.parse($('manifest').textContent);
  const params=new URLSearchParams(location.search);
  const code=params.get('lesson'), part=params.get('part')||'main.bin';
  const entry=manifest.find(row=>row.code===code);
  const item=entry?.files.find(file=>file.name===part);
  const prefix='https://dnevnik.speakandsmile.ru/d/j27/';
  const base='/home-links/preview/?lesson=';
  const url=alias=>base+entry.code+(alias==='main.bin'?'':'&part='+alias);
  function returnURL(){
    const base='/home-links/';
    try{
      const data=JSON.parse(sessionStorage.getItem('ss:catalog:return'));
      if(data && data.lesson===code && typeof data.hash==='string' && data.hash.length<160 &&
         /^(?:#[a-z0-9/-]*)?$/.test(data.hash) && Number.isFinite(data.at) &&
         data.at<=Date.now() && Date.now()-data.at<7200000) return base+data.hash;
    }catch{}
    return base+'#jan27';
  }
  let busy=false, waiting=false;
  function notice(text,login=false,retry=true){
    $('notice').textContent=text;
    $('sign').hidden=!login;
    $('retry').hidden=!retry;
    waiting=login;
  }
  function only(s,needle,to){
    const p=s.indexOf(needle);
    if(p===-1||s.indexOf(needle,p+needle.length)!==-1)throw Error('format');
    return s.slice(0,p)+to+s.slice(p+needle.length);
  }
  function prepare(s){
    // Transform only a byte-verified, fixed school document. No URL input enters the document.
    if(part==='main.bin'){
      s=only(s,'<script src="/assets/home-jan27/submit.js"></script>','<script src="/home-links/preview/mode.js"></script>');
      s=s.replace('/assets/home-jan27/lesson.js?v=books1','/home-links/preview/lesson.js');
      s=s.replaceAll('localStorage.','window.previewStore.');
      s=s.replace(/connect-src https:[^";]+/g,"connect-src 'none'");
      s=s.replace('Заверши все шаги и отправь результат учителю.','Можно пройти все шаги без отправки результата.');
      s=s.replace('На финише впишите имя и фамилию ребёнка и нажмите «Я сделал!».','Результат останется в просмотре.');
      for(const file of entry.files){
        if(file.extra)s=s.replaceAll(file.extra,url(file.name));
      }
    }else{
      s=s.replaceAll('href="'+entry.home+'"','href="'+url('main.bin')+'"');
      for(const file of entry.files){
        if(file.name.endsWith('-trainer.bin'))s=s.replaceAll('href="trainer.html"','href="'+url(file.name)+'"');
      }
      s=s.replaceAll('target="_blank"','target="_self"');
      s=s.replace('and «Я сделал(а)»: the score goes to your teacher.','Your score stays in this preview.');
    }
    s=s.replaceAll(prefix,prefix+'preview/');
    if(!s.includes("connect-src 'none'")||/submit\.js|localStorage\.|\/home-done|\/assets\/home-jan27\/extras\//.test(s))throw Error('unexpected content');
    const strip='<div id="ownerNote" style="position:relative;display:flex;align-items:center;justify-content:center;gap:6px 14px;flex-wrap:wrap;padding:6px 8px;line-height:1.35;background:#eee7ff;color:#492887;font:600 12px/1.4 system-ui;text-align:center"><a id="returnCatalog" style="display:inline-flex;align-items:center;min-height:38px;color:inherit;text-decoration:underline" href="'+returnURL()+'">← К каталогу</a><span>Просмотр · без сдачи в журнал</span></div>';
    return s.replace(/<body(?: class=(?:kids|teen))?>/,tag=>tag+strip);
  }
  async function load(){
    if(busy)return;
    busy=true;
    notice('Открываем урок…',false,false);
    try{
      const res=await fetch(prefix+'preview/'+entry.code+'/'+item.name,{
        credentials:'include',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
        signal:AbortSignal.timeout?.(20000)
      });
      if(res.status===401){
        notice('Войдите в каталог один раз на этом устройстве. После входа урок откроется здесь.',true,false);
        return;
      }
      if(res.status===403){
        notice('Просмотр доступен сотрудникам школы. Проверьте, под какой учётной записью открыт Дневник на этом устройстве.');
        return;
      }
      if(res.status!==200)throw Error('unavailable');
      const bytes=await res.arrayBuffer();
      const sum=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
      if(Array.from(sum,b=>b.toString(16).padStart(2,'0')).join('')!==item.hash)throw Error('version');
      const html=prepare(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
      document.open();
      document.write(html);
      document.close();
    }catch{
      if($('notice'))notice('Не удалось открыть просмотр. Проверьте подключение и повторите попытку.');
    }finally{busy=false}
  }
  if(!item||params.getAll('lesson').length!==1||params.getAll('part').length>1){
    notice('Выберите урок в каталоге и нажмите «Просмотр».',false,false);
    return;
  }
  $('back').href=returnURL();
  $('name').textContent=entry.title;
  $('sign').onclick=()=>{
    if(!window.SSCatalogConnect){location.reload();return}
    window.SSCatalogConnect.open(load);
  };
  $('retry').onclick=load;
  const resume=()=>{if(waiting&&!document.hidden&&!$('catalogConnect'))load()};
  document.addEventListener('visibilitychange',resume);
  window.addEventListener('focus',resume);
  load();
})();
