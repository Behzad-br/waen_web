import { SCENES, getEducationState } from './education-story.mjs';

const root = document.documentElement;
const journey = document.querySelector('#education-journey');
const pin = journey.querySelector('.education-pin');
const panels = [...journey.querySelectorAll('[data-education-panel]')];
const buttons = [...journey.querySelectorAll('[data-education-jump]')];
const nav = journey.querySelector('.education-nav');
const sceneHost = journey.querySelector('.education-scene');
const fallback = journey.querySelector('.education-fallback');
const fallbackImage = journey.querySelector('#education-fallback-image');
const motionButton = journey.querySelector('#motion-toggle');
const counter = journey.querySelector('#education-current');
const objectLabel = journey.querySelector('#education-object-label');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let active = false, start = 0, range = 1, frame = 0, layoutFrame = 0, lastChapter = -1;
let viewportWidth = window.innerWidth, viewportHeight = window.innerHeight;
window.scsaEducation = { active: false, state: getEducationState(0) };

function publish(state) {
  window.scsaEducation = { active, state };
  window.dispatchEvent(new CustomEvent('education:change', { detail: window.scsaEducation }));
}
function render() {
  frame = 0;
  const state = getEducationState(active ? (window.scrollY - start) / range : 0);
  panels.forEach((panel, index) => {
    panel.style.opacity = active ? state.panelOpacities[index] : 1;
    const inactive = active && index !== state.chapterIndex;
    panel.inert = inactive;
    panel.setAttribute('aria-hidden', String(inactive));
  });
  if (lastChapter !== state.chapterIndex) {
    lastChapter = state.chapterIndex;
    counter.textContent = String(lastChapter + 1).padStart(2, '0');
    objectLabel.textContent = SCENES[lastChapter].tag;
    if (fallback && fallbackImage) {
      fallbackImage.setAttribute('href', lastChapter ? './assets/ai-education-atlas.webp' : './assets/ai-education-hero.webp');
      const column = lastChapter % 3, row = Math.floor(lastChapter / 3);
      fallback.setAttribute('viewBox', lastChapter ? `${column * 512} ${row * 512} 512 512` : '0 0 1536 1024');
    }
    buttons.forEach((button, index) => {
      if (index === lastChapter) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }
  publish(state);
}
function scheduleRender() { if (!frame) frame = requestAnimationFrame(render); }
function measure() {
  layoutFrame = 0;
  const width = window.innerWidth, height = window.innerHeight;
  if (Math.abs(width - viewportWidth) > 2 || Math.abs(height - viewportHeight) > 90 || !window.matchMedia('(pointer: coarse)').matches) { viewportWidth = width; viewportHeight = height; }
  root.style.setProperty('--education-screen', `${viewportHeight}px`);
  active = !reduced.matches && viewportHeight >= 340;
  root.classList.toggle('journey-on', active);
  journey.classList.toggle('education-fallback-static', !active);
  nav.hidden = !active;
  const viewOverview = journey.querySelector('[data-view-overview]');
  if (viewOverview) viewOverview.hidden = !active;
  panels.forEach(panel => { panel.hidden = false; });
  motionButton.hidden = !active || !sceneHost.classList.contains('ready');
  const headerHeight = document.querySelector('.site-header').getBoundingClientRect().height;
  start = journey.getBoundingClientRect().top + window.scrollY - headerHeight;
  range = Math.max(1, journey.offsetHeight - pin.offsetHeight);
  render();
}
function scheduleMeasure() { if (!layoutFrame) layoutFrame = requestAnimationFrame(measure); }
buttons.forEach((button, index) => button.addEventListener('click', () => {
  if (active) window.scrollTo({ top: start + range * (index + 1) / SCENES.length, behavior: reduced.matches ? 'instant' : 'smooth' });
}));
journey.querySelector('[data-view-overview]')?.addEventListener('click', () => {
  if (active) window.scrollTo({ top: start, behavior: reduced.matches ? 'instant' : 'smooth' });
});
document.querySelectorAll('[data-content-jump]').forEach(link => link.addEventListener('click', event => {
  if (!active) return;
  event.preventDefault();
  const index = Number(link.dataset.contentJump);
  window.scrollTo({ top: start + range * (index + 1) / SCENES.length, behavior: reduced.matches ? 'instant' : 'smooth' });
}));
window.addEventListener('scroll', scheduleRender, { passive: true });
window.addEventListener('resize', scheduleMeasure);
window.addEventListener('orientationchange', () => { viewportHeight = window.innerHeight; viewportWidth = window.innerWidth; scheduleMeasure(); });
window.addEventListener('pageshow', scheduleMeasure);
window.addEventListener('hashchange', scheduleRender);
window.addEventListener('scsa-motion-change', scheduleRender);
reduced.addEventListener('change', scheduleMeasure);
document.addEventListener('visibilitychange', () => { if (!document.hidden) scheduleMeasure(); });
document.fonts?.ready.then(scheduleMeasure);
measure();
