// No pupil timer, receipt, submission, name field, or shared pupil progress.
(() => {
  'use strict';
  window.janSeat=/^#p[1-4]$/.test(location.hash)?location.hash.slice(1):'p1';
  const ns='ss:owner-preview:jan27:';
  const mem=new Map();
  window.previewStore={
    getItem(k){try{return sessionStorage.getItem(ns+k)}catch{return mem.get(k)||null}},
    setItem(k,v){try{sessionStorage.setItem(ns+k,v)}catch{mem.set(k,v)}}
  };
  window.SchoolFinish={mount(node){
    if(node)node.textContent='Просмотр владельца. Результат в журнал не отправляется.';
  }};
  window.addEventListener('pageshow',ev=>{if(ev.persisted)location.reload()});
  document.addEventListener('DOMContentLoaded',()=>{
    document.title='Просмотр · '+document.title;
  });
})();
