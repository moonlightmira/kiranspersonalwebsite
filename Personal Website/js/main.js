/* Renders all content from js/data.js and wires up interactions. */
const S = window.SITE, $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} } };
const fmt = d => !d ? '' : new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/* ----- Hero & About ----- */
$('#tagline').textContent = S.profile.tagline;
$('#intro').textContent = S.profile.intro;
$('#photo').src = S.profile.photo;
$('#location').textContent = S.profile.location;
$('#aboutText').innerHTML = S.about.paragraphs.map(p => `<p>${esc(p)}</p>`).join('');
$('#factsTitle').textContent = S.about.factsTitle;
$('#facts').innerHTML = S.about.facts.map(f => `<li class="fact"><small>${esc(f.label)}</small>${f.cover ? `<div class="album"><img src="${esc(f.cover)}" alt="${esc(f.title)} album cover" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'cover-ph',textContent:'♪'}))"><div><b>${esc(f.title)}</b><br>${esc(f.artist)}<br><span>${esc(f.text)}</span></div></div>` : `<p>${esc(f.text)}</p>`}</li>`).join('');
$('#year').textContent = new Date().getFullYear();

/* ----- Education ----- */
$('#timeline').innerHTML = S.education.map(e => `<li><span class="hand">${esc(e.period)}</span><h3>${esc(e.school)}</h3><p>${esc(e.program)}</p><p class="muted">${esc(e.summary)}</p><div class="edu-groups">${e.groups.map(g => `<div><h4>${esc(g.title)}</h4><ul>${g.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div></li>`).join('');

/* ----- Skills ----- */
$('#skillCols').innerHTML = Object.entries(S.skills).map(([t, l]) => `<div><h3>${esc(t)}</h3><div class="tags">${l.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div></div>`).join('');

/* ----- Filter chips helper ----- */
function chips(el, cats, onPick) {
  el.innerHTML = ['All', ...cats].map((c, i) => `<button class="chip${i ? '' : ' on'}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  el.onclick = e => { const b = e.target.closest('.chip'); if (!b) return; el.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === b)); onPick(b.dataset.c); };
}

/* ----- Modal ----- */
const modal = $('#modal');
const openModal = html => { $('#modalBody').innerHTML = html; if (!modal.open) modal.showModal(); };
$('#close').onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

/* ----- Project icons (shown on cards instead of a letter) ----- */
const svg = p => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICONS = {
  'Accounting Projects': svg('<rect x="10" y="5" width="28" height="38" rx="4"/><rect x="15" y="10" width="18" height="8" rx="1"/><g fill="currentColor" stroke="none"><circle cx="17" cy="26" r="1.8"/><circle cx="24" cy="26" r="1.8"/><circle cx="31" cy="26" r="1.8"/><circle cx="17" cy="33" r="1.8"/><circle cx="24" cy="33" r="1.8"/><circle cx="31" cy="33" r="1.8"/></g>'),
  'Financial Management': svg('<ellipse cx="24" cy="12" rx="12" ry="5"/><path d="M12 12v8c0 2.8 5.4 5 12 5s12-2.2 12-5v-8M12 20v8c0 2.8 5.4 5 12 5s12-2.2 12-5v-8M12 28v8c0 2.8 5.4 5 12 5s12-2.2 12-5v-8"/>'),
  'Spreadsheet Projects': svg('<rect x="6" y="8" width="36" height="32" rx="3"/><path d="M6 19h36M6 29h36M20 8v32"/>'),
  'Business Management Systems': svg('<path d="M24 6l16 9v18l-16 9-16-9V15zM8 15l16 9 16-9M24 24v18"/>'),
  'Digital Business': svg('<rect x="14" y="5" width="20" height="38" rx="4"/><path d="M21 37h6"/>'),
  'Creative Projects': svg('<rect x="5" y="14" width="38" height="26" rx="4"/><circle cx="24" cy="27" r="7"/><path d="M17 14l3-5h8l3 5"/>')
};
const icon = c => ICONS[c] || svg('<path d="M24 6l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/>');

/* ----- Projects ----- */
function drawProjects(cat = 'All') {
  const list = S.projects.filter(p => cat === 'All' || p.category === cat);
  $('#projGrid').innerHTML = list.length ? list.map(p => { const i = S.projects.indexOf(p);
    return `<button class="proj" data-i="${i}"><div class="thumb">${icon(p.category)}${p.image ? `<img src="${esc(p.image)}" alt="" onerror="this.remove()">` : ''}</div><div class="body"><small>${esc(p.category)}</small><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p></div></button>`; }).join('')
    : '<p class="sub">No projects in this category yet. Add one in js/data.js.</p>';
}
chips($('#projFilter'), S.projectCategories, drawProjects); drawProjects();
$('#projGrid').onclick = e => { const b = e.target.closest('.proj'); if (!b) return; const p = S.projects[b.dataset.i];
  openModal(`<small>${esc(p.category)}</small><h2>${esc(p.title)}</h2><h3 class="mh">Tujuan</h3><p>${esc(p.goal)}</p><h3 class="mh">Hasil Proyek</h3><p>${esc(p.result)}</p>${p.tools.length ? `<p><b>Tools &amp; modules:</b> ${esc(p.tools.join(', '))}</p>` : ''}${p.link ? `<a class="btn solid" href="${esc(p.link)}" target="_blank" rel="noopener">View project</a>` : ''}`); };

/* ----- Journal ----- */
const posts = [...S.journal].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
$('#journalGrid').innerHTML = posts.map((a, i) => `<button class="art" data-i="${i}"><small>${esc(a.category)}</small><h3>${esc(a.title)}</h3><time>${fmt(a.date)}</time><p>${esc(a.summary)}</p></button>`).join('');
$('#journalGrid').onclick = e => { const b = e.target.closest('.art'); if (!b) return; const a = posts[b.dataset.i];
  openModal(`<small>${esc(a.category)}${a.date ? ' · ' + fmt(a.date) : ''}</small><h2>${esc(a.title)}</h2><div class="read">${a.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>`); };

/* ----- Currently & Quotes ----- */
let qs = [...S.notes, ...store.get('fina-notes', [])], qCat = 'All';
function drawQ() {
  $('#qGrid').innerHTML = qs.map((q, i) => ({ q, i })).filter(({ q }) => qCat === 'All' || q.cat === qCat)
    .map(({ q, i }) => `<button class="sticky" style="--r:${((i * 37) % 9 - 4)}deg" aria-expanded="false"><small>${esc(q.cat)}</small>${esc(q.q)}<span class="more">${esc(q.note)}</span></button>`).join('')
    || '<p>Nothing here yet. Add one below.</p>';
}
chips($('#qFilter'), S.noteCategories, c => { qCat = c; drawQ(); }); drawQ();
$('#qCat').innerHTML = S.noteCategories.map(c => `<option>${esc(c)}</option>`).join('');
$('#qGrid').onclick = e => { const b = e.target.closest('.sticky'); if (b) { b.classList.toggle('open'); b.setAttribute('aria-expanded', b.classList.contains('open')); } };
$('#qForm').onsubmit = e => { e.preventDefault();
  const q = { q: $('#qText').value.trim(), cat: $('#qCat').value, note: 'Add your thoughts here.' };
  if (!q.q) return; qs.push(q); store.set('fina-notes', store.get('fina-notes', []).concat(q)); $('#qText').value = '';
  qCat = 'All'; $('#qFilter').querySelectorAll('.chip').forEach((x, i) => x.classList.toggle('on', !i)); drawQ(); };

/* ----- Contact ----- */
$('#closing').textContent = S.contact.closing;
$('#links').innerHTML = `<a href="mailto:${esc(S.contact.email)}">${esc(S.contact.email)}</a>` + S.contact.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('');
$('#mailBtn').href = `mailto:${S.contact.email}?subject=Hello%20Fina`;

/* ----- Theme ----- */
const root = document.documentElement;
root.dataset.theme = store.get('fina-theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
$('#theme').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; store.set('fina-theme', root.dataset.theme); };

/* ----- Mobile menu, active link, back-to-top, reveal ----- */
const menu = $('#menu'), burger = $('#burger');
burger.onclick = () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
menu.onclick = e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } };
const links = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(s => spy.observe(s));
const topBtn = $('#top'); addEventListener('scroll', () => topBtn.classList.toggle('show', scrollY > 600), { passive: true });
topBtn.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
const rv = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } }), { threshold: .12 });
document.querySelectorAll('#about .about-grid,#education .timeline,#skills .skill-cols,#journal .mag').forEach(el => { el.classList.add('reveal'); rv.observe(el); });

