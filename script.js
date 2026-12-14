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
