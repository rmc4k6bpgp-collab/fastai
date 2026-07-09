export function getLocalStorage(): Storage | undefined {
  try {
    return typeof globalThis !== 'undefined'
      ? (globalThis as { localStorage?: Storage }).localStorage
      : undefined;
  } catch {
    return undefined;
  }
}

export function readJSON<T>(
  key: string,
  fallback: T,
  storage: Storage | undefined = getLocalStorage(),
): T {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON<T>(
  key: string,
  value: T,
  storage: Storage | undefined = getLocalStorage(),
): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota or serialization failures
  }
}
