'use strict';

const { scenes, daily } = window.Canteen;
const lesson = document.getElementById('lesson');
const tabs = document.getElementById('tabs');
const lines = scenes.flatMap(scene => scene.lines);
const audioBase = '../canteen/audio/';
let playing;
const byId = id => document.getElementById(id);
const escape = text => String(text).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);
const shuffle = list => {
  const values = [...list];
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
};
function stopAudio() {
  playing?.pause();
  window.speechSynthesis?.cancel();
}
async function speak(zh, file, onEnd) {
  stopAudio();
  if (file) {
    const audio = playing = new Audio(file);
    try {
      if (onEnd) audio.onended = onEnd;
      await audio.play();
      return;
    } catch {
      if (playing !== audio) return;
    }
  }
  if (!window.speechSynthesis) return;
  const voice = new SpeechSynthesisUtterance(zh);
  voice.lang = 'zh-CN';
  voice.rate = 0.85;
  if (onEnd) voice.onend = onEnd;
  window.speechSynthesis.speak(voice);
}
function openSection(key) {
  stopAudio();
  for (const button of tabs.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.section === key));
  }
  for (const panel of lesson.querySelectorAll('section[data-panel]')) {
    panel.hidden = panel.dataset.panel !== key;
  }
}
function setup(sections) {
  tabs.innerHTML = sections.map(([key, title]) =>
    `<button data-section="${key}" aria-pressed="false">${title}</button>`
  ).join('');
  lesson.innerHTML = sections.map(([key, title, content]) =>
    `<section data-panel="${key}" hidden><h2>${title}</h2>${content}</section>`
  ).join('');
  tabs.addEventListener('click', event => {
    const button = event.target.closest('[data-section]');
    if (button) openSection(button.dataset.section);
  });
  openSection(sections[0][0]);
}
const sayLine = line => speak(line.zh, audioBase + line.id + '.mp3');
const questions = [
  ['Кто проголодался?', ['Мэймэй', 'Сяо Лун', 'Сяо Мин'], 1],
  ['Что взяла Мэймэй?', ['Рис', 'Лапшу', 'Яблоко'], 0],
  ['Что взял Сяо Мин?', ['Пельмени', 'Яблоко', 'Лапшу'], 2],
  ['В столовой были пельмени?', ['Да', 'Нет'], 1],
  ['Что повариха дала Сяо Луну?', ['Рис', 'Красное яблоко', 'Сок'], 1],
];
const tones = [['午','wǔ',3],['饭','fàn',4],['要','yào',4],['米','mǐ',3],['面','miàn',4],
  ['饺','jiǎo',3],['吃','chī',1],['饿','è',4],['堂','táng',2],['谢','xiè',4],['客','kè',4]];
const menu = [
  ['rice','米饭','mǐfàn','рис'],['noodles','面条','miàntiáo','лапша'],
  ['dumplings','饺子','jiǎozi','пельмени'],['apple','苹果','píngguǒ','яблоко'],
  ['water','水','shuǐ','вода'],['juice','果汁','guǒzhī','сок'],
];
const words = [...menu.map(([, zh, py]) => [zh, py]),
  ['我要','wǒ yào'],['有','yǒu'],['没有','méiyǒu'],['好吃','hǎochī'],
  ['谢谢','xièxie'],['不客气','bú kèqi']];
