export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'prima_solar_theme_v1';

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export function resolveInitialTheme(storage?: StorageLike | null): ThemeMode {
  if (!storage) return 'light';
  try {
    const saved = storage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export function toggleThemeValue(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function persistThemeValue(theme: ThemeMode, storage?: StorageLike | null): void {
  if (!storage) return;
  try {
    storage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore storage errors
  }
}
