import { useCallback, useState } from 'react';
import { isFavorite, toggleFavorite } from '../lib/favorites';
import { readJSON, writeJSON } from '../lib/storage';

const KEY = 'aitd:favorites';

export function useFavorites() {
  const [ids, setIds] = useState<string[]>(() => readJSON<string[]>(KEY, []));

  const toggle = useCallback((id: string) => {
    setIds((prev) => {
      const next = toggleFavorite(prev, id);
      writeJSON(KEY, next);
      return next;
    });
  }, []);

  const has = useCallback((id: string) => isFavorite(ids, id), [ids]);

  return { ids, count: ids.length, toggle, has };
}
