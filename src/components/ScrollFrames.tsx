import React, { useEffect, useRef } from 'react';

const FRAME_COUNT = 280;
const frameUrl = (index: number) =>
  import.meta.env.BASE_URL + 'frames/ezgif-frame-' + String(index + 1).padStart(3, '0') + '.jpg';

export function ScrollFrames() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    const context = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !stage || !context) return;

    const cache = new Map<number, HTMLImageElement>();
    const loading = new Set<number>();
    const failed = new Set<number>();
    const heroScene = document.querySelector<HTMLElement>('.hero-scene');
    const heroStage = document.querySelector<HTMLElement>('.hero-stage');
    let openingDistance = 0;
    let position = 0, target = 0, drawn = -1, lastTime = 0;
    let width = 0, height = 0, direction = 1, frame = 0, disposed = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function schedule() {
      if (!frame && !disposed) frame = requestAnimationFrame(tick);
    }
    function readScroll() {
      const range = document.documentElement.scrollHeight - window.innerHeight - openingDistance;
      const contentScroll = Math.max(0, window.scrollY - openingDistance);
      const next = range > 0 ? Math.max(0, Math.min(1, contentScroll / range)) * (FRAME_COUNT - 1) : 0;
      if (next !== target) direction = Math.sign(next - target);
      target = next;
      schedule();
    }
    function resize() {
      openingDistance = Math.max(0, (heroScene?.offsetHeight ?? 0) - (heroStage?.offsetHeight ?? 0));
      const rect = stage!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas!.width = Math.round(width * scale);
      canvas!.height = Math.round(height * scale);
      context!.setTransform(scale, 0, 0, scale, 0, 0);
      drawn = -1;
      readScroll();
    }
    function load(index: number) {
      if (index < 0 || index >= FRAME_COUNT || cache.has(index) || loading.has(index) || failed.has(index)) return;
      loading.add(index);
      const image = new Image();
      image.decoding = 'async';
      image.onload = async () => {
        try { await image.decode(); } catch {}
        if (disposed) return;
        loading.delete(index);
        cache.set(index, image);
        schedule();
      };
      image.onerror = () => { loading.delete(index); failed.add(index); schedule(); };
      image.src = frameUrl(index);
    }
    function fill() {
      const center = Math.round(position);
      const priority = [Math.round(target), center, 0, FRAME_COUNT - 1];
      for (let d = 1; d <= 8; d++) priority.push(center + d * direction, center - d * direction);
      for (const index of priority) {
        if (loading.size >= 4) break;
        load(index);
      }
      if (cache.size > 24) {
        const candidates = [...cache.keys()].filter(i => i !== 0 && i !== FRAME_COUNT - 1)
          .sort((a, b) => Math.abs(b - position) - Math.abs(a - position));
        while (cache.size > 24 && candidates.length) cache.delete(candidates.shift()!);
      }
    }
    function paint() {
      const desired = Math.round(position);
      let best = -1, distance = Infinity;
      for (const index of cache.keys()) {
        const d = Math.abs(index - desired);
        if (d < distance) { best = index; distance = d; }
      }
      if (best < 0 || best === drawn || !width || !height) return;
      const image = cache.get(best)!;
      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
      context!.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
      canvas!.classList.add('is-ready');
      drawn = best;
    }
    function tick(time: number) {
      frame = 0;
      const dt = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;
      const responseTime = reducedMotion.matches ? 16 : 30;
      position += (target - position) * (1 - Math.exp(-dt / responseTime));
      if (Math.abs(target - position) < 0.015) position = target;
      fill();
      paint();
      if (position !== target) schedule();
      else lastTime = 0;
    }

    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', resize);
    const layoutObserver = new ResizeObserver(readScroll);
    layoutObserver.observe(document.body);
    reducedMotion.addEventListener('change', readScroll);
    resize();
    position = target;
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', resize);
      layoutObserver.disconnect();
      reducedMotion.removeEventListener('change', readScroll);
      cache.clear();
    };
  }, []);

  return (
    <div className="frame-layer" aria-hidden="true">
      <img src={frameUrl(0)} alt="" />
      <canvas ref={canvasRef} />
    </div>
  );
}
