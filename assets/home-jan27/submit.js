window.janSeat = /^#p[1-4]$/.test(location.hash) ? location.hash.slice(1) : 'p1';
// Время занятия от входа до сдачи. Работа в тетради входит в текущий заход.
(() => {
  const gap = 2 * 60 * 60 * 1000;
  const reopen = 60 * 1000;
  const key = 'ss:home-time:j27:' + window.janSeat + ':' + location.pathname.replace(/(?:index\.html)?\/?$/, '/');
  let state;
  let submission;

  function read() {
    try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; }
  }

  function store() {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch (_) {}
  }

  function newAttempt() {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    const id = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    return {id, ms: 0, visits: 0, start: null, last: null, end: null, submitted: null};
  }

  function close(end) {
    if (state.start === null) return;
    state.ms += Math.max(0, end - state.start);
    state.end = end;
    state.start = state.last = null;
  }

  function start(now) {
    if (state.end === null || now < state.end || now - state.end > reopen) state.visits += 1;
    state.start = state.last = now;
  }

  function update(now, leaving = false) {
    const saved = read();
    if (saved && state?.id === saved.id) state = saved;
    if (!state) state = saved || newAttempt();
    if (state.submitted) return;
    if (state.start !== null && (now < state.last || now - state.last >= gap)) close(state.last);
    if (leaving) close(now);
    else if (state.start === null) start(now);
    else state.last = now;
    store();
  }

  function prepare() {
    if (submission) return submission;
    update(Date.now());
    if (!state.submitted) {
      close(state.last);
      state.submitted = {id: state.id, seconds: Math.floor(state.ms / 1000), visits: state.visits};
      store();
    }
    submission = state.submitted;
    return submission;
  }

  async function send(input, init) {
    const data = prepare();
    const url = new URL(input, location.href);
    url.searchParams.set('hti', data.id);
    if (data.seconds > 0 && data.seconds <= 43200 && data.visits>0 && data.visits<=50) {
      url.searchParams.set('hts', String(data.seconds));
      url.searchParams.set('htn', String(data.visits));
    }
    const response = await fetch(url.href, init);
    const accepted = response.ok && await response.clone().json().then((result) => result?.ok === true, () => false);
    if (accepted && state?.id === data.id) {
      // Первый успешный ответ завершает попытку, даже если запасной адрес
      // ещё отвечает. При сетевой ошибке повтор уходит с тем же замером.
      try { if (read()?.id === data.id) localStorage.removeItem(key); } catch (_) {}
      state = null;
      submission = null;
    }
    return response;
  }

  window.HomeLessonTime = {send};
  update(Date.now());
  for (const type of ['pointerdown', 'keydown', 'play']) {
    document.addEventListener(type, () => {
      update(Date.now());
    }, true);
  }
  window.addEventListener('pagehide', () => { if (state) update(Date.now(), true); });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted && state) update(Date.now());
  });
})();

/* Only the completed lesson can open this control. The receipt contains no pupil name. */
(() => {
  const endpoints=["https://d5d6o4mldv5m1nj5hvih.6brbn2wz.apigw.yandexcloud.net", "https://ss-bb.o-sintsova.workers.dev"];
  const meta=document.querySelector('meta[name="school-lesson"]');
  const code=meta.content,count=Number(meta.dataset.steps);
  const receipt='ss:j27:receipt:'+code+':'+window.janSeat;
  let pending=false,sent=false;
  function received(){
    try{return sent||localStorage.getItem(receipt)==='ok'}catch{return sent}
  }
  const nameRule=/^[А-Яа-яЁёA-Za-z]+(?:[-'’][А-Яа-яЁёA-Za-z]+)*(?: [А-Яа-яЁёA-Za-z]+(?:[-'’][А-Яа-яЁёA-Za-z]+)*){1,2}$/;
  const numbers=(a,max)=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<=max);
  function data(current){
    if(!current||current.steps!==count||!Number.isInteger(current.last)||current.last<0||current.last>3||!numbers(current.miss,2)||!numbers(current.help,10))return null;
    const {last,miss,help}=current;
    return {first:3-miss.length,last,miss,help:help.slice(0,5)};
  }
  function mount(node,read){
    if(!node)return;
    node.replaceChildren();
    const grade=data(read());
    if(!grade)return;
    node.className='j27-final';
    node.innerHTML='<label>Имя и фамилия ребёнка<input type="text" maxlength="60" autocomplete="off" placeholder="Имя Фамилия" autocapitalize="words"></label><button type="button">Я сделал!</button><p role="status" aria-live="polite"></p>';
    const input=node.querySelector('input'),button=node.querySelector('button'),message=node.querySelector('p');
    const show=()=>{
      if(received()){
        node.replaceChildren(message);
        message.textContent='✓ Результат отправлен учителю.';
        return;
      }
      input.disabled=button.disabled=pending;
      message.textContent=pending?'Отправляем…':'Учитель увидит пройденные шаги и результаты мини-теста.';
    };
    show();
    const send=async()=>{
      if(received())return;
      const name=input.value.trim().replace(/\s+/g,' ');
      const result=data(read());
      if(!node.isConnected||!result||name.length>60||!nameRule.test(name)){
        throw new Error('name');
      }
      const q=new URLSearchParams({l:code,n:name,s:String(count),m:String(count),d:'1'.repeat(count),e:'J27:'+JSON.stringify(result)});
      for(const host of endpoints){
        const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
        try{
          const r=await window.HomeLessonTime.send(host+'/home-done?'+q,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal});
          if(r.status===400||r.status===403||r.status===409)break;
          if(r.ok&&(await r.json()).ok===true){
            sent=true;
            try{localStorage.setItem(receipt,'ok')}catch{}
            input.value='';
            return;
          }
        }catch{}finally{clearTimeout(timer)}
      }
      throw new Error('network');
    };
    button.onclick=async()=>{
      if(pending||received()){show();return}
      pending=true;show();
      let error;
      try{
        if(navigator.locks)await navigator.locks.request(receipt,send);
        else await send();
      }catch(e){error=e}
      pending=false;show();
      if(error&&!received()){
        message.textContent=error.message==='name'?'Впиши имя и фамилию через пробел.':'Нет подтверждения. Проверь интернет и попробуй ещё раз.';
        if(error.message==='name')input.focus();
      }
      const visible=document.querySelector('.j27-final');
      if(visible&&visible!==node&&received()){visible.textContent='✓ Результат отправлен учителю.'}
    };
    input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();button.click()}};
  }
  window.SchoolFinish={mount};
})();
