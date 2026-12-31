import { useLayoutEffect, useRef } from 'react';

export function OpeningReveal() {
  const overlay = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const layer = overlay.current;
    if (!layer) return;
    const scene = document.querySelector<HTMLElement>('.hero-scene');
    const stage = document.querySelector<HTMLElement>('.hero-stage');
    let distance = 1;
    let frame = 0;

    const update = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / distance));
      const eased = progress * progress * (3 - 2 * progress);
      layer.style.setProperty('--opening-blur', `${22 * (1 - eased)}px`);
      layer.style.setProperty('--opening-shade', String(0.4 * (1 - eased)));
      layer.style.setProperty('--opening-label', String(1 - eased));
      layer.classList.toggle('opening-complete', progress >= 1);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = () => {
      distance = Math.max(1, (scene?.offsetHeight ?? 0) - (stage?.offsetHeight ?? 0));
      schedule();
    };

    distance = Math.max(1, (scene?.offsetHeight ?? 0) - (stage?.offsetHeight ?? 0));
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={overlay} className="opening-reveal" aria-hidden="true">
      <div className="opening-blur" />
      <span className="opening-label">PORTFOLIO</span>
    </div>
  );
}
