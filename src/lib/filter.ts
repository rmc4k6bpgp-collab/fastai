import type { Category, Tool } from '../types';
import { CATEGORY_KEYS } from '../types';

export interface FilterOptions {
  query: string;
  category: Category | 'all';
  favoritesOnly: boolean;
  favoriteIds: string[];
}

function matchesQuery(tool: Tool, q: string): boolean {
  const hay = [tool.name, tool.description, ...(tool.tags ?? [])].join(' ').toLowerCase();
  return hay.includes(q);
}

export function filterTools(tools: Tool[], opts: FilterOptions): Tool[] {
  const q = opts.query.trim().toLowerCase();
  return tools.filter((t) => {
    if (opts.category !== 'all' && t.category !== opts.category) return false;
    if (opts.favoritesOnly && !opts.favoriteIds.includes(t.id)) return false;
    if (q && !matchesQuery(t, q)) return false;
    return true;
  });
}

export function categoryCounts(
  tools: Tool[],
  query: string,
): Record<Category | 'all', number> {
  const q = query.trim().toLowerCase();
  const counts = {} as Record<Category | 'all', number>;
  for (const c of CATEGORY_KEYS) counts[c] = 0;
  let total = 0;
  for (const t of tools) {
    if (q && !matchesQuery(t, q)) continue;
    counts[t.category] += 1;
    total += 1;
  }
  counts['all'] = total;
  return counts;
}
