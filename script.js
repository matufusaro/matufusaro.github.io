'use strict';
const grid = document.querySelector('#project-grid');
const status = document.querySelector('#project-status');
const dialog = document.querySelector('#project-dialog');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
let projects = [];
let opener;
const illustrations = {
  dispatch: '<rect x="35" y="22" width="230" height="110" rx="6"/><path d="M35 43H265M52 59H110M52 74H92M52 89H105M130 113V59M130 113H249M141 99L165 84L185 91L214 62L244 70"/><circle cx="214" cy="62" r="4"/>',
  flow: '<rect x="18" y="55" width="65" height="45" rx="6"/><rect x="118" y="55" width="65" height="45" rx="6"/><rect x="218" y="55" width="65" height="45" rx="6"/><path d="M83 77H118M183 77H218M150 55V25H250V55M41 72H60M41 82H66M139 77L147 85L162 69M239 69V86M249 65V86M259 74V86"/>',
  bars: '<path d="M38 24V126H272M55 105L96 85L134 91L176 49L216 62L257 30"/><path opacity=".4" d="M60 122V112H78V122M100 122V95H118V122M140 122V101H158V122M180 122V70H198V122M220 122V82H238V122"/><circle cx="176" cy="49" r="4"/><circle cx="257" cy="30" r="4"/>',
  network: '<path opacity=".6" d="M50 35L150 75L250 30M50 115L150 75L250 120M150 75H265"/><circle cx="150" cy="75" r="24"/><circle cx="50" cy="35" r="13"/><circle cx="50" cy="115" r="13"/><circle cx="250" cy="30" r="13"/><circle cx="265" cy="75" r="9"/><circle cx="250" cy="120" r="13"/><path d="M142 76L148 83L160 67"/>',
  wave: '<path opacity=".3" d="M25 35H275M25 75H275M25 115H275"/><path d="M25 103L55 90L75 101L102 50L125 66L143 42L166 80L189 52L207 62L235 26L275 40"/><path opacity=".35" d="M25 115L55 110L75 112L102 95L125 102L143 89L166 98L189 76L207 84L235 63L275 72"/>',
  agents: '<circle cx="150" cy="75" r="26"/><rect x="28" y="23" width="38" height="32" rx="7"/><rect x="237" y="23" width="38" height="32" rx="7"/><rect x="28" y="101" width="38" height="32" rx="7"/><rect x="237" y="101" width="38" height="32" rx="7"/><path d="M66 39L126 62M66 117L126 88M174 62L237 39M174 88L237 117M141 70H144M156 70H159M140 83Q150 90 160 83"/>'
};
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
function safeUrl(value, localOnly = false) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value, document.baseURI);
    if (localOnly) return url.origin === location.origin && url.pathname.startsWith(new URL('.', document.baseURI).pathname) ? url.href : null;
    return url.protocol === 'https:' ? url.href : null;
  } catch { return null; }
}
function link(label, url) {
  const a = element('a', 'button secondary', label);
  a.href = url;
  if (new URL(url).origin !== location.origin) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  return a;
}
function render(filter = 'all') {
  grid.replaceChildren();
  const visible = projects.filter(p => filter === 'all' || p.category === filter);
  for (const project of visible) {
    const card = element('article', 'project-card');
    const art = element('div', 'project-art');
    // Only fixed local SVG illustrations enter innerHTML. JSON content uses textContent.
    art.innerHTML = `<svg viewBox="0 0 300 150" aria-hidden="true">${illustrations[project.visual] || illustrations.network}</svg>`;
    art.append(element('span', 'art-label', 'GRÁFICO CONCEPTUAL'));
    const body = element('div', 'project-body');
    body.append(element('h3', '', project.name), element('p', 'project-subtitle', project.subtitle), element('p', 'project-description', project.description));
    const bottom = element('div', 'project-bottom');
    bottom.append(element('span', '', project.status || ''));
    const button = element('button', 'detail-button', 'Ver proyecto');
    button.setAttribute('aria-label', `Ver proyecto ${project.name}`);
    button.addEventListener('click', () => openProject(project, button));
    bottom.append(button); body.append(bottom); card.append(art, body); grid.append(card);
  }
  status.textContent = `${visible.length} proyectos · Seleccioná uno para conocer el enfoque.`;
}
function openProject(project, trigger) {
  opener = trigger;
  const content = document.querySelector('#dialog-content');
  content.replaceChildren(element('p', 'eyebrow', project.subtitle));
  const title = element('h2', '', project.name); title.id = 'dialog-title'; content.append(title);
  if (project.status) content.append(element('span', 'tag', project.status));
  content.append(element('p', '', project.description));
  for (const [label, value] of [['Problemática', project.problem], ['Solución / enfoque', project.solution]]) {
    if (value) content.append(element('h3', '', label), element('p', '', value));
  }
  if (project.technologies?.length) content.append(element('h3', '', 'Tecnologías y métodos'), element('p', '', project.technologies.join(' · ')));
  const actions = element('div', 'actions');
  for (const [label, value] of [['Repositorio público', project.repository], ['Ver aplicación', project.demo]]) {
    const url = safeUrl(value); if (url) actions.append(link(label, url));
  }
  content.append(actions);
  for (const media of project.images || []) {
    const url = safeUrl(media.src, true); if (!url) continue;
    const img = element('img'); img.src = url; img.alt = media.alt || project.name; img.loading = 'lazy';
    img.addEventListener('error', () => img.remove()); content.append(img);
  }
  const videoUrl = safeUrl(project.video, true);
  if (videoUrl) {
    const video = element('video'); video.src = videoUrl; video.controls = true; video.preload = 'metadata';
    video.setAttribute('aria-label', `Demostración de ${project.name}`);
    video.addEventListener('error', () => video.remove()); content.append(video);
  }
  dialog.showModal(); dialog.scrollTop = 0; document.body.classList.add('modal-open');
}
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const box = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  dialog.querySelectorAll('video').forEach(video => video.pause());
  document.body.classList.remove('modal-open'); opener?.focus();
});
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); navigation.classList.remove('open'); }
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('open', open); });
navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); menu.focus(); } });
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(other => { other.classList.toggle('active', other === button); other.setAttribute('aria-pressed', String(other === button)); });
  render(button.dataset.filter);
}));
const portrait = document.querySelector('#portrait');
function portraitFallback() { portrait.hidden = true; document.querySelector('.portrait-fallback').hidden = false; }
portrait.addEventListener('error', portraitFallback);
if (portrait.complete && !portrait.naturalWidth) portraitFallback();
async function loadProjects() {
  try {
    const response = await fetch('data/projects.json'); if (!response.ok) throw new Error('Projects unavailable');
    const data = await response.json(); if (!Array.isArray(data)) throw new Error('Invalid projects');
    projects = data; render();
  } catch {
    status.textContent = 'No se pudieron cargar los proyectos. Recargá la página o consultá GitHub.';
    document.querySelectorAll('.filter').forEach(button => { button.disabled = true; });
  }
}
async function loadProfile() {
  try {
    const response = await fetch('data/profile.json'); if (!response.ok) return;
    const profile = await response.json(); const contacts = document.querySelector('#contact-links');
    const linkedin = safeUrl(profile.linkedin); if (linkedin && new URL(linkedin).hostname.match(/(^|\.)linkedin\.com$/)) contacts.append(link('LinkedIn', linkedin));
    if (typeof profile.email === 'string' && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(profile.email)) {
      const a = element('a', 'button secondary', 'Escribime'); a.href = `mailto:${profile.email}`; contacts.append(a);
    }
    const cv = safeUrl(profile.cv, true);
    if (cv && new URL(cv).pathname.toLowerCase().endsWith('.pdf')) {
      const file = await fetch(cv, { method: 'HEAD' });
      if (file.ok && file.headers.get('content-type')?.includes('application/pdf')) {
        const a = document.querySelector('#hero-cv'); a.href = cv; a.hidden = false; a.setAttribute('download', '');
        const contactCV = link('Descargar CV', cv); contactCV.setAttribute('download', ''); contacts.append(contactCV);
      }
    }
  } catch { /* Optional profile fields remain hidden if configuration is unavailable. */ }
}
loadProjects(); loadProfile();
