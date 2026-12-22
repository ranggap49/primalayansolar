import test from 'node:test';
import assert from 'node:assert/strict';
import { isBenignResizeObserverError, installResizeObserverGuard } from './resizeObserverGuard';

test('isBenignResizeObserverError matches known benign browser messages and rejects real errors', () => {
  assert.equal(
    isBenignResizeObserverError('ResizeObserver loop completed with undelivered notifications.'),
    true
  );
  assert.equal(isBenignResizeObserverError('ResizeObserver loop limit exceeded'), true);
  assert.equal(isBenignResizeObserverError('TypeError: Cannot read properties of undefined'), false);
  assert.equal(isBenignResizeObserverError(null), false);
  assert.equal(isBenignResizeObserverError(undefined), false);
});

test('installResizeObserverGuard wraps ResizeObserver in rAF and suppresses benign error events', () => {
  const scheduled: Array<() => void> = [];
  const cancelled: number[] = [];
  const listeners: Array<(e: unknown) => void> = [];
  let observedCalls = 0;

  class MockNativeResizeObserver {
    private cb: ResizeObserverCallback;
    constructor(cb: ResizeObserverCallback) {
      this.cb = cb;
    }
    observe() {
      observedCalls += 1;
      this.cb([], this as unknown as ResizeObserver);
    }
    unobserve() {}
    disconnect() {}
  }

  const fakeWindow = {
    ResizeObserver: MockNativeResizeObserver,
    requestAnimationFrame: (fn: () => void) => {
      scheduled.push(fn);
      return scheduled.length;
    },
    cancelAnimationFrame: (id: number) => {
      cancelled.push(id);
    },
    addEventListener: (type: string, fn: (e: unknown) => void) => {
      if (type === 'error') listeners.push(fn);
    }
  } as unknown as Window & { ResizeObserver: typeof ResizeObserver };

  installResizeObserverGuard(fakeWindow);
  // Idempotent second call should not register duplicate listeners
  installResizeObserverGuard(fakeWindow);
  assert.equal(listeners.length, 1);

  let callbackRan = 0;
  const ro = new fakeWindow.ResizeObserver(() => {
    callbackRan += 1;
  });
  ro.observe({} as Element);
  assert.equal(observedCalls, 1);
  assert.equal(callbackRan, 0);
  assert.equal(scheduled.length, 1);

  scheduled[0]();
  assert.equal(callbackRan, 1);

  // Verify disconnect cancels pending rAF
  ro.observe({} as Element);
  ro.disconnect();
  assert.equal(cancelled.length, 1);

  // Verify capture-phase error listener stops benign RO error but ignores real errors
  let prevented = false;
  let stopped = false;
  listeners[0]({
    message: 'ResizeObserver loop completed with undelivered notifications.',
    preventDefault: () => {
      prevented = true;
    },
    stopImmediatePropagation: () => {
      stopped = true;
    }
  });
  assert.equal(prevented, true);
  assert.equal(stopped, true);

  let realPrevented = false;
  listeners[0]({
    message: 'ReferenceError: foo is not defined',
    preventDefault: () => {
      realPrevented = true;
    },
    stopImmediatePropagation: () => {}
  });
  assert.equal(realPrevented, false);
});
