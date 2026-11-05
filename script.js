/* =========================================================================
   A-ELMASRY — Portfolio script (no libraries) · bilingual AR / EN
   ========================================================================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = window.PROJECTS || [];
  const PA = window.PROJECTS_AR || {};
  const CA = window.CATS_AR || {};
  const E = window.EDITS || [];
  const C = window.EDITS_CLIENT || {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Language ---------- */
  let lang = 'en';
  try { lang = localStorage.getItem('lang') || ''; } catch (e) {}
  if (!lang) lang = (navigator.language || '').startsWith('ar') ? 'ar' : 'en';
  const AR = () => lang === 'ar';
  const T = (en, ar) => (AR() && ar ? ar : en);

  const thumb = (id, w = 1280) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
  const embed = id => `https://drive.google.com/file/d/${id}/preview`;
  const playIco = '<span class="pbtn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ph = "this.replaceWith(Object.assign(document.createElement('div'),{className:'ph',textContent:this.alt}))";
  const pt = p => T(p.title, PA[p.id] && PA[p.id].t);
  const ps = p => T(p.subtitle || p.category, PA[p.id] && PA[p.id].s);
  const img = (p, w) => `<img loading="lazy" src="${p.thumb || thumb(p.driveId, w)}" alt="${esc(pt(p))}" onerror="${ph}">`;

  /* ---------- Loader ---------- */
  const done = () => { $('#loader')?.classList.add('done'); document.body.classList.add('ready'); };
  window.addEventListener('load', () => setTimeout(done, 350));
  setTimeout(done, 2500);
  if ($('#yr')) $('#yr').textContent = new Date().getFullYear();

  /* ---------- Nav ---------- */
  const nav = $('#nav'), burger = $('#burger'), mmenu = $('#mmenu');
  const toggleMenu = open => {
    burger.setAttribute('aria-expanded', open);
    mmenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    nav.classList.toggle('solid', open || scrollY > 20);
  };
  burger.addEventListener('click', () => toggleMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', mmenu).forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ---------- Renderers ---------- */
  const rail = $('#featured');
  const renderFeatured = () => {
    if (!rail) return;
    const feat = P.filter(p => p.featured).concat(P.filter(p => !p.featured).slice(0, 3));
    rail.innerHTML = feat.map(p => `
      <article class="fcard" data-id="${p.id}" tabindex="0">
        ${img(p, 1600)}
        <div class="fc-copy"><div><small>${esc(ps(p))}</small><h3>${esc(pt(p))}</h3></div>${playIco}</div>
      </article>`).join('');
  };
  $$('[data-rail]').forEach(b => b.addEventListener('click', () => {
    const w = rail.querySelector('.fcard').offsetWidth + 22;
    rail.scrollBy({ left: w * +b.dataset.rail * (AR() ? -1 : 1), behavior: 'smooth' });
  }));

  const reels = $('#reels');
  const renderReels = () => {
    if ($('#editNote')) $('#editNote').textContent = T(C.note, C.noteAr);
    if ($('#editClient')) $('#editClient').innerHTML = AR() ? `<span class="ar">${esc(C.nameAr)}</span> · ${esc(C.name)}` : `${esc(C.name)} · <span class="ar">${esc(C.nameAr)}</span>`;
    if (!reels) return;
    const lim = +reels.dataset.limit || E.length;
    reels.innerHTML = E.slice(0, lim).map((e, i) => `
      <article class="card vcard reel" data-edit="${i}" tabindex="0" style="animation-delay:${(i % 8) * 60}ms">
        <div class="thumb"><img loading="lazy" src="${e.thumb || thumb(e.driveId, 700)}" alt="${esc(e.titleAr)}" onerror="this.onerror=null;this.src='${thumb(e.driveId, 700)}'">${playIco}</div>
        <span class="v-tag">${esc(T(e.tag, e.tagAr))}</span>
        <h3>${esc(T(e.title, e.titleAr))}</h3><p>${esc(T(e.desc, e.descAr))}</p>
      </article>`).join('');
  };

  const grid = $('#grid'), more = $('#more');
  let cat = 'All', shown = 9;
  const renderGrid = () => {
    if (!grid) return;
    const cats = ['All', ...new Set(P.map(p => p.category))];
    $('#filters').innerHTML = cats.map(c => `<button role="tab" class="${c === cat ? 'on' : ''}" data-cat="${c}">${esc(T(c, CA[c]))}</button>`).join('');
    const list = P.filter(p => cat === 'All' || p.category === cat);
    grid.innerHTML = list.slice(0, shown).map((p, i) => `
      <article class="card" data-id="${p.id}" tabindex="0" style="animation-delay:${(i % 9) * 60}ms">
        <div class="thumb">${img(p, 900)}${playIco}</div>
        <h3>${esc(pt(p))}</h3><p>${esc(ps(p))}</p>
      </article>`).join('');
    more.style.display = list.length > shown ? '' : 'none';
  };
  if (grid) {
    $('#filters').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      cat = b.dataset.cat; shown = 9; renderGrid();
    });
    more.addEventListener('click', () => { shown += 9; renderGrid(); });
  }

  const lit = $('#litText');
  let words = [];
  const splitLit = () => {
    if (!lit) return;
    lit.innerHTML = lit.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
    words = $$('.w', lit);
  };

  /* ---------- Apply language ---------- */
  const applyLang = () => {
    const h = document.documentElement;
    h.lang = lang; h.dir = AR() ? 'rtl' : 'ltr';
    $$('[data-ar]').forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = AR() ? el.dataset.ar : el.dataset.en;
    });
    $$('[data-lang-toggle]').forEach(b => b.textContent = b.classList.contains('lang-m') ? (AR() ? 'English' : 'العربية') : (AR() ? 'EN' : 'ع'));
    document.title = AR() ? (document.body.dataset.titleAr || 'المصري — صانع محتوى بالذكاء الاصطناعي') : (document.body.dataset.titleEn || document.title);
    renderFeatured(); renderReels(); renderGrid(); splitLit();
    if (rail) rail.scrollLeft = 0;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    onScroll();
  };
  if (!document.body.dataset.titleEn) document.body.dataset.titleEn = document.title;
  $$('[data-lang-toggle]').forEach(b => b.addEventListener('click', () => { lang = AR() ? 'en' : 'ar'; applyLang(); }));

  /* ---------- Modal ---------- */
  const modal = $('#modal'), box = $('.m-box', modal), media = $('#mMedia'), sw = $('#mSwitch');
  let lastFocus;
  const open = ({ title, cat, desc, id, alt, vert }) => {
    lastFocus = document.activeElement;
    $('#mTitle').textContent = title; $('#mCat').textContent = cat || ''; $('#mDesc').textContent = desc || '';
    box.classList.toggle('vert', !!vert);
    const set = vid => media.innerHTML = `<iframe src="${embed(vid)}" allow="autoplay; fullscreen" allowfullscreen title="${esc(title)}"></iframe>`;
    set(id);
    sw.innerHTML = alt ? alt.map((a, i) => `<button class="${i ? '' : 'on'}" data-v="${a.id}">${a.label}</button>`).join('') : '';
    modal.hidden = false; document.body.style.overflow = 'hidden';
    $('[data-close].circ', modal).focus();
    sw.onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('button', sw).forEach(x => x.classList.toggle('on', x === b)); set(b.dataset.v); };
  };
  const close = () => { modal.hidden = true; media.innerHTML = ''; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
  modal.addEventListener('click', e => e.target.closest('[data-close]') && close());
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) close(); });

  const openProject = p => open({
    title: pt(p), cat: [T(p.category, CA[p.category]), ps(p)].filter(Boolean).join(' · '),
    desc: AR() ? (PA[p.id] && PA[p.id].d) || p.desc : [p.desc, p.role && `Role — ${p.role}`].filter(Boolean).join('  ·  '),
    id: p.driveId,
    alt: p.altDriveId && [{ id: p.driveId, label: p.primaryLabel || 'V1' }, { id: p.altDriveId, label: p.altLabel || 'V2' }]
  });
  document.addEventListener('click', e => {
    const r = e.target.closest('.reel');
    if (r) { const x = E[r.dataset.edit]; return open({ title: T(x.title, x.titleAr), cat: `${T(x.tag, x.tagAr)} · ${T(C.name, C.nameAr)}`, desc: T(x.desc, x.descAr), id: x.driveId, vert: true }); }
    const c = e.target.closest('.fcard,.card'); if (c) return openProject(P.find(p => p.id === c.dataset.id));
    const h = e.target.closest('[data-play]'); if (h) { const p = P.find(p => p.driveId === h.dataset.play); return p ? openProject(p) : open({ title: h.dataset.title, id: h.dataset.play }); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.fcard,.card,.reel')) e.target.click(); });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Counters ---------- */
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, to = +el.dataset.count, t0 = performance.now(), dur = 1600;
    const step = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))); k < 1 && requestAnimationFrame(step); };
    reduce ? el.textContent = to : requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- Bento spotlight ---------- */
  $$('.tile').forEach(t => t.addEventListener('pointermove', e => {
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', `${e.clientX - r.left}px`); t.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  /* ---------- Scroll-driven effects ---------- */
  const stage = $('#heroStage'), frame = $('#heroFrame'), prog = $('#progress'), steps = $('#steps'), lis = steps ? $$('li', steps) : [];
  const secs = $$('main section[id]'), links = $$('.nav-links a');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    nav.classList.toggle('solid', y > 20 || mmenu.classList.contains('open'));
    if (prog) prog.style.transform = `scaleX(${y / (document.documentElement.scrollHeight - vh) || 0})`;
    if (stage) {
      const sr = stage.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - sr.top) / (vh * 1.1)));
      frame.style.setProperty('--p', reduce ? 1 : p.toFixed(3));
    }
    if (lit) {
      const lr = lit.getBoundingClientRect();
      const lp = Math.min(1, Math.max(0, (vh * .85 - lr.top) / (lr.height + vh * .35)));
      const n = Math.round(lp * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    }
    if (steps) {
      const pr = steps.getBoundingClientRect();
      steps.style.setProperty('--fill', Math.min(1, Math.max(0, (vh * .6 - pr.top) / pr.height)).toFixed(3));
      lis.forEach(li => li.classList.toggle('on', li.getBoundingClientRect().top < vh * .62));
    }
    let cur = '';
    secs.forEach(s => { if (s.getBoundingClientRect().top < vh * .4) cur = s.id; });
    if (cur === 'all') cur = 'work';
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href').endsWith('#' + cur)));
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  applyLang();
})();
