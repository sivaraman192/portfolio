'use client';

import { useEffect, useRef, useState } from 'react';

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 1.1) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting || checkPosition()) {
          setIsVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px' }
    );

    io.observe(el);

    const onScroll = () => {
      if (checkPosition()) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        io.disconnect();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    const lenis = (window as unknown as { __lenis?: { on: (e: string, cb: () => void) => void; off: (e: string, cb: () => void) => void } }).__lenis;
    lenis?.on('scroll', onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      lenis?.off('scroll', onScroll);
    };
  }, []);

  return { ref, isVisible };
}
