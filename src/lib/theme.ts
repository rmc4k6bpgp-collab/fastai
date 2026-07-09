import { getLocalStorage } from './storage';

export type Theme = 'light' | 'dark';

const KEY = 'aitd:theme';

type MatchMediaLike = Pick<Window, 'matchMedia'>;

export function getStoredTheme(
  storage: Storage | undefined = getLocalStorage(),
): Theme | undefined {
  if (!storage) return undefined;
  const v = storage.getItem(KEY);
  return v === 'dark' || v === 'light' ? v : undefined;
}

export function getSystemTheme(win: MatchMediaLike = window): Theme {
  return win.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function resolveInitialTheme(
  storage: Storage | undefined = getLocalStorage(),
  win: MatchMediaLike = window,
): Theme {
  return getStoredTheme(storage) ?? getSystemTheme(win);
}

export function applyTheme(theme: Theme, doc: Document = document): void {
  doc.documentElement.classList.toggle('dark', theme === 'dark');
}

export function persistTheme(
  theme: Theme,
  storage: Storage | undefined = getLocalStorage(),
): void {
  if (!storage) return;
  try {
    storage.setItem(KEY, theme);
  } catch {
    // ignore
  }
}
