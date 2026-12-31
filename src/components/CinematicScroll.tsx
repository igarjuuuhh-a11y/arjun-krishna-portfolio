import { useEffect } from 'react';

export function CinematicScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const images = [...document.querySelectorAll<HTMLElement>('.project-card > div:first-child img, .about-portrait img')];
    const visible = new Set<HTMLElement>();
    let frame = 0;
    let settle = 0;
    let wheelFrame = 0;
    let wheelTime = 0;
    let wheelPosition = window.scrollY;
    let wheelTarget = wheelPosition;
    images.forEach(image => image.classList.add('parallax-image'));

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const image = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(image);
        else visible.delete(image);
      }
    }, { rootMargin: '80px' });
    images.forEach(image => observer.observe(image));

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      // Read all geometry before writing any styles.
      const positions = [...visible].map(image => {
        const rect = image.parentElement!.getBoundingClientRect();
        const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
        return [image, reduced.matches ? 0 : Math.max(-5, Math.min(5, -progress * 9))] as const;
      });
      for (const [image, offset] of positions) {
        image.style.setProperty('--parallax-y', offset + 'px');
      }
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      document.documentElement.classList.add('scrolling');
      window.clearTimeout(settle);
      settle = window.setTimeout(() => document.documentElement.classList.remove('scrolling'), 180);
    };
    const stopWheel = () => {
      cancelAnimationFrame(wheelFrame);
      wheelFrame = 0;
      wheelTime = 0;
      wheelPosition = wheelTarget = window.scrollY;
    };
    const animateWheel = (time: number) => {
      const dt = wheelTime ? Math.min(40, time - wheelTime) : 16;
      wheelTime = time;
      wheelPosition += (wheelTarget - wheelPosition) * (1 - Math.exp(-dt / 55));
      if (Math.abs(wheelTarget - wheelPosition) < .5) wheelPosition = wheelTarget;
      window.scrollTo({ top: wheelPosition, behavior: 'instant' });
      if (wheelPosition !== wheelTarget) wheelFrame = requestAnimationFrame(animateWheel);
      else { wheelFrame = 0; wheelTime = 0; }
    };
    const wheel = (event: WheelEvent) => {
      if (!event.cancelable || event.ctrlKey || event.metaKey || event.shiftKey ||
          Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY) return;
      const element = event.target instanceof Element ? event.target : null;
      if (element?.closest('[role="dialog"], input, textarea, select')) return;
      let parent = element;
      while (parent && parent !== document.body) {
        if (parent.scrollHeight > parent.clientHeight + 1 &&
            /(auto|scroll)/.test(getComputedStyle(parent).overflowY)) return;
        parent = parent.parentElement;
      }
      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const delta = Math.max(-240, Math.min(240, event.deltaY * units)) * .22;
      if (!wheelFrame) wheelPosition = wheelTarget = window.scrollY;
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      const next = Math.max(0, Math.min(limit, wheelTarget + delta));
      if (next === wheelTarget && !wheelFrame) return;
      event.preventDefault();
      wheelTarget = Math.max(wheelPosition - 100, Math.min(wheelPosition + 100, next));
      if (reduced.matches) {
        window.scrollTo({ top: wheelTarget, behavior: 'instant' });
        stopWheel();
      } else if (!wheelFrame) {
        wheelFrame = requestAnimationFrame(animateWheel);
      }
    };
    // Touch, keyboard and nested scroll areas retain their native behavior.
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('pointerdown', stopWheel, { passive: true });
    window.addEventListener('keydown', stopWheel);
    window.addEventListener('resize', scroll, { passive: true });
    return () => {
      stopWheel();
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('pointerdown', stopWheel);
      window.removeEventListener('keydown', stopWheel);
      window.removeEventListener('resize', scroll);
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      document.documentElement.classList.remove('scrolling');
      images.forEach(image => {
        image.classList.remove('parallax-image');
        image.style.removeProperty('--parallax-y');
      });
    };
  }, []);
  return null;
}
