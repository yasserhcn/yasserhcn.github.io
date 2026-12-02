import { useEffect, useRef } from 'react';
import { registerSeat } from '../fabric/seat-registry';

/**
 * Registers a DOM element as a seated surface. The fabric shader reads its
 * viewport rectangle and seats a shallow dimple beneath it.
 */
export function useSeat<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    return registerSeat(element);
  }, []);

  return ref;
}