function lesson19() {
  const story = scenes.map(scene => `<h3>${escape(scene.title)}</h3><div class="rows">${scene.lines.map(line =>
    `<button class="line" data-line="${line.id}"><small>${escape(line.speaker)}</small><span class="zh" lang="zh">${escape(line.zh)}</span><small>${escape(line.py)} · ${escape(line.ru)}</small></button>`
  ).join('')}</div>`).join('');
  const quiz = questions.map(([question, answers], i) =>
    `<fieldset><legend>${escape(question)}</legend><div class="choices">${answers.map((answer, j) =>
      `<button data-question="${i}" data-answer="${j}">${escape(answer)}</button>`).join('')}</div><p class="status" id="answer-${i}" aria-live="polite"></p></fieldset>`
  ).join('');
  setup([
    ['story','Серия по репликам','<p>Нажми на реплику, послушай и повтори.</p>' + story],
    ['quiz','Что произошло?',quiz],
    ['tones','Тоны','<p>Послушай слог и выбери тон.</p><div id="tone-round"></div>'],
    ['match','Иероглиф и пиньинь','<p>Выбери иероглиф или фразу, затем найди пиньинь.</p><div id="match-round"></div>'],
  ]);
  lesson.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { line, question, answer } = button.dataset;
    if (line) sayLine(lines.find(row => row.id === line));
    if (question !== undefined) {
      const field = byId('answer-' + question);
      const correct = questions[+question][2] === +answer;
      field.textContent = correct ? 'Верно!' : 'Попробуй ещё.';
      if (correct) {
        button.setAttribute('aria-pressed', 'true');
        for (const choice of button.parentElement.children) choice.disabled = true;
      }
    }
  });
  toneGame();
  matchGame();
}
function toneGame() {
  const box = byId('tone-round');
  let order = shuffle(tones), index = 0, correct = 0, missed = false;
  function render() {
    box.innerHTML = index === order.length
      ? `<p>С первого раза: ${correct} из ${order.length}</p><button data-tone="reset">Ещё раз</button>`
      : `<p>${index + 1} из ${order.length}</p><button class="primary" data-tone="play">Послушать</button>
        <p class="choices">${[1,2,3,4].map(t => `<button data-tone="${t}">${t} тон</button>`).join('')}</p>
        <p class="status" aria-live="polite"></p><button data-tone="next" hidden>Дальше</button>`;
  }
  box.addEventListener('click', event => {
    const button = event.target.closest('[data-tone]');
    if (!button) return;
    const value = button.dataset.tone;
    if (value === 'reset') { order = shuffle(tones); index = correct = 0; missed = false; render(); return; }
    if (value === 'next') { index++; missed = false; render(); return; }
    const [zh, py, tone] = order[index];
    if (value === 'play') { speak(zh, audioBase + 'tone-' + tones.indexOf(order[index]) + '.mp3'); return; }
    const right = tone === +value;
    box.querySelector('.status').textContent = right ? `Верно: ${py}` : 'Послушай ещё раз.';
    if (!right) { missed = true; return; }
    if (!missed) correct++;
    for (const button of box.querySelectorAll('.choices button')) button.disabled = true;
    box.querySelector('[data-tone=next]').hidden = false;
  });
  render();
}
function matchGame() {
  const box = byId('match-round');
  const indices = words.map((_, i) => i);
  let selected = null, paired = new Set(), right = shuffle(indices), left = shuffle(indices);
  const keys = (items, side) => items.map(i => `<button data-match="${i}" data-side="${side}"
    aria-pressed="${side === 0 && selected === i}" ${paired.has(i) ? 'disabled' : ''}>${escape(words[i][side])}</button>`).join('');
  function render(message = '') {
    box.innerHTML = `<div class="tiles"><div class="rows">${keys(left, 0)}</div><div class="rows">${keys(right, 1)}</div></div>
      <p class="status" aria-live="polite">${message} ${paired.size} из ${words.length}</p><button data-reset>Перемешать</button>`;
  }
  box.addEventListener('click', event => {
    if (event.target.closest('[data-reset]')) {
      selected = null; paired = new Set(); right = shuffle(indices); left = shuffle(indices); render(); return;
    }
    const button = event.target.closest('[data-match]');
    if (!button) return;
    const i = Number(button.dataset.match);
    if (button.dataset.side === '0') { selected = i; render('Теперь выбери пиньинь.'); return; }
    if (selected === null) { render('Сначала выбери иероглиф или фразу.'); return; }
    if (selected !== i) { render('Попробуй ещё.'); return; }
    paired.add(i); selected = null;
    const item = menu.find(([, zh]) => zh === words[i][0]);
    speak(words[i][0], item ? `../i-like/audio/${item[0]}.mp3` : audioBase + 'words-' + (i - menu.length) + '.mp3');
    render(paired.size === words.length ? 'Все пары собраны!' : 'Верно!');
  });
  render();
}
const phraseParts = {
  1: ['我','饿了'], 2: ['中午','了'], 3: ['去','食堂'], 5: ['你好','你','要','什么'],
  6: ['我','要','米饭'], 8: ['我','要','面条'], 9: ['有','饺子','吗'],
  12: ['你','要','苹果','吗'], 14: ['谢谢','阿姨'], 17: ['我','喜欢','面条'],
};
const phraseOrder = Object.keys(phraseParts).map(Number);
const actionGroups = [
  ['早上','Утром',['getup','teeth','face','breakfast','school']],
  ['中午','В полдень',['lunch','home','homework','music']],
  ['晚上','Вечером',['homework','music','dinner','bath','sleep']],
];
const clean = s => s.replace(/[。！？]/g,'');
function lesson20() {
  const menuImages = menu.map(([id,zh,py,ru]) =>
    `<button class="tile" data-food="${id}"><img src="../i-like/img/${id}.webp" alt=""><span class="zh" lang="zh">${zh}</span><small>${py} · ${ru}</small></button>`
  ).join('');
  const project = actionGroups.map(([zh, ru, ids], i) =>
    `<div><h3>${ru} · <span lang="zh">${zh}</span></h3><div class="tiles">${ids.map(id => {
      const word = daily.find(w => w.id === id);
      return `<button class="tile" data-project="${i}" data-action="${id}" aria-pressed="false"><img src="../my-day/img/${id}.webp" alt=""><span class="zh" lang="zh">${escape(word.zh)}</span><small>${escape(word.ru)}</small></button>`;
    }).join('')}</div></div>`
  ).join('');
  setup([
    ['build','Собери фразу','<p>Нажимай на части в нужном порядке.</p><div id="phrase-round"></div>'],
    ['roles','Сцена по ролям','<p>Один ученик играет повара, другой делает заказ. Потом поменяйтесь ролями.</p><div class="tiles">'+menuImages+'</div><div id="role-round"></div>'],
    ['project','Мой день','<p>Выбери одно дело для каждого времени дня.</p><div class="project">'+project+'</div><div id="day-story" aria-live="polite"></div><button id="say-day" class="primary" disabled>Послушать рассказ</button>'],
  ]);
  buildGame();
  roleGame();
  dayProject();
}
function buildGame() {
  const box = byId('phrase-round');
  let index = 0, picked = [], order = [];
  function render(message = '') {
    if (index === phraseOrder.length) {
      box.innerHTML = '<p>Все фразы собраны.</p><button data-build="reset">Ещё раз</button>';
      return;
    }
    const line = lines.find(line => line.id === 'line-' + phraseOrder[index]);
    const done = picked.length === order.length;
    box.innerHTML = `<p>${index+1} из ${phraseOrder.length} · ${escape(line.ru)}</p><p class="zh caption" lang="zh">${picked.map(i => order[i]).join('') || '…'}</p>
      <div class="choices">${order.map((s,i) => `<button class="zh" lang="zh" data-build="${i}" ${picked.includes(i) ? 'disabled' : ''}>${s}</button>`).join('')}</div>
      <p class="status" aria-live="polite">${message}</p><div class="bar"><button data-build="clear">Сначала</button>
      ${done ? '<button data-build="play">Послушать</button><button class="primary" data-build="next">Дальше</button>' : ''}</div>`;
  }
  function round() { picked = []; order = index < phraseOrder.length ? shuffle(phraseParts[phraseOrder[index]]) : []; render(); }
  box.addEventListener('click', event => {
    const button = event.target.closest('[data-build]');
    if (!button) return;
    const value = button.dataset.build;
    if (value === 'reset') { index = 0; round(); return; }
    if (value === 'clear') { round(); return; }
    if (value === 'next') { index++; round(); return; }
    const line = lines.find(line => line.id === 'line-' + phraseOrder[index]);
    if (value === 'play') { sayLine(line); return; }
    if (order[+value] !== phraseParts[phraseOrder[index]][picked.length]) { render('Попробуй другую часть.'); return; }
    picked.push(+value);
    const complete = picked.length === order.length;
    render(complete ? 'Верно!' : '');
    if (complete) sayLine(line);
  });
  round();
}
function roleGame() {
  const box = byId('role-round');
  let first = menu[0], second = menu[2], available = false, focus = 'all';
  const options = choice => menu.map(item => `<option value="${item[0]}" ${item === choice ? 'selected' : ''}>${item[3]} · ${item[1]}</option>`).join('');
  const dialogue = () => [
    ['cook','你好！你要什么？','Привет! Что тебе?'],
    ['student',`我要${first[1]}。`,'Сделай заказ.'],
    ['cook','好！','Хорошо!'],
    ['student',`有${second[1]}吗？`,'Спроси, есть ли это.'],
    ['cook', available ? '有。' : '没有。', available ? 'Есть.' : 'Нет.'],
    ['student','谢谢！','Спасибо!'],
    ['cook','不客气！','Не за что!'],
  ];
  function render() {
    box.innerHTML = `<p><label>Заказ <select id="order-item">${options(first)}</select></label></p>
      <p><label>Спросить про <select id="ask-item">${options(second)}</select></label></p>
      <p><label><input id="in-stock" type="checkbox" ${available ? 'checked' : ''}> Блюдо есть</label></p>
      <div class="choices">${[['all','Все реплики'],['cook','Я повар'],['student','Я ученик']].map(([id,name]) =>
        `<button data-role="${id}" aria-pressed="${focus === id}">${name}</button>`).join('')}</div>
      <ol class="prompts">${dialogue().map(([role,zh,ru], i) =>
        `<li class="role" data-active="${focus === role}"><small>${role === 'cook' ? 'Повар' : 'Ученик'}</small><br>
        <button class="zh" lang="zh" data-reply="${i}">${zh}</button><br><small>${ru}</small></li>`).join('')}</ol>`;
  }
  box.addEventListener('change', event => {
    const target = event.target;
    if (target.id === 'order-item') first = menu.find(item => item[0] === target.value);
    if (target.id === 'ask-item') second = menu.find(item => item[0] === target.value);
    if (target.id === 'in-stock') available = target.checked;
    render();
  });
  lesson.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { role, reply, food } = button.dataset;
    if (role) { focus = role; render(); }
    if (reply !== undefined) {
      const zh = dialogue()[+reply][1];
      const recorded = lines.find(line => line.zh === zh);
      speak(zh, recorded ? audioBase + recorded.id + '.mp3' : undefined);
    }
    if (food) speak(menu.find(item => item[0] === food)[1], `../i-like/audio/${food}.mp3`);
  });
  render();
}
function dayProject() {
  const chosen = Array(3).fill(null);
  const story = byId('day-story');
  const button = byId('say-day');
  const timeFiles = ['morning','noon','evening'];
  function playStory(i) {
    if (i >= chosen.length) return;
    speak(actionGroups[i][0], `../my-day/audio/${timeFiles[i]}_w.mp3`, () => {
      speak(chosen[i].zh, `../my-day/audio/${chosen[i].id}.mp3`, () => playStory(i + 1));
    });
  }
  lesson.addEventListener('click', event => {
    const pick = event.target.closest('[data-project]');
    if (!pick) return;
    stopAudio();
    const i = Number(pick.dataset.project);
    chosen[i] = daily.find(w => w.id === pick.dataset.action);
    for (const other of lesson.querySelectorAll(`[data-project="${i}"]`)) {
      other.setAttribute('aria-pressed', String(other === pick));
    }
    story.innerHTML = chosen.map((w, j) =>
      `<p lang="zh" class="zh caption">${actionGroups[j][0]}${w ? escape(clean(w.zh)) : '我___'}。</p>`
    ).join('');
    button.disabled = chosen.some(w => !w);
  });
  button.addEventListener('click', () => playStory(0));
}
if (document.body.dataset.lesson === 'canteen') lesson19();
else lesson20();
