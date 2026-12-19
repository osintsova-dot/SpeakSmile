(()=>{
'use strict';
const l=JSON.parse(document.querySelector('#lesson').textContent), $=s=>document.querySelector(s), root=$('#content');
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(act,txt,cls='',attrs='')=>'<button type="button" class="'+cls+'" data-act="'+act+'" '+attrs+'>'+txt+'</button>';
const primary=(a,t)=>button(a,t,'solid'),audio=(name,txt)=>l.audio[name]?'<div class="audio">'+button('audio:'+name,'▶ '+txt,'sound')+'</div>':'';
const mix=xs=>{let a=xs.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a};
const index=xs=>xs.map((_,i)=>i);
const steps=[
 ['words','Слова и фразы',l.words.length+' карточек · вспомни значения'],
 ['pairs','Найди пару','Соедини слова с переводом'],
 ['practice','Как это работает','Разбери пример и попробуй сам'],
 ['order','Собери фразу','Восстанови порядок слов'],
 ['read',l.audio.read?'Слушай и читай':'Читай и проверь','Найди подтверждение в тексте'],
 ['talk','Твой ответ и тетрадь','Примени то, что узнал'],
 ['exit','Exit ticket','Три вопроса без подсказок']
];
if(l.ph)steps.unshift(['ph','Фониксы','Все знакомые звуки, затем '+l.focus]);
const stage=id=>steps.find(row=>row[0]===id);
let seat=+window.janSeat[1],s,now='',cleanup=null,player=null,audioBtn=null,first=0;
function id(){return 'ss:jan2027:local-v1:'+l.id+':'+seat}
function warn(){$('#notice').textContent='Браузер не сохраняет прогресс. Продолжай, не закрывая страницу.'}
function load(){
 let old;try{old=JSON.parse(localStorage.getItem(id())||'null')}catch{warn()}
 s=old||{ok:{},seen:{},p:0,hints:{},deck:{},timing:{},ph:{},quiz:[],elapsed:0,opened:{},pairs:[],mine:'',log:[]};
}
function save(){try{localStorage.setItem(id(),JSON.stringify(s))}catch{warn()}}
function stop(){if(player){player.pause();player=null}if(audioBtn){audioBtn.textContent=audioBtn.dataset.orig;audioBtn=null}}
let last=Date.now();
function time(){
 let t=Date.now(),dt=t-last;last=t;
 if(document.hidden||!s||!now||dt>90000||dt<0)return;
 s.elapsed+=dt;s.timing[now]=(s.timing[now]||0)+dt;
}
function leave(){time();stop();if(cleanup){cleanup();cleanup=null}save();now=''}
for(let event of ['pointerdown','keydown','touchmove'])document.addEventListener(event,time,{passive:true});
document.addEventListener('visibilitychange',()=>{last=Date.now();if(document.hidden){stop();save()}});
window.addEventListener('pagehide',leave);window.addEventListener('pageshow',ev=>{if(ev.persisted)plan()});
function sound(b,key){
 const again=audioBtn===b;stop();if(again||!l.audio[key])return;
 player=new Audio(l.audio[key]);const channel=player;audioBtn=b;b.dataset.orig=b.textContent;b.textContent='Ⅱ Остановить';
 function fail(){if(channel===player){stop();$('#notice').textContent='Не удалось включить звук. Попробуй ещё раз.'}}
 player.onerror=fail;player.onended=()=>{if(channel===player)stop()};player.play().catch(fail);
}
function display(html,scroll=true){
 window.JanBooks?.pause();stop();root.innerHTML=html;$('#go').hidden=!now;$('#seats').hidden=!!now;
 window.JanBooks?.standard(root,now,!!l.ph&&!s.ok.ph,stop);
 if(scroll)window.scrollTo(0,0);save()
}
function card(html,scroll=true){
 const pos=steps.findIndex(row=>row[0]===now);
 display('<article class="card"><div class="tag">'+e(l.label)+' · '+(pos+1)+' из '+steps.length+'</div><h2>'+stage(now)[1]+'</h2>'+html+'</article>',scroll);
}
function plan(message=''){
 leave();
 const next=steps.find(a=>!s.ok[a[0]]),n=steps.filter(a=>s.ok[a[0]]).length;
 const rows=steps.map(([k,t,d],i)=>{
  let ok=s.ok[k],active=next&&next[0]===k;
  const desc=ok?(k==='exit'?score()+' из 3 · посмотреть':s.hints[k]?'С подсказкой · повторить':'Готово · повторить'):(s.opened[k]?'Продолжить · ':'')+d;
  return button('open:'+k,'<span class="num">'+(ok?'✓':i+1)+'</span><div><b>'+t+'</b><small>'+e(desc)+'</small></div><span class="arrow">→</span>','step '+(ok?'passed':active?'current':''),(k==='exit'&&!ok&&!active)||(l.ph&&!s.ok.ph&&k!=='ph')?'disabled':'')
 }).join('');
 const done=!next;
 display('<div class="intro"><div><div class="tag">'+e(l.label)+' · '+e(l.unit)+'</div><h1>'+e(l.title)+'</h1><p>'+e(l.goal)+'</p></div>'+(l.cover?'<img alt="" src="'+e(l.cover)+'">':'')+'</div><div class="head"><h2>'+(done?'Всё выполнено':'План урока')+'</h2><span>'+n+' из '+steps.length+'</span></div><div class="track">'+steps.map(([k])=>'<i class="'+(s.ok[k]?'on':'')+'"></i>').join('')+'</div><div class="steps">'+(message?'<div role="status" class="pass">'+e(message)+'</div>':'')+rows+(done?primary('summary','Мой результат и сдача →'):'')+'</div>');
}
function finish(){const t=stage(now)[1];s.ok[now]=1;save();plan('✓ '+t+' · готово!')}
function open(k){
 if(!stage(k)||(k==='exit'&&steps.slice(0,-1).some(a=>!s.ok[a[0]]))||(l.ph&&!s.ok.ph&&k!=='ph'))return;
 leave();now=k;s.opened[k]=true;last=Date.now();
 if(k==='ph'){
  display('<div id="ph"></div>');const attempt=s.ph.done?{}:s.ph;
  cleanup=window.JanMonthPhonics($('#ph'),{key:l.ph,progress:attempt,asset:v=>'/assets/home-jan27/phonics/'+v,save,finish:()=>{if(attempt.help)s.hints.ph=true;finish()}});return;
 }
 if(k==='words'){if(s.ok.words)s.p=0;return showWord()}
 if(k==='pairs'){if(s.ok.pairs){s.pairs=[];s.matched=0}s.left=null;return pair()}
 if(k==='talk')return talk();
 if(k==='order'){if(s.ok.order)delete s.chunks;window.scrollTo(0,0);return sentence()}
 if(k==='exit')return s.ok.exit?result():ticket();
 if(s.ok[k])delete s.deck[k];
 if(s.deck[k])return question();
 intro()
}
function showWord(){
 const i=s.p,w=l.words[i];s.seen[i]=true;
 const all=l.words.every((_,j)=>s.seen[j]);
 card('<p>Произнеси вслух. Посмотри на перевод и повтори без подсказки.</p><div class="flash">'+(l.images[i]?'<img alt="" src="'+e(l.images[i])+'">':'')+'<strong lang="en">'+e(w[0])+'</strong><span>'+e(w[1])+'</span>'+audio('w'+i,'Послушать')+'</div><div class="chips">'+l.words.map((_,j)=>button('word:'+j,(j+1)+'',s.seen[j]?'ok':'','aria-current="'+(i===j)+'" aria-label="Карточка '+(j+1)+'"')).join('')+'</div><div class="actions">'+button('word:'+(i-1),'← Назад','',''+(!i?'disabled':''))+(all&&i===l.words.length-1?primary('finish','К плану ✓'):primary('word:'+(i+1<l.words.length?i+1:l.words.findIndex((_,j)=>!s.seen[j])),'Дальше →'))+'</div>');
}
function err(tag,choice,correct){
 s.hints[now]=true;s.log.push({step:now,task:tag,choice,correct});save()
}
function pair(note='',bad=-1,scroll=true){
 if(!s.pairs.length){let ids=mix(index(l.words));while(ids.length){let p=ids.splice(0,ids.length===5?3:4);let b=mix(p);if(b.every((t,i)=>p[i]===t))b.reverse();s.pairs.push({a:p,b,done:[]})}s.matched=0}
 const round=s.pairs[s.matched],complete=round.done.length===round.a.length;
 const column=(ids,side)=>'<div>'+ids.map(i=>button(side+':'+i,(round.done.includes(i)?'✓ ':'')+e(l.words[i][side==='a'?0:1]),side==='a'&&i===s.left?'chosen':side==='b'&&i===bad?'bad':'',round.done.includes(i)||side==='b'&&s.left==null?'disabled':'')).join('')+'</div>';
 card('<p>Выбери слово слева, затем его значение справа.</p><div class="hint">Раунд '+(s.matched+1)+' из '+s.pairs.length+'</div><div class="matches">'+column(round.a,'a')+column(round.b,'b')+'</div>'+(note?'<div role="status" class="warn">'+e(note)+'</div>':'')+(complete?'<div class="actions">'+(s.matched+1===s.pairs.length?primary('finish','К плану ✓'):primary('pairs','Ещё пары →'))+'</div>':''),scroll)
}
function intro(){
 const grammar=now==='practice';
 const html=grammar?'<p>'+e(l.rule)+'</p><div class="quote" lang="en">'+e(l.model)+'</div>'+audio('teach','Объяснение учителя'):
 '<p>'+(l.audio.read?'Сначала послушай. Затем открой текст, прочитай и ответь на вопросы.':'Прочитай текст вслух. Какие детали помогут ответить на вопросы?')+'</p>'+audio('read','Послушать текст')+(l.audio.read?'<details><summary>Читать текст</summary><p class="story" lang="en">'+e(l.text)+'</p></details>':'<p class="story" lang="en">'+e(l.text)+'</p>');
 card(html+'<div class="actions">'+primary('start',grammar?'Попробовать →':'К вопросам →')+'</div>')
}
function question(){
 const a=s.deck[now],items=l[now],q=items[a.ids[a.pos]],last=a.pos===a.ids.length-1;
 const opts=a.opts.map((j,i)=>button('pick:'+i,e(q[j]),a.won?(j===1?'ok':''):a.wrong&&j===2?'bad':'',a.won?'disabled':'')).join('');
 let note='',nav='';
 if(a.won){
  note='<div class="pass" role="status"><b>Верно! '+e(q[1])+'</b>'+e(q[3])+'</div>';
  nav='<div class="actions">'+(last?primary('finish','К плану ✓'):primary('more',a.retry?'Другой пример →':'Дальше →'))+'</div>'
 }else if(a.wrong){
  note='<div class="warn" role="alert"><b>Твой ответ — '+e(q[2])+'</b>'+e(q[3])+(a.wrong>1?'<p style="margin-top:8px"><strong>'+(q[0].includes('___')?e(q[0].replace('___',q[1])):e(q[1]))+'</strong></p><p>'+(now==='practice'?e(l.model):'Найди эту деталь в тексте.')+'</p>':'')+'</div>';
 }
 const help=now==='practice'?'<details><summary>Вспомнить правило</summary><p>'+e(l.rule)+'</p><p>'+e(l.model)+'</p>'+audio('teach','Объяснение')+'</details>':'<div class="story" lang="en">'+e(l.text)+'</div>'+audio('read','Послушать');
 card('<div class="hint">Задание '+(a.pos+1)+' из '+a.ids.length+'</div>'+help+'<p class="question">'+e(q[0])+'</p><div class="opts">'+opts+'</div>'+note+nav,!a.won&&!a.wrong)
}
function sentence(note=''){
 const words=l.model.split(/(?<=[.!?])\s+/u).filter(x=>x.split(/\s+/).length>=3).sort((a,b)=>a.length-b.length)[0]||l.model;
 const tokens=words.trim().split(/\s+/u),span=Math.ceil(tokens.length/7),chunks=[];
 for(let i=0;i<tokens.length;i+=span)chunks.push(tokens.slice(i,i+span).join(' '));
 if(!s.chunks||s.chunks.words!==words){
   const order=mix(index(chunks));if(order.every((x,j)=>x===j))order.reverse();
   s.chunks={order,placed:[],words};
 }
 const a=s.chunks,used=a.placed.length;
 const solved=used===chunks.length;
 const chips=a.order.map(i=>button('place:'+i,e(chunks[i]),a.placed.includes(i)?'ok':'',a.placed.includes(i)?'disabled':'')).join('');
 card('<p>Нажимай на части фразы по порядку. Затем прочитай её вслух.</p><div class="quote" lang="en">'+(used?e(a.placed.map(i=>chunks[i]).join(' '))+' ':'')+(solved?'✓':'___')+'</div><div class="line" style="justify-content:flex-start">'+chips+'</div>'+
 (note?'<div class="warn" role="alert">'+e(note)+'</div>':'')+
 (solved?'<div class="pass">Всё на месте. Теперь попробуй поменять одно слово и сказать свою фразу.</div><div class="actions">'+primary('finish','К плану ✓')+'</div>':'<div class="hint">'+used+' из '+chunks.length+'</div><details><summary>Посмотреть образец</summary><p class="quote" lang="en">'+e(l.model)+'</p>'+audio('teach','Объяснение')+'</details>'),false);
}
function talk(){
 const extra=l.extra.map(([url,label])=>'<a class="btn" href="'+e(url)+'">'+e(label)+' ↗</a>').join('');
 card('<p>'+e(l.produce)+'</p><label class="stack"><span class="hint">Ответь вслух или напиши здесь. Можно оставить поле пустым.</span><textarea id="mine" maxlength="1600" placeholder="My answer…" spellcheck="false">'+e(s.mine)+'</textarea></label><details><summary>Сравнить с примером</summary><p class="quote" lang="en">'+e(l.example)+'</p></details><div class="info"><b>Книга и тетрадь</b>'+e(l.book)+'</div>'+(window.JanBooks?.hasTracks?'':audio('book','Запись из учебника · '+e(l.cd)))+(extra?'<section class="stack"><h3>Ещё практика</h3>'+extra+'<p class="hint">Когда закончишь, вернись сюда стрелкой браузера.</p></section>':'')+'<label style="display:block"><input type="checkbox" id="said" '+(s.said?'checked':'')+'> Я ответил и сверился с примером</label><div class="actions">'+button('finish','К плану ✓','solid',s.said?'':'disabled')+'</div>');
 $('#mine').oninput=ev=>{s.mine=ev.target.value;save()};
 $('#said').onchange=ev=>{s.said=ev.target.checked;$('[data-act="finish"]').disabled=!s.said;save()}
}
function testItems(){
 const n=l.words.length,i=n-1,j=1;
 return [...l.exit.slice(0,2),['Как сказать по-английски «'+l.words[i][1]+'»?',l.words[i][0],l.words[j][0],l.words[i].join(' — ')+'. Сравни с '+l.words[j].join(' — ')+'.']]
}
function ticket(){
 s.order??=testItems().map(()=>mix([1,2]));
 card('<p>Ответь самостоятельно. Разбор откроется после всех трёх ответов.</p>'+testItems().map((q,i)=>'<section class="stack"><h3>'+(i+1)+'. '+e(q[0])+'</h3><div class="opts">'+s.order[i].map((j,t)=>button('test:'+i+':'+t,e(q[j]),s.quiz[i]===j?'chosen':'','aria-pressed="'+(s.quiz[i]===j)+'"')).join('')+'</div></section>').join('')+'<div class="actions">'+button('submit','Проверить','solid',s.quiz.filter(Boolean).length===3?'':'disabled')+'</div>',!s.quiz.some(Boolean))
}
const score=()=>s.quiz.filter(n=>n===1).length;
function result(){
 card('<div class="quote">'+score()+' из 3</div>'+testItems().map((q,i)=>'<div class="'+(s.quiz[i]===1?'pass':'warn')+'"><b>'+e(q[0])+'</b>'+ (s.quiz[i]===1?'✓ '+e(q[1]):'Твой ответ — '+e(q[2])+'. Подходит <strong>'+e(q[1])+'</strong>.')+'<p>'+e(q[3])+'</p></div>').join('')+'<div class="actions">'+button('again','Ещё раз')+primary('plan','К плану →')+'</div>')
}
function summary(){
 leave();const helps=steps.filter(([k])=>s.hints[k]).map(v=>v[1]);
 display('<article class="card"><div class="tag">'+e(l.label)+'</div><h1>'+e(l.title)+'</h1><p class="pass">✓ Все блоки пройдены</p><div class="quote">Exit ticket · '+score()+' из 3</div><p>С первой попытки в итоговой проверке — '+s.first+' из 3.</p><p>'+(helps.length?'Стоит повторить — '+e(helps.join(', '))+'.':'Во время тренировки подсказки не понадобились.')+'</p><p class="hint">Устный ответ проверь с учителем.</p><div id="report"></div><div class="actions">'+button('plan','К плану')+'</div></article>');$('#go').hidden=false;
 window.SchoolFinish.mount($('#report'),()=>steps.every(([k])=>s.ok[k])&&s.quiz.length===3&&s.quiz.every(x=>x===1||x===2)?{
   steps:steps.length,last:score(),miss:s.miss,help:['ph','words','pairs','practice','order','read'].flatMap((k,i)=>s.hints[k]?[i]:[]).slice(0,5)
 }:null);
}
root.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-act]');if(!b||b.disabled)return;
 const [act,v,w]=b.dataset.act.split(':'),i=+v;
 if(act==='audio'){window.JanBooks?.pause();return sound(b,v)}
 switch(act){
 case 'plan':return plan();
 case 'open':return open(v);
 case 'word':s.p=i;return showWord();
 case 'finish':return finish();
 case 'summary':return summary();
 case 'a':s.left=i;return pair('',-1,false);
 case 'b':{
  if(s.left==null)return;
  if(s.left!==i){const [en,ru]=l.words[i];err(l.words[s.left][0],ru,l.words[s.left][1]);return pair('«'+ru+'» — это '+en+'. Подбери другое значение для '+l.words[s.left][0]+'.',i,false)}
  s.pairs[s.matched].done.push(i);s.left=null;return pair('',-1,false)}
 case 'pairs':s.matched++;s.left=null;return pair();
 case 'start':s.deck[now]={ids:index(l[now]),pos:0,opts:mix([1,2]),wrong:0};return question();
 case 'place':{
  const c=s.chunks,parts=c.words.split(/\s+/),n=Math.ceil(parts.length/7);
  const piece=j=>parts.slice(j*n,(j+1)*n).join(' '),at=c.placed.length;
  if(piece(i)===piece(at)){c.placed.push(i);return sentence()}
  err(c.words,piece(i),piece(at));return sentence('«'+piece(i)+'» пригодится позже. '+(at?'После «'+piece(c.placed[at-1])+'» поставь «'+piece(at)+'».':'Начни с «'+piece(at)+'».')+' '+l.rule)
 }
 case 'pick':{
  const a=s.deck[now],q=l[now][a.ids[a.pos]];
  if(a.opts[i]===1){a.won=true}
  else{
   a.wrong++;err(q[0],q[2],q[1]);
   if(a.wrong===2&&a.ids.length===l[now].length){
    const changed=a.pos+1<a.ids.length?a.pos+1:0;
    if(a.pos===a.ids.length-1)a.ids.push(changed);
    a.retry=true
   }
  }return question()}
 case 'more':{const a=s.deck[now];a.pos++;a.opts=mix([1,2]);a.won=false;a.retry=false;a.wrong=0;return question()}
 case 'test':s.quiz[i]=s.order[i][+w];return ticket();
 case 'submit':if(s.quiz.filter(Boolean).length!==3)return;s.ok.exit=1;s.first??=score();s.miss??=s.quiz.flatMap((v,i)=>v===1?[]:[i]);if(score()<3)s.hints.exit=1;return result();
 case 'again':s.quiz=[];s.order=null;delete s.ok.exit;return ticket();
 }
});
$('#go').onclick=()=>plan();
$('#seats').value=String(seat);
$('#seats').onchange=ev=>{leave();location.replace('#p'+ev.target.value);location.reload()};
load();plan()
})();
