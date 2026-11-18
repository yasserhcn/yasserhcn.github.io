import { useCallback, useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Click-to-section scrolling that preserves native scrolling everywhere else.
 * The animation cancels as soon as the visitor scrolls, touches, presses a
 * key, or clicks. Reduced motion jumps instantly.
 */
export function useSmoothScroll() {
  const reducedMotion = usePrefersReducedMotion();
  const cancelRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cancelRef.current?.();
    };
  }, []);

  return useCallback(
    (id: string) => {
      cancelRef.current?.();

      const section = document.getElementById(id);
      if (!section) return;

      const heading =
        document.getElementById(`${id}-title`) ??
        section.querySelector<HTMLElement>('[data-section-title]');
      const top = section.getBoundingClientRect().top + window.scrollY;
      const target = Math.max(0, top - 16);
      const start = window.scrollY;
      const distance = target - start;

      history.replaceState(null, '', `#${id}`);

      const focusHeading = () => {
        heading?.focus({ preventScroll: true });
      };

      if (reducedMotion || Math.abs(distance) < 4) {
        window.scrollTo(0, target);
        focusHeading();
        return;
      }

      const duration = Math.min(800, Math.max(620, Math.abs(distance) * 0.35));
      const startedAt = performance.now();
      let frame = 0;

      const cleanup = () => {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        window.removeEventListener('wheel', interrupt);
        window.removeEventListener('touchstart', interrupt);
        window.removeEventListener('keydown', interrupt);
        window.removeEventListener('pointerdown', interrupt);
        cancelRef.current = null;
      };

      const interrupt = () => cleanup();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        window.scrollTo(0, start + distance * easeInOutCubic(progress));

        if (progress < 1) {
          frame = requestAnimationFrame(step);
          return;
        }

        cleanup();
        focusHeading();
      };

      window.addEventListener('wheel', interrupt, { passive: true });
      window.addEventListener('touchstart', interrupt, { passive: true });
      window.addEventListener('keydown', interrupt);
      window.addEventListener('pointerdown', interrupt, { passive: true });
      cancelRef.current = cleanup;
      frame = requestAnimationFrame(step);
    },
    [reducedMotion],
  );
}