/* ----- Bunny says hi ----- */
const bunny = $('#bunny'), bubble = $('#bubble');
bunny.onclick = () => {
  bubble.textContent = S.bunnyLines[Math.floor(Math.random() * S.bunnyLines.length)]; bubble.classList.add('show');
  clearTimeout(bunny.t); bunny.t = setTimeout(() => bubble.classList.remove('show'), 2800);
  bunny.classList.remove('hop'); void bunny.offsetWidth; bunny.classList.add('hop');
};

/* ----- Moments gallery (click a photo to enlarge; arrows / buttons to browse) ----- */
const shots = S.gallery || []; let cur = 0;
$('#gallery').innerHTML = shots.map((g, i) => `<button class="polaroid" data-i="${i}" style="--r:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg"><img src="${esc(g.src)}" alt="${esc(g.alt)}"></button>`).join('');
function showShot(i) {
  cur = (i + shots.length) % shots.length; const g = shots[cur];
  openModal(`<figure class="shot"><img src="${esc(g.src)}" alt="${esc(g.alt)}"></figure><div class="pager"><button class="btn" data-go="-1">Prev</button><span>${cur + 1} / ${shots.length}</span><button class="btn" data-go="1">Next</button></div>`);
  modal.dataset.gallery = '1';
}
$('#gallery').onclick = e => { const b = e.target.closest('.polaroid'); if (b) showShot(+b.dataset.i); };
$('#modalBody').onclick = e => { const b = e.target.closest('[data-go]'); if (b) showShot(cur + +b.dataset.go); };
addEventListener('keydown', e => { if (modal.open && modal.dataset.gallery === '1' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) showShot(cur + (e.key === 'ArrowRight' ? 1 : -1)); });
modal.addEventListener('close', () => { delete modal.dataset.gallery; });
