/* Reusable image gallery + lightbox.  Gallery.mount(element, project)
   Look and layout live in css/style.css (section "Project gallery and lightbox"). */
window.Gallery = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Accepts 'path' or { src, caption } and returns clean { src, caption, alt } objects. */
  const normalise = p => (p.gallery || []).map((x, i) => {
    const o = typeof x === 'string' ? { src: x } : x;
    return o && o.src ? { src: o.src, caption: o.caption || '', alt: o.caption || `${p.title}, image ${i + 1}` } : null;
  }).filter(Boolean);

  /* ---------- Lightbox (built once, reused for every image) ---------- */
  let lb, list = [], idx = 0, opener = null;
  const build = () => {
    lb = document.createElement('div');
    lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Image viewer');
    lb.innerHTML = '<button type="button" class="x" aria-label="Close">&times;</button><button type="button" class="pv" aria-label="Previous image">&lsaquo;</button><figure class="lb-f"><img alt=""><figcaption></figcaption></figure><button type="button" class="nx" aria-label="Next image">&rsaquo;</button><p class="lb-n" aria-live="polite"></p>';
    document.body.append(lb);
    const img = lb.querySelector('img');
    img.onerror = () => { lb.querySelector('figcaption').textContent = 'This image could not be loaded.' };
    lb.querySelector('.x').onclick = close;
    lb.querySelector('.pv').onclick = () => go(-1);
    lb.querySelector('.nx').onclick = () => go(1);
    lb.onclick = e => { if (e.target === lb) close() };
    /* swipe on touch screens */
    let sx = null;
    lb.addEventListener('touchstart', e => { sx = e.touches.length === 1 ? e.touches[0].clientX : null }, { passive: true });
    lb.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1) }, { passive: true });
    /* keyboard: arrows, Home/End, Escape, and Tab kept inside the dialog */
    addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'Home') { idx = 0; show() }
      else if (e.key === 'End') { idx = list.length - 1; show() }
      else if (e.key === 'Tab') {
        const f = [...lb.querySelectorAll('button')].filter(b => b.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
        else if (!lb.contains(document.activeElement)) { e.preventDefault(); first.focus() }
      }
    });
  };
  const show = () => {
    const it = list[idx], img = lb.querySelector('img');
    lb.querySelector('figcaption').textContent = it.caption;
    img.alt = it.alt; img.src = it.src;
    lb.querySelector('.lb-n').textContent = `${idx + 1} / ${list.length}`;
    const multi = list.length > 1;
    lb.querySelector('.pv').hidden = lb.querySelector('.nx').hidden = !multi;
    if (multi) [1, -1].forEach(d => { new Image().src = list[(idx + d + list.length) % list.length].src }); /* preload neighbours */
  };
  const go = d => { if (list.length < 2) return; idx = (idx + d + list.length) % list.length; show() };
  const open = (items, i, from) => {
    if (!lb) build();
    list = items; idx = i; opener = from;
    show(); lb.classList.add('open'); document.body.classList.add('lb-open'); lb.querySelector('.x').focus();
  };
  function close() {
    lb.classList.remove('open'); document.body.classList.remove('lb-open');
    if (opener && document.contains(opener)) opener.focus();
  }

  /* ---------- Grid ---------- */
  /* mount(el, project, hero): el = grid container (may be null), hero = optional main-image button
     that joins the same lightbox as the first image. */
  const mount = (el, project, hero) => {
    const items = normalise(project);
    let grid = null;
    const tiles = () => grid ? [...grid.querySelectorAll('.pg-b')] : [];
    const lead = () => { const im = hero && hero.querySelector('img'); return im ? [{ src: im.currentSrc || im.src, alt: im.alt, caption: '' }] : [] };
    const all = () => lead().concat(tiles().map(t => { const im = t.querySelector('img'); return { src: im.currentSrc || im.src, alt: im.alt, caption: t.dataset.caption } }));

    if (el && items.length) {
      el.innerHTML = `<ul class="pg n${Math.min(items.length, 3)}">${items.map((it, i) => `<li class="pg-i"><button type="button" class="pg-b" data-caption="${esc(it.caption)}" aria-label="Enlarge image ${i + 1}${it.caption ? ': ' + esc(it.caption) : ''}"><img src="${esc(it.src)}" alt="${esc(it.alt)}" decoding="async" ${i < 3 ? '' : 'loading="lazy"'}></button>${it.caption ? `<p class="pg-c">${esc(it.caption)}</p>` : ''}</li>`).join('')}</ul>`;
      grid = el.querySelector('.pg');
      /* Keep each image's own proportions: once loaded, its frame takes the image's aspect ratio. */
      const loaded = img => { const b = img.parentNode; b.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`; b.classList.add('ok') };
      /* Missing image: drop its tile quietly; if none are left, say so. */
      const failed = img => {
        img.closest('.pg-i').remove();
        if (!grid.children.length) el.innerHTML = '<p class="todo">Images coming soon.</p>';
        else grid.className = `pg n${Math.min(grid.children.length, 3)}`;
      };
      grid.querySelectorAll('img').forEach(img => {
        img.addEventListener('load', () => loaded(img));
        img.addEventListener('error', () => failed(img));
        if (img.complete) img.naturalWidth ? loaded(img) : failed(img);
      });
      grid.addEventListener('click', e => { const b = e.target.closest('.pg-b'); if (b) open(all(), lead().length + tiles().indexOf(b), b) });
    }
    if (hero) hero.addEventListener('click', () => { const l = all(); if (l.length) open(l, 0, hero) });
  };

  return { mount, esc };
})();
