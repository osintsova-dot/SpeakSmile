'use strict';
const byId=id=>document.getElementById(id);
const form=byId('request'), text=byId('msg'), notice=byId('notice');
const start=notice.textContent;
let version=0;

function updateMessage(){
  version++;
  const lang=form.elements.lang.value, month=byId('when').value, age=byId('age').value, level=byId('level').value;
  byId('level-box').hidden=lang!=='en';
  byId('level').disabled=lang!=='en';
  const lines=['📝 Шанхай 2027. Здравствуйте! Пригласите нас на собрание для родителей.'];
  if(age) lines.push('К поездке ребёнку будет '+age+'.');
  if(lang==='en') lines.push('Интересует английский. '+(level?'Уровень — '+level.toLowerCase().replace(/^([abc])/,m=>m.toUpperCase())+'.':'Нужна помощь с определением уровня.'));
  else if(lang==='zh') lines.push('Интересует китайский.');
  else lines.push('Помогите выбрать язык.');
  if(month)lines.push(month==='both'?'Подойдут и июль, и август.':'Нам удобнее '+month.toLowerCase()+'.');
  text.textContent=lines.join(' ');
  notice.textContent=start;
  byId('copy').textContent='Скопировать';
}
form.addEventListener('change',updateMessage);
form.addEventListener('submit',e=>e.preventDefault());
document.querySelectorAll('[data-lang]').forEach(a=>a.addEventListener('click',()=>{
  form.elements.lang.value=a.dataset.lang;
  updateMessage();
}));
window.addEventListener('pageshow',updateMessage);
updateMessage();

async function copyDraft(opening){
  const revision=version;
  const message=text.textContent;
  let ok=false;
  try{
    if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(message);ok=true;}
  }catch{}
  if(version!==revision)return;
  if(!ok){
    const range=document.createRange(),selection=window.getSelection();
    range.selectNodeContents(text);
    selection.removeAllRanges();selection.addRange(range);
    try{ok=document.execCommand('copy');}catch{}
    if(ok)selection.removeAllRanges();
  }
  byId('copy').textContent=ok?'Скопировано ✓':'Скопировать';
  notice.textContent=ok?(opening?'Вставьте сообщение в чат и нажмите «Отправить».':'Скопировано. Откройте чат школы, вставьте текст и нажмите «Отправить».'):'Скопируйте сообщение вручную или напишите в чат школы «📝 Шанхай 2027» и укажите выбранный язык.';
}
byId('copy').addEventListener('click',()=>copyDraft(false));
document.querySelectorAll('[data-chat]').forEach(link=>link.addEventListener('click',()=>{
  if(byId('copy').textContent==='Скопировать')copyDraft(true);
}));

const track=document.querySelector('.slides'),counter=byId('counter'), total=track.children.length;
const number=n=>String(n).padStart(2,'0');
const current=()=>Math.min(total-1,Math.max(0,Math.round(track.scrollLeft/track.clientWidth)));
const showSlide=step=>{
  const target=(current()+step+total)%total;
  track.scrollTo({left:target*track.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
};
track.addEventListener('scroll',()=>{counter.textContent=number(current()+1)+' / '+number(total);},{passive:true});
track.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showSlide(e.key==='ArrowRight'?1:-1);}
});
document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>showSlide(Number(b.dataset.dir))));
