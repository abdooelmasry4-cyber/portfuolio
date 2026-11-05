/* =========================================================================
   A-ELMASRY — Portfolio script (no libraries)
   ========================================================================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = window.PROJECTS || [];
  const E = window.EDITS || [];
  const C = window.EDITS_CLIENT || {};
  const touch = matchMedia('(hover: none)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const thumb = (id, w = 1280) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
  const embed = id => `https://drive.google.com/file/d/${id}/preview`;
  const playIco = '<span class="pbtn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = (p, w) => `<img loading="lazy" src="${p.thumb || thumb(p.driveId, w)}" alt="${esc(p.title)}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph',textContent:this.alt}))">`;

  /* ---------- Loader ---------- */
  const done = () => { $('#loader').classList.add('done'); document.body.classList.add('ready'); };
  window.addEventListener('load', () => setTimeout(done, 350));
  setTimeout(done, 2500);
  $('#yr').textContent = new Date().getFullYear();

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

  /* ---------- Featured rail ---------- */
  const feat = P.filter(p => p.featured).concat(P.filter(p => !p.featured).slice(0, 3));
  $('#featured').innerHTML = feat.map(p => `
    <article class="fcard" data-id="${p.id}" tabindex="0">
      ${img(p, 1600)}
      <div class="fc-copy"><div><small>${esc(p.subtitle || p.category)}</small><h3>${esc(p.title)}</h3></div>${playIco}</div>
    </article>`).join('');
  const rail = $('#featured');
  $$('[data-rail]').forEach(b => b.addEventListener('click', () => {
    const w = rail.querySelector('.fcard').offsetWidth + 22;
    rail.scrollBy({ left: w * +b.dataset.rail, behavior: 'smooth' });
  }));

  /* ---------- Editing reels ---------- */
  $('#editNote').textContent = C.note || '';
  $('#editClient').innerHTML = `${esc(C.name)} · <span class="ar">${esc(C.nameAr)}</span>`;
  const reelHTML = (e, i) => `
    <article class="reel" data-edit="${i}" tabindex="0">
      <img loading="lazy" src="${thumb(e.driveId, 600)}" alt="${esc(e.title)}" onerror="this.style.opacity=0">
      <span class="r-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
      <div class="r-copy"><b>${esc(e.titleAr)}</b><small>${esc(e.title)}</small></div>
    </article>`;
  const reels = $('#reels');
  if (touch || reduce) {
    reels.innerHTML = E.map(reelHTML).join('');
    Object.assign(reels.style, { animation: 'none', overflowX: 'auto', width: 'auto', padding: '0 20px', scrollSnapType: 'x mandatory' });
    $$('.reel', reels).forEach(r => r.style.scrollSnapAlign = 'center');
    $('.reels-wrap').style.mask = $('.reels-wrap').style.webkitMask = 'none';
  } else {
    reels.innerHTML = E.map(reelHTML).join('') + E.map(reelHTML).join('');
  }

  /* ---------- All work grid ---------- */
  const cats = ['All', ...new Set(P.map(p => p.category))];
  let cat = 'All', shown = 9;
  $('#filters').innerHTML = cats.map(c => `<button role="tab" class="${c === 'All' ? 'on' : ''}" data-cat="${c}">${c}</button>`).join('');
  const grid = $('#grid'), more = $('#more');
  const render = () => {
    const list = P.filter(p => cat === 'All' || p.category === cat);
    grid.innerHTML = list.slice(0, shown).map((p, i) => `
      <article class="card" data-id="${p.id}" tabindex="0" style="animation-delay:${(i % 9) * 60}ms">
        <div class="thumb">${img(p, 900)}${playIco}</div>
        <h3>${esc(p.title)}</h3><p>${esc(p.subtitle || p.category)}</p>
      </article>`).join('');
    more.style.display = list.length > shown ? '' : 'none';
  };
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
    cat = b.dataset.cat; shown = 9; render();
  });
  more.addEventListener('click', () => { shown += 9; render(); });
  render();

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
    title: p.title, cat: [p.category, p.subtitle].filter(Boolean).join(' · '),
    desc: [p.desc, p.role && `Role — ${p.role}`].filter(Boolean).join('  ·  '), id: p.driveId,
    alt: p.altDriveId && [{ id: p.driveId, label: p.primaryLabel || 'V1' }, { id: p.altDriveId, label: p.altLabel || 'V2' }]
  });
  document.addEventListener('click', e => {
    const c = e.target.closest('.fcard,.card'); if (c) return openProject(P.find(p => p.id === c.dataset.id));
    const r = e.target.closest('.reel'); if (r) { const x = E[r.dataset.edit]; return open({ title: x.titleAr, cat: `Motion Editing · ${C.name}`, id: x.driveId, vert: true }); }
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

  /* ---------- Scroll-lit statement ---------- */
  const lit = $('#litText');
  lit.innerHTML = lit.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  const words = $$('.w', lit);

  /* ---------- Bento spotlight ---------- */
  $$('.tile').forEach(t => t.addEventListener('pointermove', e => {
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', `${e.clientX - r.left}px`); t.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  /* ---------- Scroll-driven effects ---------- */
  const stage = $('#heroStage'), frame = $('#heroFrame'), prog = $('#progress'), steps = $('#steps'), lis = $$('li', steps);
  const secs = $$('main section[id]'), links = $$('.nav-links a');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    nav.classList.toggle('solid', y > 20 || mmenu.classList.contains('open'));
    prog.style.transform = `scaleX(${y / (document.documentElement.scrollHeight - vh) || 0})`;

    // hero: card grows to full-bleed
    const sr = stage.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh - sr.top) / (vh * 1.1)));
    frame.style.setProperty('--p', reduce ? 1 : p.toFixed(3));

    // statement words
    const lr = lit.getBoundingClientRect();
    const lp = Math.min(1, Math.max(0, (vh * .85 - lr.top) / (lr.height + vh * .35)));
    const n = Math.round(lp * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));

    // process line
    const pr = steps.getBoundingClientRect();
    const fp = Math.min(1, Math.max(0, (vh * .6 - pr.top) / pr.height));
    steps.style.setProperty('--fill', fp.toFixed(3));
    lis.forEach(li => li.classList.toggle('on', li.getBoundingClientRect().top < vh * .62));

    // active nav link
    let cur = '';
    secs.forEach(s => { if (s.getBoundingClientRect().top < vh * .4) cur = s.id; });
    if (cur === 'all') cur = 'work';
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
