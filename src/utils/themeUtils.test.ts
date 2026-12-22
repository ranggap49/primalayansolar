import test from 'node:test';
import assert from 'node:assert/strict';
import {
  THEME_STORAGE_KEY,
  resolveInitialTheme,
  toggleThemeValue,
  persistThemeValue,
  StorageLike
} from './themeUtils';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const store = { ...initial };
  return {
    getItem: (key) => (key in store ? store[key] : null),
    setItem: (key, value) => {
      store[key] = value;
    }
  };
}

test('resolveInitialTheme defaults to light when storage is empty or missing', () => {
  assert.equal(resolveInitialTheme(null), 'light');
  assert.equal(resolveInitialTheme(createMemoryStorage()), 'light');
});

test('resolveInitialTheme returns persisted dark or light values and ignores invalid values', () => {
  assert.equal(
    resolveInitialTheme(createMemoryStorage({ [THEME_STORAGE_KEY]: 'dark' })),
    'dark'
  );
  assert.equal(
    resolveInitialTheme(createMemoryStorage({ [THEME_STORAGE_KEY]: 'light' })),
    'light'
  );
  assert.equal(
    resolveInitialTheme(createMemoryStorage({ [THEME_STORAGE_KEY]: 'sepia' })),
    'light'
  );
});

test('toggleThemeValue alternates cleanly between light and dark', () => {
  assert.equal(toggleThemeValue('light'), 'dark');
  assert.equal(toggleThemeValue('dark'), 'light');
});

test('persistThemeValue stores theme mode without throwing on storage errors', () => {
  const mem = createMemoryStorage();
  persistThemeValue('dark', mem);
  assert.equal(mem.getItem(THEME_STORAGE_KEY), 'dark');

  const failingStorage: StorageLike = {
    getItem: () => {
      throw new Error('Blocked');
    },
    setItem: () => {
      throw new Error('Quota exceeded');
    }
  };
  assert.equal(resolveInitialTheme(failingStorage), 'light');
  assert.doesNotThrow(() => persistThemeValue('dark', failingStorage));
});
