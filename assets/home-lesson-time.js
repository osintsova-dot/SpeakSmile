// Время занятия от входа до сдачи. Работа в тетради входит в текущий заход.
(() => {
  const gap = 2 * 60 * 60 * 1000;
  const reopen = 60 * 1000;
  const key = 'ss:home-time:v1:' + location.pathname.replace(/(?:index\.html)?\/?$/, '/');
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
    if (data.seconds > 0) {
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
