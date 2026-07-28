import { useEffect, useRef } from 'react';
import { createVibrationAudio } from '../utils/dotVibrationAudio';
import './DotBackground.css';

const RAMP_SECONDS = 30;
const MIN_SHAKE = 0.15;
const MAX_SHAKE = 1.8;
const IDLE_MS = 15000;

function isEmptySpace(x, y) {
  const el = document.elementFromPoint(x, y);
  if (!el || el.classList?.contains('dot-background')) return false;

  if (
    el.closest(
      'header, nav, .header-drawer, .header-backdrop, button, a, input, textarea, select, img, video, label, [role="button"], .site-toast, .ref-card'
    )
  ) {
    return false;
  }

  if (
    el.closest(
      '.experience-item, .blog-index-item, .blog-post, .project-item, .publication-item, .haiku-card, .awards-section, .profile-picture, .intro-text, .social-icons, .blog-markdown, .creative-header, .haiku-modal, .image-modal'
    )
  ) {
    return false;
  }

  if (el.closest('p, h1, h2, h3, h4, h5, h6, li, .pop-trigger, .intro-link, .site-meta')) {
    return false;
  }

  return true;
}

const DotBackground = () => {
  const layerRef = useRef(null);
  const pointerRef = useRef({ x: -1, y: -1, lastMove: Date.now(), shakeStart: null });
  const audioRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !layerRef.current) return undefined;

    const layer = layerRef.current;
    const audio = createVibrationAudio();
    audioRef.current = audio;
    let frameId = 0;

    const resetPosition = () => {
      layer.style.backgroundPosition = '0 0';
    };

    const unlockAudio = () => {
      void audio.unlock();
    };

    const onPointerMove = (event) => {
      unlockAudio();
      pointerRef.current.x = event.clientX;
      pointerRef.current.y = event.clientY;
      pointerRef.current.lastMove = Date.now();
      pointerRef.current.shakeStart = null;
      resetPosition();
      audio.silence();
    };

    const onPointerLeave = () => {
      pointerRef.current.x = -1;
      pointerRef.current.y = -1;
      pointerRef.current.shakeStart = null;
      resetPosition();
      audio.silence();
    };

    const vibrate = () => {
      const { x, y, lastMove } = pointerRef.current;
      const idle = x >= 0 && Date.now() - lastMove >= IDLE_MS;
      const overEmpty = idle && isEmptySpace(x, y);

      if (!overEmpty) {
        pointerRef.current.shakeStart = null;
        resetPosition();
        audio.silence();
        frameId = window.requestAnimationFrame(vibrate);
        return;
      }

      if (pointerRef.current.shakeStart === null) {
        pointerRef.current.shakeStart = Date.now();
      }

      const elapsed = (Date.now() - pointerRef.current.shakeStart) / 1000;
      const progress = Math.min(1, elapsed / RAMP_SECONDS);
      const amp = MIN_SHAKE + progress * (MAX_SHAKE - MIN_SHAKE);
      const t = Date.now() / 1000;

      const offsetX =
        Math.sin(t * 52.7) * amp +
        Math.sin(t * 37.3) * amp * 0.45 +
        Math.sin(t * 91.1) * amp * 0.2;
      const offsetY =
        Math.cos(t * 48.9) * amp +
        Math.cos(t * 33.1) * amp * 0.45 +
        Math.cos(t * 87.4) * amp * 0.2;

      layer.style.backgroundPosition = `${offsetX}px ${offsetY}px`;
      audio.update(progress, t, amp);
      frameId = window.requestAnimationFrame(vibrate);
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });
    frameId = window.requestAnimationFrame(vibrate);

    return () => {
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.cancelAnimationFrame(frameId);
      resetPosition();
      audio.dispose();
      audioRef.current = null;
    };
  }, []);

  return <div ref={layerRef} className="dot-background" aria-hidden="true" />;
};

export default DotBackground;
