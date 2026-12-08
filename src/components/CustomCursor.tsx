'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const target = { x: 0, y: 0 };
    const ring = { x: 0, y: 0 };
    let initialized = false;
    let visible = false;
    let isMagnetic = false;
    let lastHoverNode: EventTarget | null = null;
    let lastTargetTime = performance.now();
    let rafId = 0;

    const applyDot = (x: number, y: number, active: boolean) => {
      if (!dotRef.current) return;
      const scale = active ? 0.5 : 1;
      dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
    };

    const applyRing = (x: number, y: number, active: boolean) => {
      if (!ringRef.current) return;
      const scale = active ? 1.6 : 1;
      ringRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
        1
      )}px, 0) translate(-50%, -50%) scale(${scale})`;
    };

    const showImmediate = () => {
      if (!visible) {
        visible = true;
        if (ringRef.current) ringRef.current.style.opacity = '1';
        if (dotRef.current) dotRef.current.style.opacity = '1';
      }
    };

    const hide = () => {
      visible = false;
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (dotRef.current) dotRef.current.style.opacity = '0';
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTargetTime) / 1000));
      lastTargetTime = now;
      const alpha = 1 - Math.exp(-18 * dt);

      const dx = target.x - ring.x;
      const dy = target.y - ring.y;

      if (Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08) {
        ring.x = target.x;
        ring.y = target.y;
        applyRing(ring.x, ring.y, isMagnetic);
        rafId = 0;
        return;
      }

      ring.x += dx * alpha;
      ring.y += dy * alpha;
      applyRing(ring.x, ring.y, isMagnetic);
      rafId = requestAnimationFrame(render);
    };

    const scheduleRing = () => {
      if (!rafId) {
        lastTargetTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (!initialized) {
        initialized = true;
        ring.x = e.clientX;
        ring.y = e.clientY;
        applyRing(ring.x, ring.y, isMagnetic);
      }

      showImmediate();

      if (e.target !== lastHoverNode) {
        lastHoverNode = e.target;
        const el = e.target as HTMLElement | null;
        const hoverTarget = el?.closest('[data-magnetic], a, button, [role="button"]');
        const nextMagnetic = Boolean(hoverTarget);
        if (nextMagnetic !== isMagnetic) {
          isMagnetic = nextMagnetic;
          if (ringRef.current) ringRef.current.dataset.active = isMagnetic ? 'true' : 'false';
          if (dotRef.current) dotRef.current.dataset.active = isMagnetic ? 'true' : 'false';
          applyRing(ring.x, ring.y, isMagnetic);
        }
      }

      // Snap inner dot immediately with zero delay
      applyDot(e.clientX, e.clientY, isMagnetic);
      scheduleRing();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', hide);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', hide);
    };
  }, []);

  return (
    <div aria-hidden="true" className="hidden md:block pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={ringRef}
        data-active="false"
        className="fixed left-0 top-0 h-9 w-9 rounded-full border border-[#e0002a]/80 opacity-0 transition-[border-color,background-color] duration-150 will-change-transform data-[active=true]:border-[#f5f5f5] data-[active=true]:bg-[#c40024]/20"
      />
      <div
        ref={dotRef}
        data-active="false"
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#e0002a] opacity-0 will-change-transform"
        style={{ boxShadow: '0 0 10px rgba(224, 0, 42, 0.95)' }}
      />
    </div>
  );
}
