const BENIGN_RO_MESSAGES = [
  'ResizeObserver loop completed with undelivered notifications',
  'ResizeObserver loop limit exceeded'
];

export function isBenignResizeObserverError(message: unknown): boolean {
  if (typeof message !== 'string') return false;
  return BENIGN_RO_MESSAGES.some((pattern) => message.includes(pattern));
}

const GUARD_FLAG = '__primaSolarResizeObserverGuarded';

type GuardedWindow = Window & {
  [GUARD_FLAG]?: boolean;
  ResizeObserver?: typeof ResizeObserver;
};

export function installResizeObserverGuard(
  targetWindow: GuardedWindow | undefined = typeof window !== 'undefined' ? (window as GuardedWindow) : undefined
): void {
  if (!targetWindow) return;
  const win = targetWindow;
  if (win[GUARD_FLAG]) return;
  win[GUARD_FLAG] = true;

  // 1. Wrap ResizeObserver callbacks in requestAnimationFrame to eliminate same-frame layout loops
  const NativeResizeObserver = win.ResizeObserver;
  if (typeof NativeResizeObserver === 'function') {
    const ObservedCtor = NativeResizeObserver;
    class SafeResizeObserver implements ResizeObserver {
      private observer: ResizeObserver;
      private rafId: number | null = null;

      constructor(callback: ResizeObserverCallback) {
        this.observer = new ObservedCtor((entries: ResizeObserverEntry[], observer: ResizeObserver) => {
          if (this.rafId !== null) {
            win.cancelAnimationFrame(this.rafId);
          }
          this.rafId = win.requestAnimationFrame(() => {
            this.rafId = null;
            callback(entries, observer);
          });
        });
      }

      observe(target: Element, options?: ResizeObserverOptions): void {
        this.observer.observe(target, options);
      }

      unobserve(target: Element): void {
        this.observer.unobserve(target);
      }

      disconnect(): void {
        if (this.rafId !== null) {
          win.cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        this.observer.disconnect();
      }
    }

    try {
      win.ResizeObserver = SafeResizeObserver as unknown as typeof ResizeObserver;
    } catch {
      // Ignore if environment marks ResizeObserver as non-writable
    }
  }

  // 2. Capture-phase guard for benign ResizeObserver loop notifications from host/browser observers
  win.addEventListener(
    'error',
    (event: ErrorEvent) => {
      if (isBenignResizeObserverError(event.message) || isBenignResizeObserverError(event.error?.message)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true
  );
}
