(function () {
  const cfg = window.FGP || {};
  const dict = window.I18N;
  const langs = ['tr', 'en', 'ru', 'fr', 'de', 'hi'];
  const sel = document.getElementById('lang');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const apple = (c) => `<svg viewBox="0 0 24 24" fill="${c}"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.6.9-.7 0-1.9-.8-3.1-.8-1.6 0-3.1 1-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.6-1-2.6-4.1zM14.1 5.6c.6-.8 1.1-1.9 1-3-1 .1-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>`;
  const play = '<svg viewBox="0 0 24 24"><path fill="#34A853" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#FBBC04" d="m17 8.4-3.6 3.6L17 15.6l4-2.3c.8-.5.8-1.6 0-2.1z"/><path fill="#EA4335" d="M3.6 21.7 13.4 12l3.6 3.6-11.3 6.4c-.8.4-1.5.2-2.1-.3z"/><path fill="#4285F4" d="M3.6 2.3c.6-.5 1.3-.7 2.1-.3L17 8.4 13.4 12z"/></svg>';
  const windows = '<svg viewBox="0 0 24 24" fill="#4cc2ff"><path d="M3 5.5 10.4 4.5v7H3zM11.4 4.4 21 3v8.5h-9.6zM3 12.5h7.4v7L3 18.5zM11.4 12.5H21V21l-9.6-1.4z"/></svg>';

  const t = (lang, key) => (dict[lang] && dict[lang][key]) || dict.tr[key] || '';
  let lang = 'tr';

  function stores() {
    const one = (url, icon, small, big) =>
      `<a class="store${url ? '' : ' soon'}" ${url ? `href="${url}" target="_blank" rel="noopener"` : 'aria-disabled="true"'}>${icon}<div><small>${url ? small : t(lang, 'soon')}</small><span>${big}</span></div></a>`;
    return one(cfg.appStore, apple('#fff'), t(lang, 'store.apple.s'), 'App Store') +
      one(cfg.googlePlay, play, t(lang, 'store.play.s'), 'Google Play');
  }

  function downloads() {
    const card = (url, icon, title, text) => url
      ? `<a class="dl reveal in" href="${url}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ''}>${icon}<h4>${title}</h4><p>${text}</p><span class="go">${t(lang, 'dl.go')}</span></a>`
      : `<div class="dl soon reveal in">${icon}<h4>${title}</h4><p>${text}</p><span class="go">${t(lang, 'soon')}</span></div>`;
    return card(cfg.windows, windows, 'Windows', t(lang, 'dl.win')) +
      card(cfg.mac, apple('#f4f1ec'), 'macOS', t(lang, 'dl.mac')) +
      card(cfg.appStore, apple('#f4f1ec'), 'iPhone • iPad', t(lang, 'dl.ios')) +
      card(cfg.googlePlay, play, 'Android', t(lang, 'dl.android'));
  }

  const shot = (name) => `assets/shots/${lang === 'tr' ? 'tr' : 'en'}_${name}.webp`;

  function apply(next) {
    lang = langs.includes(next) ? next : 'tr';
    document.documentElement.lang = lang;
    sel.value = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(lang, el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(lang, el.dataset.i18nHtml); });
    document.querySelectorAll('img[data-shot]').forEach((img) => {
      img.decoding = 'async';
      if (!img.closest('.hero')) img.loading = 'lazy';
      img.src = shot(img.dataset.shot);
    });
    document.getElementById('heroStores').innerHTML = stores();
    document.getElementById('downloads').innerHTML = downloads();
    document.title = t(lang, 'meta.title');
    try { localStorage.setItem('fgp-lang', lang); } catch (_) {}
  }

  let start = 'tr';
  try { start = localStorage.getItem('fgp-lang') || (navigator.language || 'tr').slice(0, 2).toLowerCase(); } catch (_) {}
  const q = new URLSearchParams(location.search).get('lang');
  apply(q || start);
  sel.addEventListener('change', () => apply(sel.value));

  // Nav: border on scroll, progress bar, mobile menu, active section.
  const nav = document.getElementById('nav');
  const bar = document.getElementById('progress');
  const onScroll = () => {
    const h = document.documentElement;
    nav.classList.toggle('scrolled', h.scrollTop > 10);
    bar.style.width = `${(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100}%`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const burger = document.getElementById('burger');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('#links a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));

  const io = (fn, opts) => ('IntersectionObserver' in window ? new IntersectionObserver(fn, opts) : null);
  const links = [...document.querySelectorAll('#links a')];
  const spy = io((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${e.target.id}`));
  }), { rootMargin: '-45% 0px -50% 0px' });
  if (spy) links.forEach((a) => { const s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });

  // Reveal on scroll.
  const rv = io((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => (rv ? rv.observe(el) : el.classList.add('in')));

  // Counting stats.
  const fmt = (n) => n.toLocaleString(lang === 'hi' ? 'en-IN' : lang);
  const cnt = io((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    cnt.unobserve(e.target);
    const el = e.target, end = +el.dataset.count;
    if (reduce) { el.textContent = fmt(end); return; }
    const t0 = performance.now(), dur = 1400;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach((el) => (cnt ? cnt.observe(el) : (el.textContent = fmt(+el.dataset.count))));

  // App tour: tabs switch the phone screen; auto-advances until clicked.
  const tabs = [...document.querySelectorAll('#tabs li')];
  const img = document.getElementById('tourImg');
  let cur = 0, timer = null, auto = !reduce;
  const show = (i) => {
    cur = i;
    tabs.forEach((li, k) => li.classList.toggle('on', k === i));
    img.classList.add('fade');
    setTimeout(() => { img.dataset.shot = tabs[i].dataset.shot; img.src = shot(tabs[i].dataset.shot); img.classList.remove('fade'); }, 220);
  };
  const tick = () => { clearTimeout(timer); if (auto) timer = setTimeout(() => { show((cur + 1) % tabs.length); tick(); }, 6000); };
  tabs.forEach((li, i) => li.addEventListener('click', () => {
    auto = false;
    document.getElementById('tabs').classList.add('paused');
    clearTimeout(timer);
    show(i);
  }));
  const tourObs = io((es) => es.forEach((e) => { if (e.isIntersecting) tick(); else clearTimeout(timer); }), { threshold: 0.3 });
  if (tourObs) tourObs.observe(document.getElementById('tour'));
})();
