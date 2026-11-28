const S = window.SITE, $ = s => document.querySelector(s), q = new URLSearchParams(location.search);
S.projects = window.PROJECTS || [];
const arrow = '<svg class="arr" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/></svg>';
const tel = p => 'tel:' + p.replace(/[^\d+]/g, '');
const enqUrl = (k, v) => 'enquire.html?' + k + '=' + encodeURIComponent(v);
const pic = (s, a, c = '') => `<div class="ph ${c}"><img src="${s}" alt="${a}" loading="lazy" onerror="this.remove()"></div>`;
const card = (h, i, t, s, p, b) => `<a class="card reveal" href="${h}">${b ? `<span class="badge">${b}</span>` : ''}${i ? `<img src="${i}" alt="" loading="lazy" onerror="this.remove()">` : ''}<div><small>${s}</small><h3>${t}</h3>${p ? `<p>${p}</p>` : ''}</div></a>`;
const cat = s => S.categories.find(c => c.slug === s) || S.categories[0];
const pcard = p => card('project.html?p=' + encodeURIComponent(p.id), p.image, p.title, [p.location, cat(p.category).title].filter(Boolean).join(' · '), p.summary, p.sample ? 'Sample project' : '');
const links = [['Home', 'index.html'], ['Portfolio', 'portfolio.html'], ['Services', 'services.html'], ['About', 'about.html']];
const pg = document.body.dataset.page, cur = { home: 'Home', portfolio: 'Portfolio', category: 'Portfolio', project: 'Portfolio', services: 'Services', service: 'Services', about: 'About', enquire: 'Enquire' }[pg];
const logo = `<a class="logo" href="index.html">ARALB<span>Electrical</span></a>`;
$('#hd').innerHTML = `<header class="hd"><div class="wrap hd-in">${logo}<button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><i></i><i></i></button><nav id="nav" aria-label="Main">${links.map(([t, h]) => `<a href="${h}"${t === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<a class="btn" href="enquire.html"${cur === 'Enquire' ? ' aria-current="page"' : ''}>Enquire</a></nav></div></header>`;
$('#ft').innerHTML = `<footer class="ft"><div class="wrap"><div class="ft-g"><div>${logo}<p>Electrical design and installation for residential and commercial clients.</p></div><div><h4>Explore</h4><ul>${[...links, ['Enquire', 'enquire.html']].map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div><div><h4>Services</h4><ul>${S.services.map(s => `<li><a href="service.html?s=${encodeURIComponent(s.slug)}">${s.title}</a></li>`).join('')}</ul></div><div><h4>Contact</h4><ul><li><a href="mailto:${S.email}">${S.email}</a></li><li><a href="${tel(S.phone)}">${S.phone}</a></li></ul><p class="btns"><a class="btn" href="enquire.html">Start an enquiry</a></p></div></div><div class="ft-b"><span>&copy; ${new Date().getFullYear()} ${S.name}</span><a href="privacy.html">Privacy policy</a></div></div></footer>`;
const b = $('.burger'), n = $('#nav'), tog = o => { o = o ?? !n.classList.contains('open'); n.classList.toggle('open', o); document.body.classList.toggle('menu', o); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); if (o) n.querySelector('a').focus() };
b.onclick = () => tog(); n.onclick = e => { if (e.target.closest('a')) tog(false) };
addEventListener('keydown', e => { if (e.key === 'Escape' && n.classList.contains('open')) { tog(false); b.focus() } });
matchMedia('(min-width:900px)').onchange = e => e.matches && tog(false);
const hdr = $('.hd'); let tick = false; const sc = () => { hdr.classList.toggle('scrolled', scrollY > 24); tick = false };
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(sc) } }, { passive: true }); sc();



const cta = `<section class="cta"><div class="wrap"><h2>Planning a project?</h2><p>Tell us about the space and what you want from it, and we will come back to you.</p><div class="btns"><a class="btn" href="enquire.html">Discuss your project</a></div></div></section>`;
const ctaFor = (t, href) => `<section class="cta"><div class="wrap"><h2>Planning something similar?</h2><p>Tell us about your project and we will come back to you.</p><div class="btns"><a class="btn" href="${href}">Enquire about ${t}</a></div></div></section>`;
const resolveImg = (img, base) => { if (/\.(jpe?g|png|webp|avif)$/i.test(base)) { img.src = base; return } const c = [...new Set([base, base.toLowerCase()])].flatMap(b => ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'].map(e => b + '.' + e)); let i = 0; const next = () => { if (i < c.length) img.src = c[i++]; else { img.onerror = null; img.removeAttribute('src') } }; img.onerror = next; next() };
const T = (v, t) => v ? v : `<span class="todo">${t}</span>`;
const LI = (a, t) => a && a.length ? `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>` : `<p class="todo">${t}</p>`;
const pages = {
  home() {
    $('#svc').innerHTML = S.services.map(s => card('service.html?s=' + s.slug, s.image, s.title, s.tag)).join(''); $('#feat').innerHTML = (S.projects.filter(p => !p.sample).concat(S.projects.filter(p => p.sample))).slice(0, 3).map(pcard).join('');
    $('#tq').innerHTML = S.testimonials.map(t => `<blockquote class="reveal"><p>${t.q}</p><cite><b>${t.by}</b>${t.tag ? `<span>${t.tag}</span>` : ''}</cite></blockquote>`).join('')
  },
  about() { const im = $('#ardi'); if (im) resolveImg(im, S.aboutImage) },
  portfolio() { $('#cats').innerHTML = S.categories.map(c => { const k = S.projects.filter(p => p.category === c.slug).length; return card('category.html?c=' + c.slug, c.image, c.title, k + (k === 1 ? ' project' : ' projects'), c.intro) }).join('') },
  category() { const c = cat(q.get('c')); document.title = c.title + ' | ' + S.name; $('#h').textContent = c.title; $('#i').textContent = c.intro; $('#list').innerHTML = S.projects.filter(p => p.category === c.slug).map(pcard).join('') || '<p>Projects will be added soon.</p>'; const e = $('#catEnq'); if (e) { e.href = enqUrl('type', c.title); e.textContent = 'Enquire about ' + c.title } },
  project() {
    const p = S.projects.find(x => x.id === q.get('p')) || S.projects[0], c = cat(p.category); document.title = p.title + ' | ' + S.name;
    const rel = S.projects.filter(x => x !== p).sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 3);
    const g = (p.gallery || []).map(x => typeof x === 'string' ? { src: x } : x).filter(x => x.src !== p.image);
    const missing = !p.overview || !p.work || !(p.highlights || []).length || !g.length;
    const note = p.sample ? '<p class="note">Sample project. Replace this text and the images with real project details (js/data.js).</p>' : missing ? '<p class="note">Some details for this project are still to be added. Fill in the highlighted fields in js/data.js.</p>' : '';
    const main = `<button type="button" class="ph gi wide" aria-label="Enlarge main image of ${p.title}"><img src="${p.image}" alt="${p.title}" ${p.focus ? `style="object-position:${p.focus}"` : ''} decoding="async" onerror="this.closest('.gi').classList.add('empty');this.remove()"></button>`;
    $('#main').innerHTML = `<div class="sub"><div class="wrap"><p><a href="portfolio.html">Portfolio</a> &middot; <a href="category.html?c=${c.slug}">${c.title}</a></p><h1>${p.title}</h1>${p.location ? `<p class="meta">${p.location}</p>` : ''}</div></div>
<div class="wrap pj-hero">${main}</div>
<section><div class="wrap">${note}<div class="pj-grid"><div class="pj-main"><small class="eyebrow">Overview</small><h2>About the project</h2><p>${T(p.overview, 'Project overview to be added.')}</p><h2>Electrical work carried out</h2><p>${T(p.work, 'Description of the electrical work to be added.')}</p>${p.scope && p.scope.length ? LI(p.scope) : ''}</div>
<aside class="pj-side" aria-label="Project summary"><dl><dt>Portfolio pillar</dt><dd><a href="category.html?c=${c.slug}">${c.title}</a></dd><dt>Location</dt><dd>${T(p.location, 'To be added')}</dd><dt>Highlights</dt><dd>${LI(p.highlights, 'Key features to be added.')}</dd></dl><a class="btn-enq" href="${enqUrl('type', c.title)}">Enquire about similar work${arrow}</a></aside></div></div></section>
${g.length ? `<section class="dark"><div class="wrap"><small class="eyebrow">Gallery</small><h2>The project in pictures</h2><div id="pj-gallery"></div></div></section>` : ''}
<section><div class="wrap"><h2>Related projects</h2><div class="grid">${rel.map(pcard).join('')}</div></div></section>${ctaFor(c.title, enqUrl('type', c.title))}`;
    Gallery.mount($('#pj-gallery'), { title: p.title, gallery: g }, $('.pj-hero .gi'))
  },
  services() { $('#list').innerHTML = S.services.map((s, i) => `<article class="split svc reveal ${i % 2 ? 'rev' : ''}">${pic(s.image, s.title)}<div><small class="eyebrow">${s.tag}</small><h2>${s.title}</h2><p class="lead">${s.summary}</p><p>${s.body}</p><div class="btns"><a class="btn-enq" href="${enqUrl('service', s.slug)}" aria-label="Enquire about ${s.title}">Enquire${arrow}</a><a class="link-more" href="service.html?s=${encodeURIComponent(s.slug)}">Read more</a></div></div></article>`).join('') },
  service() {
    const s = S.services.find(x => x.slug === q.get('s')) || S.services[0]; document.title = s.title + ' | ' + S.name; const rel = S.projects.filter(p => s.cats.includes(p.category)).slice(0, 3);
    $('#main').innerHTML = `<div class="sub"><div class="wrap"><h1>${s.title}</h1><p>${s.summary}</p></div></div><section><div class="wrap split">${pic(s.image, s.title)}<div><p>${s.body}</p><div class="btns"><a class="btn-enq" href="${enqUrl('service', s.slug)}">Enquire about this service${arrow}</a></div></div></div></section><section class="dark"><div class="wrap"><h2>Related projects</h2><div class="grid">${rel.map(pcard).join('') || '<p>Related projects will appear here.</p>'}</div><div class="btns"><a class="btn ghost" href="portfolio.html">View full portfolio</a></div></div></section>${cta}`
  },
  enquire() {
    const f = $('#cf'), st = $('#st'), ty = $('#ty');
    $('#ce').href = 'mailto:' + S.email; $('#ce-t').textContent = S.email; $('#cp').href = tel(S.phone); $('#cp-t').textContent = S.phone;
    ty.innerHTML = '<option value="">Select (optional)</option><optgroup label="Services">' + S.services.map(s => `<option value="${s.title}" data-s="${s.slug}">${s.title}</option>`).join('') + '</optgroup><optgroup label="Project type">' + S.categories.map(c => `<option>${c.title}</option>`).join('') + '</optgroup><option>Other</option>';
    const want = [...ty.options].find(o => (o.dataset.s && o.dataset.s === q.get('service')) || (q.get('type') && o.value === q.get('type')));
    if (want) { ty.value = want.value; $('#pre').innerHTML = `You are enquiring about <b>${want.value}</b>.`; $('#pre').hidden = false }
    const R = { name: v => v.trim().length > 1 || 'Enter your full name.', email: v => /^\S+@\S+\.\S+$/.test(v) || 'Enter a valid email address, for example name@example.com.', phone: v => !v || /^[+\d\s()-]{7,}$/.test(v) || 'Enter a valid phone number, or leave it blank.', message: v => v.trim().length > 9 || 'Describe your project in at least 10 characters.' };
    f.onsubmit = async e => {
      e.preventDefault(); const d = Object.fromEntries(new FormData(f)); if (d.website) return; let bad;
      for (const k in R) { const r = R[k](d[k] || ''), ok = r === true, el = f.elements[k]; el.setAttribute('aria-invalid', !ok); $('#e-' + k).textContent = ok ? '' : r; if (!ok && !bad) bad = el }
      if (bad) return bad.focus(); const btn = f.querySelector('button'), lab = btn.innerHTML; btn.disabled = true; btn.textContent = 'Sending...';
      try {
        if (S.formEndpoint) { const r = await fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) }); if (!r.ok) throw 0; st.textContent = 'Thank you. Your enquiry has been sent and we will be in touch shortly.'; f.reset() }
        else { st.textContent = 'Online sending is not connected yet. Your email app will open with your enquiry ready to send.'; location.href = `mailto:${S.email}?subject=${encodeURIComponent('Website enquiry from ' + d.name)}&body=${encodeURIComponent(`Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nProject type: ${d.type}\n\n${d.message}`)}` }
      }
      catch { st.textContent = 'Your enquiry could not be sent. Please email ' + S.email + ' directly.' }
      btn.disabled = false; btn.innerHTML = lab
    }
  }
};
pages[pg] && pages[pg]();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(x => io.observe(x));
