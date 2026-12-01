import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Elements that slide down into place as they come into view.
const TARGETS = [
  'main h1', 'main h2', 'main h3', 'main p', 'main li', 'main dl',
  'main figure', 'main img', 'main form', 'main details', 'main .btn',
  'main [data-reveal]',
].join(', ');

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

// Wait until the welcome screen (index.html) has finished before animating anything.
function whenIntroDone(cb: () => void) {
  const w = window as Window & { __introDone?: boolean };
  if (w.__introDone || !document.getElementById('intro')) return cb();
  const done = () => cb();
  window.addEventListener('intro:done', done, { once: true });
  return () => window.removeEventListener('intro:done', done);
}

export default function Motion() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const main = document.querySelector('main');
    if (!main) return;

    // Page transition: the new page fades and settles in.
    main.classList.remove('page-enter');
    void main.offsetWidth;
    main.classList.add('page-enter');

    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(
      (el) =>
        !el.closest('[data-no-reveal]') &&
        // Don't animate an element whose ancestor is already animating.
        !el.parentElement?.closest('.reveal') &&
        !el.parentElement?.closest('[data-reveal]'),
    );
    els.forEach((el) => el.classList.add('reveal'));

    // Reveal anything that is on screen (or already scrolled past), staggered.
    let frame = 0;
    let running = false;
    const check = () => {
      frame = 0;
      const limit = window.innerHeight * 0.92;
      let batch = 0;
      for (const el of els) {
        if (el.classList.contains('is-visible')) continue;
        const r = el.getBoundingClientRect();
        if (r.top < limit) {
          const custom = el.style.getPropertyValue('--reveal-delay');
          el.style.transitionDelay = custom || `${Math.min(batch, 8) * 70}ms`;
          el.classList.add('is-visible');
          batch += 1;
        }
      }
    };
    const schedule = () => {
      if (!running || frame) return;
      frame = window.requestAnimationFrame(check);
    };
    const start = () => {
      running = true;
      // Two frames: let the new page lay out and scroll to the top first.
      window.requestAnimationFrame(() => window.requestAnimationFrame(check));
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
    };

    const cancelWait = whenIntroDone(start);
    // Safety net: re-check shortly after load (fonts/images can shift the layout).
    const safety = window.setInterval(schedule, 1000);
    return () => {
      cancelWait?.();
      running = false;
      window.clearInterval(safety);
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  return null;
}
