document.documentElement.classList.add('js');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.10 });
  revealElements.forEach(el => observer.observe(el));
} else revealElements.forEach(el => el.classList.add('visible'));

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function closeMenu(returnFocus = false) {
  if (!menuButton || !mobileNav) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  mobileNav.hidden = true;
  document.body.classList.remove('menu-open');
  if (returnFocus) menuButton.focus();
}
menuButton?.addEventListener('click', () => {
  if (menuButton.getAttribute('aria-expanded') === 'true') return closeMenu();
  mobileNav.hidden = false;
  menuButton.setAttribute('aria-expanded', 'true');
  menuButton.setAttribute('aria-label', 'Close navigation');
  document.body.classList.add('menu-open');
});
mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => {
  if (menuButton?.getAttribute('aria-expanded') !== 'true') return;
  if (event.key === 'Escape') closeMenu(true);
  if (event.key === 'Tab') {
    const links = mobileNav.querySelectorAll('a');
    if (!event.shiftKey && document.activeElement === links[links.length - 1]) { event.preventDefault(); menuButton.focus(); }
    if (event.shiftKey && document.activeElement === menuButton) { event.preventDefault(); links[links.length - 1].focus(); }
  }
});
window.matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const progress = document.querySelector('.reading-progress');
let scrollPending = false;
function updateScroll() {
  const range = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.transform = `scaleX(${range > 0 ? Math.min(window.scrollY / range, 1) : 0})`;
  scrollPending = false;
}
window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateScroll); } }, { passive: true });
window.addEventListener('resize', updateScroll);
updateScroll();

window.scsaMotion = { paused: motionPreference.matches };
const motionButton = document.querySelector('#motion-toggle');
function syncMotion() {
  if (!motionButton) return window.dispatchEvent(new Event('scsa-motion-change'));
  motionButton.setAttribute('aria-pressed', String(window.scsaMotion.paused));
  motionButton.setAttribute('aria-label', window.scsaMotion.paused ? 'Enable cinematic scroll motion' : 'Reduce cinematic scroll motion');
  motionButton.querySelector('.motion-label').textContent = window.scsaMotion.paused ? 'Enable motion' : 'Reduce motion';
  motionButton.querySelector('.pause-icon').textContent = window.scsaMotion.paused ? '▷' : 'Ⅱ';
  window.dispatchEvent(new Event('scsa-motion-change'));
}
motionButton?.addEventListener('click', () => { window.scsaMotion.paused = !window.scsaMotion.paused; syncMotion(); });
motionPreference.addEventListener('change', event => { window.scsaMotion.paused = event.matches; syncMotion(); });
syncMotion();
