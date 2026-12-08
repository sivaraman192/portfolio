'use client';

import { useEffect, useState } from 'react';

export interface MouseState {
  x: number;
  y: number;
  /** Normalized from -1 (left/top) to +1 (right/bottom) */
  nx: number;
  ny: number;
  isActive: boolean;
}

export function useMousePosition(): MouseState {
  const [mouse, setMouse] = useState<MouseState>({
    x: 0,
    y: 0,
    nx: 0,
    ny: 0,
    isActive: false,
  });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId = 0;
    let latestX = window.innerWidth / 2;
    let latestY = window.innerHeight / 2;

    const flush = () => {
      rafId = 0;
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      setMouse({
        x: latestX,
        y: latestY,
        nx: (latestX / w - 0.5) * 2,
        ny: (latestY / h - 0.5) * 2,
        isActive: true,
      });
    };

    const onMouseMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(flush);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return mouse;
}
