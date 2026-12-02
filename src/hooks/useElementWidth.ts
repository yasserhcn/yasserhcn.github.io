import { useLayoutEffect, useRef, useState } from 'react';

/**
 * Tracks the rendered width of an element so inline SVG figures can use a
 * viewBox measured in CSS pixels. That keeps diagram labels at a readable size
 * on narrow screens and in the two-column figure grid.
 */
export function useElementWidth<T extends HTMLElement>(fallback: number) {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState(fallback);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const measure = () => {
      const next = element.getBoundingClientRect().width;
      if (next <= 0) return;
      setWidth((previous) => (Math.abs(previous - next) < 0.5 ? previous : next));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, width] as const;
}
