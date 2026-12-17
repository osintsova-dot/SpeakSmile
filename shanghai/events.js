// Count only public Shanghai campaign events. Never send page URLs or form data.
(() => {
  'use strict';
  if (location.origin !== 'https://speakandsmile.ru' ||
      !/^\/shanghai\/(?:index\.html)?$/.test(location.pathname)) return;
  const allowed = new Map([
    ['vk:comment','vk_comment'], ['telegram:post','tg_post'],
    ['instagram:reel','ig_reel'], ['instagram:story','ig_story'],
    ['vk:story','vk_story'], ['vk:clip','vk_clip'],
    ['telegram:story','tg_story'], ['telegram:video','tg_video'],
    ['whatsapp:status','wa_status'], ['max:status','max_status'], ['max:post','max_post']
  ]);
  function channel() {
    const p = new URLSearchParams(location.search);
    const src = (p.get('utm_source') || '').toLowerCase();
    if (src === 'qa' && p.get('utm_campaign') === 'check_shanghai') return 'qa';
    if (p.get('utm_campaign') === 'shanghai27_first' && p.get('utm_medium') === 'social') {
      const match = allowed.get(src + ':' + p.get('utm_content'));
      if (match) return match;
    }
    if (src) return ['vk','telegram','instagram'].includes(src) ? src : 'other';
    if (!document.referrer) return 'direct';
    let host;
    try { host = new URL(document.referrer).hostname; } catch { return 'other'; }
    if (/(^|\.)vk\.(com|ru)$/.test(host)) return 'vk';
    if (/(^|\.)(t\.me|telegram\.(org|me))$/.test(host)) return 'telegram';
    if (/(^|\.)instagram\.com$/.test(host)) return 'instagram';
    return host === location.hostname ? 'direct' : 'other';
  }
  const source = channel();
  const key = 'ss:shanghai27:events:' + source;
  const seen = new Set();
  // One count per event and channel in a tab in a 30 minute window.
  function remember(event) {
    if (seen.has(event)) return false;
    seen.add(event);
    try {
      const raw = sessionStorage.getItem(key) || '';
      const [stamp, ...events] = raw.split('|');
      const now = Date.now();
      if (Number(stamp) > now - 1800000 && Number(stamp) <= now) {
        if (events.includes(event)) return false;
        sessionStorage.setItem(key, [stamp, ...events, event].join('|'));
      } else sessionStorage.setItem(key, now + '|' + event);
    } catch { /* Memory still prevents repeats on this page. */ }
    return true;
  }
  function count(event) {
    if (document.visibilityState !== 'visible' || !remember(event)) return;
    try {
      fetch('https://speakandsmile.online/shanghai-events/index.php', {
        method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
        cache: 'no-store', redirect: 'error', keepalive: true,
        body: source + ':' + event
      }).catch(() => {});
    } catch { /* The programme and application work independently. */ }
  }
  function opened() { count('visit'); }
  opened();
  document.addEventListener('visibilitychange', opened);
  document.addEventListener('click', event => {
    const link = event.target.closest && event.target.closest('a');
    if (!link || !event.isTrusted) return;
    if (link.matches('a[href="#join"]')) count('join');
    if (link.hasAttribute('data-chat')) count('chat');
  }, true);
  const title = document.querySelector('#price h2');
  if (title && 'IntersectionObserver' in window) {
    let timer;
    function observe() {
      clearTimeout(timer);
      if (document.visibilityState !== 'visible') return;
      const rect = title.getBoundingClientRect();
      if (rect.height > 0 && rect.top >= 0 && rect.bottom <= innerHeight)
        timer = setTimeout(() => count('price'), 1000);
    }
    new IntersectionObserver(observe, {threshold: 1}).observe(title);
    document.addEventListener('visibilitychange', observe);
  }
})();
