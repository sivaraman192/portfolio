'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type Lenis from '@studio-freight/lenis';

const VIDEO1_PLAYBACK_RATE = 1.0;
const CROSSFADE_START = 0.12;
const CROSSFADE_END = 0.24;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export default function CinematicVideo() {
  const video1Ref = useRef<HTMLVideoElement | null>(null);
  const video2Ref = useRef<HTMLVideoElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [showReplay, setShowReplay] = useState(false);
  const video1HasEndedRef = useRef(false);

  const handleReplay = useCallback(() => {
    const video1 = video1Ref.current;
    if (!video1) return;

    setShowReplay(false);
    video1HasEndedRef.current = false;

    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (window.scrollY > 120) {
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    video1.loop = false;
    video1.muted = false;
    video1.defaultMuted = false;
    video1.volume = 1;
    video1.defaultPlaybackRate = VIDEO1_PLAYBACK_RATE;
    video1.playbackRate = VIDEO1_PLAYBACK_RATE;
    if ('preservesPitch' in video1) {
      video1.preservesPitch = true;
    }

    try {
      video1.currentTime = 0;
    } catch {
      // Ignore transient seek exception
    }

    video1.style.opacity = '1';
    video1.style.visibility = 'visible';
    void video1.play().catch(() => {
      // Ignore transient play rejection
    });
  }, []);

  useEffect(() => {
    const video1 = video1Ref.current;
    const video2 = video2Ref.current;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');

    if (motionQuery.matches) {
      video1?.pause();
      video2?.pause();
      return;
    }

    let rafId = 0;
    let lastTickTime = performance.now();
    let video2Ready = false;
    let video2Duration = 0;
    let video2MetadataReady = false;
    let video2Primed = false;
    let video2LastSeekAt = 0;

    // Normalized pointer targets (-1..1 for 3D camera parallax, 0..1 for spotlight)
    let targetMouseNx = 0;
    let targetMouseNy = 0;
    let targetSpotX = 0.65;
    let targetSpotY = 0.35;
    let targetScrollRatio = 0;

    let currentMouseNx = 0;
    let currentMouseNy = 0;
    let currentSpotX = 0.65;
    let currentSpotY = 0.35;
    let currentScrollRatio = 0;

    let lastCamSig = '';
    let lastSpotSig = '';

    const getVideo2TargetTime = (scrollRatio: number) => {
      if (!video2Duration || video2Duration <= 0) return 0.01;
      const v2Progress = clamp01((scrollRatio - CROSSFADE_START) / (1 - CROSSFADE_START));
      const usable = Math.max(0.1, video2Duration - 0.05);
      return Math.min(video2Duration - 0.03, Math.max(0.01, v2Progress * usable));
    };

    const promoteVideo2Preload = () => {
      if (video2 && video2.preload !== 'auto') {
        video2.preload = 'auto';
      }
    };

    const startVideo1WithAudio = () => {
      if (!video1 || video1HasEndedRef.current) return;
      video1.loop = false;
      video1.muted = false;
      video1.defaultMuted = false;
      video1.defaultPlaybackRate = VIDEO1_PLAYBACK_RATE;
      video1.playbackRate = VIDEO1_PLAYBACK_RATE;
      if ('preservesPitch' in video1) {
        video1.preservesPitch = true;
      }

      if (targetScrollRatio < CROSSFADE_END && video1.paused && !video1.ended && video1.readyState >= 2) {
        void video1.play().catch(() => {
          // Browser may require first interaction for unmuted playback; unlocked below without muting
        });
      }
    };

    const onVideo1Ready = () => {
      startVideo1WithAudio();
      promoteVideo2Preload();
    };

    const onVideo1Ended = () => {
      video1HasEndedRef.current = true;
      video1?.pause();
      setShowReplay(true);
    };

    const onVideo2LoadedMetadata = () => {
      if (!video2) return;
      const dur = Number.isFinite(video2.duration) && video2.duration > 0 ? video2.duration : 0;
      video2Duration = dur;
      video2MetadataReady = dur > 0;
      video2Ready = true;
      video2.loop = false;
      video2.muted = true;
      video2.pause();

      if (video2MetadataReady) {
        try {
          video2.currentTime = getVideo2TargetTime(currentScrollRatio);
        } catch {
          // Ignore transient seek before buffer is ready
        }
      }
    };

    const onVideo2Ready = () => {
      video2Ready = true;
      if (!video2 || video2Primed) return;
      video2Primed = true;
      void video2
        .play()
        .then(() => {
          video2.pause();
          if (video2MetadataReady) {
            try {
              video2.currentTime = getVideo2TargetTime(currentScrollRatio);
            } catch {
              // Ignore transient seek error
            }
          }
        })
        .catch(() => {
          // Ignore if browser defers play
        });
    };

    const unlockUnmutedOnGesture = () => {
      if (!video1 || video1HasEndedRef.current) return;
      if (currentScrollRatio < CROSSFADE_END) {
        startVideo1WithAudio();
      }
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const nextRatio = clamp01(window.scrollY / maxScroll);
      targetScrollRatio = nextRatio;

      if (nextRatio > 0.02) {
        promoteVideo2Preload();
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${nextRatio})`;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (coarseQuery.matches) return;
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      const px = e.clientX / w;
      const py = e.clientY / h;
      targetSpotX = px;
      targetSpotY = py;
      targetMouseNx = (px - 0.5) * 2;
      targetMouseNy = (py - 0.5) * 2;
    };

    if (video1) {
      video1.loop = false;
      video1.muted = false;
      video1.defaultMuted = false;
      video1.volume = 1;
      video1.defaultPlaybackRate = VIDEO1_PLAYBACK_RATE;
      video1.playbackRate = VIDEO1_PLAYBACK_RATE;
      if ('preservesPitch' in video1) {
        video1.preservesPitch = true;
      }

      video1.addEventListener('loadeddata', onVideo1Ready);
      video1.addEventListener('canplay', onVideo1Ready);
      video1.addEventListener('playing', onVideo1Ready);
      video1.addEventListener('ended', onVideo1Ended);

      if (video1.readyState >= 2) {
        onVideo1Ready();
      }
    }

    if (video2) {
      video2.loop = false;
      video2.muted = true;
      video2.pause();
      video2.addEventListener('loadedmetadata', onVideo2LoadedMetadata);
      video2.addEventListener('loadeddata', onVideo2Ready);
      video2.addEventListener('canplay', onVideo2Ready);

      if (video2.readyState >= 1) {
        onVideo2LoadedMetadata();
      }
      if (video2.readyState >= 2) {
        onVideo2Ready();
      }
    }

    // Initialize scroll ratio
    const doc = document.documentElement;
    const maxScrollInit = Math.max(1, doc.scrollHeight - window.innerHeight);
    const initRatio = clamp01(window.scrollY / maxScrollInit);
    targetScrollRatio = initRatio;
    currentScrollRatio = initRatio;
    if (initRatio > 0.02) {
      promoteVideo2Preload();
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${initRatio})`;
    }

    window.addEventListener('pointerdown', unlockUnmutedOnGesture, { passive: true });
    window.addEventListener('keydown', unlockUnmutedOnGesture, { passive: true });
    window.addEventListener('touchstart', unlockUnmutedOnGesture, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0.004, (now - lastTickTime) / 1000));
      lastTickTime = now;
      const alpha = 1 - Math.exp(-10 * dt);

      currentMouseNx += (targetMouseNx - currentMouseNx) * alpha;
      currentMouseNy += (targetMouseNy - currentMouseNy) * alpha;
      currentSpotX += (targetSpotX - currentSpotX) * alpha;
      currentSpotY += (targetSpotY - currentSpotY) * alpha;

      const scrollDelta = targetScrollRatio - currentScrollRatio;
      if (Math.abs(scrollDelta) < 0.00035) {
        currentScrollRatio = targetScrollRatio;
      } else {
        currentScrollRatio += scrollDelta * alpha;
      }

      const v2Mix = clamp01(
        (currentScrollRatio - CROSSFADE_START) / (CROSSFADE_END - CROSSFADE_START)
      );
      const v1Mix = 1 - v2Mix;

      if (video1) {
        video1.style.opacity = v1Mix.toFixed(3);
        video1.style.visibility = v1Mix <= 0.005 ? 'hidden' : 'visible';
        video1.volume = clamp01(v1Mix);

        if (v1Mix <= 0.01) {
          if (!video1.paused) {
            video1.pause();
          }
        } else if (
          !video1HasEndedRef.current &&
          video1.paused &&
          !video1.ended &&
          video1.readyState >= 2
        ) {
          void video1.play().catch(() => {
            // Wait for user interaction if autoplay with sound was blocked
          });
        }
      }

      if (video2) {
        if (!video2Ready && video2.readyState >= 1) {
          video2Ready = true;
        }
        const showV2 = video2Ready && v2Mix > 0.005;
        video2.style.opacity = showV2 ? '1' : '0';
        video2.style.visibility = showV2 ? 'visible' : 'hidden';

        const seekStalled = video2.seeking && now - video2LastSeekAt > 350;
        if (
          v2Mix > 0.005 &&
          video2MetadataReady &&
          video2Duration > 0 &&
          (!video2.seeking || seekStalled) &&
          video2.readyState >= 1
        ) {
          if (!video2.paused) {
            video2.pause();
          }
          const targetTime = getVideo2TargetTime(currentScrollRatio);
          if (Math.abs(video2.currentTime - targetTime) > 0.018) {
            video2LastSeekAt = now;
            try {
              video2.currentTime = targetTime;
            } catch {
              // Prevent transient browser seek exceptions
            }
          }
        }
      }

      // Apply camera transform only when values actually changed to avoid idle style/paint churn
      if (cameraRef.current) {
        const isCoarse = coarseQuery.matches;
        const tx = (isCoarse ? 0 : -currentMouseNx * 12).toFixed(2);
        const ty = ((isCoarse ? 0 : -currentMouseNy * 8) - currentScrollRatio * 14).toFixed(2);
        const rx = (isCoarse ? 0 : -currentMouseNy * 1.8).toFixed(2);
        const ry = (isCoarse ? 0 : currentMouseNx * 2.4).toFixed(2);
        const scale = (1.04 + currentScrollRatio * 0.05).toFixed(4);
        const camSig = `${tx},${ty},${rx},${ry},${scale}`;
        if (camSig !== lastCamSig) {
          lastCamSig = camSig;
          cameraRef.current.style.transform = `perspective(1200px) translate3d(${tx}px, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`;
        }
      }

      if (spotlightRef.current && !coarseQuery.matches) {
        const sx = (currentSpotX * 100).toFixed(1);
        const sy = (currentSpotY * 100).toFixed(1);
        const spotSig = `${sx},${sy}`;
        if (spotSig !== lastSpotSig) {
          lastSpotSig = spotSig;
          spotlightRef.current.style.background = `radial-gradient(540px circle at ${sx}% ${sy}%, rgba(196, 0, 36, 0.2), transparent 68%)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        cancelAnimationFrame(rafId);
        video1?.pause();
        video2?.pause();
      }
    };
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      cancelAnimationFrame(rafId);
      motionQuery.removeEventListener('change', handleMotionChange);
      if (video1) {
        video1.removeEventListener('loadeddata', onVideo1Ready);
        video1.removeEventListener('canplay', onVideo1Ready);
        video1.removeEventListener('playing', onVideo1Ready);
        video1.removeEventListener('ended', onVideo1Ended);
      }
      if (video2) {
        video2.removeEventListener('loadedmetadata', onVideo2LoadedMetadata);
        video2.removeEventListener('loadeddata', onVideo2Ready);
        video2.removeEventListener('canplay', onVideo2Ready);
      }
      window.removeEventListener('pointerdown', unlockUnmutedOnGesture);
      window.removeEventListener('keydown', unlockUnmutedOnGesture);
      window.removeEventListener('touchstart', unlockUnmutedOnGesture);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9] h-[2px] w-full bg-white/[0.06]"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#c40024] via-[#e0002a] to-[#f5f5f5]"
          style={{
            transform: 'scaleX(0)',
            boxShadow: '0 0 12px rgba(224, 0, 42, 0.8)',
          }}
        />
      </div>

      {/* Full-Viewport Dual Cinematic Video Stage */}
      <div
        id="cine-video-stage"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden bg-[#030303]"
      >
        <div ref={cameraRef} className="relative h-full w-full will-change-transform">
          {/* VIDEO 2: portfolio (Second cinematic video synced to scroll, base layer during crossfade) */}
          <video
            ref={video2Ref}
            src="/video/portfolio.mp4"
            muted
            playsInline
            preload="metadata"
            style={{ transformOrigin: '50% 24%', opacity: 0, visibility: 'hidden' }}
            className="absolute inset-0 z-0 h-full w-full scale-[1.06] object-cover object-[50%_18%] sm:scale-[1.15]"
          />

          {/* VIDEO 1: portfolio-background (Main introduction video, plays once automatically) */}
          <video
            ref={video1Ref}
            src="/video/portfolio-background.mp4"
            autoPlay
            playsInline
            preload="auto"
            style={{ transformOrigin: '50% 24%', opacity: 1 }}
            className="absolute inset-0 z-[1] h-full w-full scale-[1.06] object-cover object-[50%_18%] sm:scale-[1.15]"
          />
        </div>
      </div>

      {/* Subtle Edge Vignette (preserves subject & red atmosphere clarity) */}
      <div aria-hidden="true" className="cine-vignette" />
      {/* Ambient Red Atmospheric Glow */}
      <div aria-hidden="true" className="cine-ambient-glow" />
      {/* Dynamic Cursor-Reactive Red Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(540px circle at 65% 35%, rgba(196, 0, 36, 0.2), transparent 68%)',
        }}
      />
      {/* Subtle Film Grain & Faint Scanlines */}
      <div aria-hidden="true" className="cine-grain" />
      <div aria-hidden="true" className="cine-scanlines" />

      {/* Minimal Replay Icon Button on Right Side (appears ONLY after Video 1 completes) */}
      {showReplay && (
        <button
          type="button"
          onClick={handleReplay}
          data-magnetic
          data-replay-button
          aria-label="Replay introduction video"
          title="Replay video"
          className="fixed right-4 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#e0002a]/70 bg-[#090909]/85 text-[#f5f5f5] shadow-[0_0_24px_rgba(196,0,36,0.45)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#e0002a] hover:bg-[#c40024]/30 active:scale-95 sm:right-6"
        >
          <RotateCcw className="h-4 w-4 text-[#e0002a]" />
        </button>
      )}
    </>
  );
}
