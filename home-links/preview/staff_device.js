/* Password entry runs only inside the school's isolated frame. */
(() => {
  'use strict';
  const origin='https://dnevnik.speakandsmile.ru';
  function open(onSuccess){
    if(window.top!==window){
      alert('Откройте каталог в отдельном окне, чтобы войти.');
      return;
    }
    if(document.getElementById('catalogConnect'))return;
    const dialog=document.createElement('dialog');
    dialog.id='catalogConnect';
    dialog.setAttribute('aria-labelledby','connectTitle');
    const style=document.createElement('style');
    style.textContent=`
      #catalogConnect{position:fixed;inset:0;box-sizing:border-box;width:min(410px,calc(100vw - 20px));max-width:none;max-height:calc(100vh - 26px);max-height:calc(100dvh - 26px);margin:auto;padding:0;overflow:auto;overscroll-behavior:contain;border:0;border-radius:20px;box-shadow:0 12px 64px #1c103040;color:#2a2140;background:#fff;font-family:system-ui,sans-serif}
      #catalogConnect::backdrop{background:rgba(30,18,53,.54)}
      #catalogConnect>div{display:flex;align-items:center;justify-content:space-between;padding:12px 12px 12px 18px}
      #connectTitle{font:800 21px/1.26 system-ui,sans-serif;margin:0;color:#2a2140}
      #catalogConnectClose{display:grid;place-items:center;flex:none;width:44px;height:44px;padding:0;border:none;background:#f2ecff;color:#522599;font:500 27px/1 system-ui,sans-serif;border-radius:50%;cursor:pointer}
      #catalogConnect iframe{width:calc(100% - 36px);height:308px;display:block;border:0;margin:0 18px 10px}
    `;
    const head=document.createElement('div');
    const title=document.createElement('h2');
    title.id='connectTitle';
    title.textContent='Вход в каталог';
    const close=document.createElement('button');
    close.id='catalogConnectClose';
    close.type='button';
    close.textContent='×';
    close.setAttribute('aria-label','Закрыть окно входа');
    head.append(title,close);
    const frame=document.createElement('iframe');
    frame.title='Вход сотрудника Speak & Smile';
    frame.referrerPolicy='no-referrer';
    frame.src=origin+'/d/j27/connect';
    function remove(){
      window.removeEventListener('message',receive);
      window.removeEventListener('pagehide',remove);
      if(dialog.open)dialog.close();
      dialog.remove();
    }
    function receive(event){
      if(!dialog.open || !frame.contentWindow || event.origin!==origin ||
         event.source!==frame.contentWindow || event.data?.type!=='ss-catalog-connected')return;
      remove();
      onSuccess();
    }
    close.addEventListener('click',remove);
    dialog.addEventListener('close',remove,{once:true});
    dialog.addEventListener('click',e=>{if(e.target===dialog)remove()});
    dialog.append(style,head,frame);
    document.body.append(dialog);
    window.addEventListener('message',receive);
    window.addEventListener('pagehide',remove);
    dialog.showModal();
  }
  window.SSCatalogConnect=Object.freeze({open});
})();
