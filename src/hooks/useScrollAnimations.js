import { useEffect } from 'react';

/**
 * Attaches Intersection Observer to all [data-reveal] elements.
 * When they enter the viewport they get the "revealed" class.
 */
export function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.dataset.delay || 0;
            setTimeout(() => el.classList.add('revealed'), Number(delay));
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/**
 * Updates --scroll-progress CSS variable (0–1) on <html>.
 * Also updates --scroll-y for parallax use.
 */
export function useScrollProgress() {
  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? scrolled / total : 0;
      document.documentElement.style.setProperty('--scroll-progress', progress);
      document.documentElement.style.setProperty('--scroll-y', `${scrolled}px`);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);
}
