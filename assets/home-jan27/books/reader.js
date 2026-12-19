/* Selected pupil pages. No network API, assessment or persistent data. */
(()=>{
'use strict';
const data=JSON.parse(document.getElementById('janBooks').textContent);
const {pages,audio,video}=data, all=[...pages,...video,...audio];
const title=p=>['AB','WB'].includes(p.book)?'Тетрадь':'Учебник';
const index=p=>all.indexOf(p);
const element=(tag,cls,txt)=>{
 const el=document.createElement(tag);el.className='bk-'+cls;
 if(txt!==undefined)el.textContent=txt;
 return el;
};
function btn(cls,txt,fn,aria){
 const b=element('button',cls,txt);b.type='button';b.onclick=fn;
 if(aria)b.setAttribute('aria-label',aria);return b;
}
const isPage=p=>pages.includes(p);
const heading=p=>isPage(p)?title(p)+' · стр. '+p.page:p.label;
const isClip=p=>video.includes(p);
const connected=(p,m)=>m.page&&p.page===m.page&&p.book===m.book;
const compact=p=>isPage(p)?((p.book==='AB'||p.book==='WB')?'Тетр. ':'Книга ')+p.page:(isClip(p)?'▶ Видео':'♫ Аудио');
const work=p=>['AB','WB'].includes(p.book);
function picture(src,alt){
 const img=element('img','image');img.alt=alt;img.decoding='async';img.src=src;img.draggable=false;
 img.onerror=()=>{img.alt='Не удалось загрузить страницу. Обнови урок.'};return img;
}
let modal, muted;
function pause(){
 document.querySelectorAll('.bk-player').forEach(el=>el.pause());
}
function media(p){
 const box=element('div','media');
 const play=element(isClip(p)?'video':'audio','player');
 play.crossOrigin='use-credentials';play.controls=true;play.preload='none';play.playsInline=true;
 if(p.poster)play.poster=p.poster;
 play.setAttribute('aria-label',p.label);
 play.src=p.src;
 if(p.subtitles){
  const t=element('track','captions');t.kind='subtitles';t.srclang='en';t.label='English';t.src=p.subtitles;play.append(t);
 }
 play.onplay=()=>{
  muted?.();document.querySelectorAll('audio,video').forEach(a=>{if(a!==play&&!a.paused)a.pause()});
 };
 play.onerror=()=>{if(!box.querySelector('.bk-error'))box.append(element('div','error','Запись не загрузилась. Проверь подключение и обнови урок.'))};
 box.append(element('div','track',p.label),play);return box;
}
function shelf(at,locked=false,stop){
 if(!at)return;
 muted=stop;
 const prev=at.nextElementSibling;
 if(prev?.classList.contains('bk-shelf'))prev.remove();
 const box=element('div','shelf');at.after(box);
 if(locked){
  box.append(element('span','lock','Страницы урока откроются после фониксов'));return;
 }
 for(const group of [pages.filter(p=>!work(p)),pages.filter(work),video,audio]){
  if(!group.length)continue;
  const p=group[0], b=btn('tile','',()=>open(p));
  b.title=heading(p);
  const front=element('span','front');
  if(isPage(p))front.append(picture(p.src,''));
  else if(isClip(p)&&p.poster)front.append(picture(p.poster,''));
  else front.textContent=isClip(p)?'▶':'♫';
  const lines=element('span','caption');
  lines.append(element('b','name',isPage(p)?title(p):isClip(p)?'Видео':'Аудио'),
   element('span','nums',isPage(p)?'стр. '+group.map(v=>v.page).join(', '):isClip(p)?(group.length>1?'Открыть · '+group.length:'Смотреть'):'Слушать · '+group.length));
  b.append(front,lines);box.append(b);
 }
}
function bar(p,choose,container){
 const nav=element('div','tabs');nav.setAttribute('role','group');nav.setAttribute('aria-label','Страницы и записи');
 const list=[...pages,...video,...audio.filter(a=>!pages.some(x=>connected(x,a))||a===p)];
 for(const q of list){
  const b=btn('tab',compact(q)+(isPage(q)&&audio.some(a=>connected(q,a))?' ♫':'')+(isClip(q)&&video.length>1?' '+(video.indexOf(q)+1):'')+(audio.includes(q)?' '+(audio.indexOf(q)+1):''),()=>choose(q),heading(q));
  b.setAttribute('aria-pressed',String(q===p));nav.append(b);
 }
 if(list.length>1)container.append(nav);
}
function row(box,p,selected){
 if(!isPage(p)){
  if(isClip(p))box.append(media(p));
  else for(const a of [p,...audio.filter(a=>a!==p)])box.append(media(a));
  return;
 }
 const current=element('div','current');
 current.append(element('b','which',heading(p)),element('span','task',p.task));
 box.append(current);
 for(const a of audio.filter(a=>connected(p,a)))box.append(media(a));
 for(const v of video.filter(a=>connected(p,a)))box.append(media(v));
 if(selected){
  const b=btn('sheet','',()=>open(p),'Увеличить страницу '+p.page);
  b.append(picture(p.src,heading(p)),element('span','zoomtag','＋ Увеличить'));box.append(b);
 }
}
function desk(at,p,stop){
 if(!at||!p)return;
 muted=stop;
 if(at.nextElementSibling?.classList.contains('bk-desk'))at.nextElementSibling.remove();
 const box=element('section','desk');at.after(box);
 function draw(q){
  pause();box.replaceChildren();bar(q,draw,box);row(box,q,true);
 }
 draw(p);
}
function open(first){
 if(modal?.open)return;
 muted?.();pause();
 const dialog=element('dialog','dialog');modal=dialog;
 const old=document.documentElement.style.overflow;
 const cleanup=()=>{
  dialog.querySelectorAll('.bk-player').forEach(el=>el.pause());
  dialog.remove();
  if(modal===dialog){document.documentElement.style.overflow=old;modal=null}
 };
 const close=()=>{dialog.close();cleanup()};
 dialog.setAttribute('aria-label','Материалы урока');
 document.body.append(dialog);
 dialog.onclose=cleanup;
 dialog.oncancel=ev=>{ev.preventDefault();close()};
 const head=element('div','head'), content=element('div','content');
 const done=btn('close','×  К уроку',close,'Закрыть и вернуться к уроку');
 head.append(done);dialog.append(head,content);
 function draw(p){
  pause();content.replaceChildren();head.replaceChildren(done);
  const i=index(p);
  const prev=btn('move','‹',()=>draw(all[i-1]),'Назад'),next=btn('move','›',()=>draw(all[i+1]),'Дальше');
  prev.disabled=i===0;next.disabled=i===all.length-1;
  head.append(prev,element('span','count',(i+1)+' / '+all.length),next);
  bar(p,draw,content);
  if(isPage(p)){
   const wrap=element('div','viewport'),img=picture(p.src,heading(p)),tools=element('div','tools');
   const label=element('span','level','100%');
   let z=1;
   function zoom(to,rx=.5,ry=.35){
    const x=(wrap.scrollLeft+wrap.clientWidth*rx)/img.offsetWidth;
    const y=(wrap.scrollTop+wrap.clientHeight*ry)/img.offsetHeight;
    z=Math.max(1,Math.min(4,to));img.style.width=z*100+'%';label.textContent=z*100+'%';
    wrap.scrollLeft=x*img.offsetWidth-wrap.clientWidth*rx;wrap.scrollTop=y*img.offsetHeight-wrap.clientHeight*ry;
    minus.disabled=z<=1;plus.disabled=z>=4;
   }
   const minus=btn('move','−',()=>zoom(z-.5),'Уменьшить'),plus=btn('move','+',()=>zoom(z+.5),'Увеличить');
   minus.disabled=true;
   tools.append(element('b','which',heading(p)),minus,label,plus);content.append(tools);
   content.append(element('div','task',p.task));
   for(const a of audio.filter(a=>connected(p,a)))content.append(media(a));
   for(const v of video.filter(a=>connected(p,a)))content.append(btn('link','▶ '+v.label,()=>draw(v)));
   img.onclick=e=>{
    const loc=wrap.getBoundingClientRect();zoom(z===1?2:1,(e.clientX-loc.left)/loc.width,(e.clientY-loc.top)/loc.height);
   };
   wrap.append(img);content.append(wrap);
  }else row(content,p,false);
  content.scrollTop=0;
 }
 draw(first);document.documentElement.style.overflow='hidden';dialog.showModal();
}
function standard(root,k,locked,stop){
 if(!k)return shelf(root.querySelector('.intro'),locked,stop);
 if(k==='ph'||k==='exit')return;
 const h=root.querySelector('.card h2');
 if(!h)return;
 if(k==='talk')return desk(h,pages.find(p=>p.stage==='talk'&&!work(p))||pages.find(p=>p.stage==='talk')||pages.find(work)||pages[0],stop);
 if(k==='words'){
  const card=root.querySelector('.card');
  if(card?.lastElementChild)desk(card.lastElementChild,pages.find(x=>x.stage==='teach')||pages[0],stop);
  return;
 }
 if(k==='practice'||k==='read'){
  const p=pages.find(x=>x.stage===k)||pages.find(x=>!work(x))||pages[0];
  const anchor=root.querySelector('[data-act="start"]')?.closest('.actions');
  if(anchor){
   desk(anchor.previousElementSibling||h,p,stop);
  }else shelf(h,false,stop);
 }
}
window.JanBooks={shelf,desk:(at,stop)=>desk(at,pages[0],stop),standard,pause,hasTracks:!!audio.length};
})();
