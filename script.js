const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  document.querySelectorAll('.project-card').forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
}));

const modal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
document.querySelectorAll('.project-thumb').forEach(button => button.addEventListener('click', () => {
  const card = button.closest('.project-card');
  modalVideo.src = card.dataset.video;
  document.getElementById('modal-title').textContent = card.dataset.title;
  document.getElementById('modal-description').textContent = card.dataset.description;
  modal.classList.add('visible'); modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modalVideo.play().catch(() => {});
}));
function closeModal() {
  modalVideo.pause(); modalVideo.removeAttribute('src'); modalVideo.load();
  modal.classList.remove('visible'); modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}
document.querySelector('.modal-close').addEventListener('click', closeModal);
modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('visible')) closeModal(); });

const config = window.PORTFOLIO_CONFIG || {};
const actions = document.getElementById('contact-actions');
actions.innerHTML = '';
if (config.email) {
  const a = document.createElement('a'); a.className = 'button button-primary'; a.href = `mailto:${config.email}`; a.textContent = 'Email me ↗'; actions.appendChild(a);
}
if (config.whatsapp) {
  const a = document.createElement('a'); a.className = 'button button-outline'; a.href = `https://wa.me/${config.whatsapp.replace(/\D/g, '')}`; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'WhatsApp ↗'; actions.appendChild(a);
}
if (config.instagram) {
  const a = document.createElement('a'); a.className = 'button button-outline'; a.href = config.instagram; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Instagram ↗'; actions.appendChild(a);
}
if (!actions.children.length) {
  const hint = document.createElement('span'); hint.className = 'contact-hint'; hint.innerHTML = 'Add your email and social links in <code>config.js</code> to activate contact buttons.'; actions.appendChild(hint);
}
document.getElementById('year').textContent = new Date().getFullYear();
