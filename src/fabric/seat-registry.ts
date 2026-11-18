type Listener = () => void;

const elements = new Set<HTMLElement>();
const listeners = new Set<Listener>();

let observer: ResizeObserver | null = null;

function notify(): void {
  for (const listener of listeners) listener();
}

function ensureObserver(): ResizeObserver | null {
  if (typeof ResizeObserver === 'undefined') return null;
  if (!observer) {
    observer = new ResizeObserver(() => notify());
  }
  return observer;
}

export function registerSeat(element: HTMLElement): () => void {
  elements.add(element);
  ensureObserver()?.observe(element);
  notify();

  return () => {
    elements.delete(element);
    observer?.unobserve(element);
    notify();
  };
}

export function subscribeSeats(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function collectSeatRects(limit = 2): DOMRect[] {
  const rects: DOMRect[] = [];

  for (const element of elements) {
    if (!element.isConnected) continue;
    const rect = element.getBoundingClientRect();
    if (rect.width > 1 && rect.height > 1) rects.push(rect);
    if (rects.length >= limit) break;
  }

  return rects;
}
