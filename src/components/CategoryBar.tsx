import { Heart } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import type { Category } from '../types';
import { cx } from '../lib/cx';

interface Props {
  counts: Record<Category | 'all', number>;
  active: Category | 'all';
  onChange: (category: Category | 'all') => void;
  favoritesCount: number;
  showFavoritesOnly: boolean;
  onToggleFavorites: () => void;
}

const base = 'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition';
const idle = 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700';
const selected = 'border border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-300';
const favOn = 'border border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-300';

function Badge({ n }: { n: number }) {
  return <span className="rounded-full bg-black/5 px-1.5 text-xs dark:bg-white/10">{n}</span>;
}

export function CategoryBar({ counts, active, onChange, favoritesCount, showFavoritesOnly, onToggleFavorites }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2 py-4">
      <button type="button" onClick={() => onChange('all')} className={cx(base, active === 'all' && !showFavoritesOnly ? selected : idle)}>
        All <Badge n={counts.all} />
      </button>
      {CATEGORIES.map((c) => (
        <button
          key={c.key}
          type="button"
          onClick={() => onChange(c.key)}
          className={cx(base, active === c.key && !showFavoritesOnly ? selected : idle)}
        >
          <c.icon size={14} /> {c.label} <Badge n={counts[c.key]} />
        </button>
      ))}
      <button type="button" onClick={onToggleFavorites} className={cx(base, showFavoritesOnly ? favOn : idle)}>
        <Heart size={14} /> Favorites <Badge n={favoritesCount} />
      </button>
    </div>
  );
}
