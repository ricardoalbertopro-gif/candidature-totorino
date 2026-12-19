const art = document.querySelector('.hero-art');
const moon = document.querySelector('.moon-control');
if (art && moon) {
  moon.addEventListener('click', () => {
    const active = art.classList.toggle('awakened');
    moon.setAttribute('aria-pressed', String(active));
    moon.setAttribute('aria-label', active ? 'Apaiser la lune' : 'Éveiller la lune');
    moon.title = active ? 'Apaiser la lune' : 'Éveiller la lune';
  });
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    art.addEventListener('pointermove', event => {
      const bounds = art.getBoundingClientRect();
      art.style.setProperty('--mx', `${((event.clientX - bounds.left) / bounds.width - .5) * 12}px`);
      art.style.setProperty('--my', `${((event.clientY - bounds.top) / bounds.height - .5) * 12}px`);
    });
    art.addEventListener('pointerleave', () => {
      art.style.setProperty('--mx', '0px');
      art.style.setProperty('--my', '0px');
    });
  }
}

const menu = document.querySelector('.menu');
const nav = document.querySelector('#sommaire');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Fermer' : 'Menu';
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (event.target !== menu && nav.classList.contains('open')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
