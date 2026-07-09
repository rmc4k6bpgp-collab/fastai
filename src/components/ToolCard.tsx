import { ExternalLink, Heart } from 'lucide-react';
import type { Tool } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import { cx } from '../lib/cx';

interface Props {
  tool: Tool;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpen: (id: string) => void;
}

const pricingStyles: Record<Tool['pricing'], string> = {
  free: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  freemium: 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  paid: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
};

export function ToolCard({ tool, isFavorite, onToggleFavorite, onOpen }: Props) {
  const cat = CATEGORY_MAP[tool.category];
  const Icon = cat.icon;
  return (
    <article
      onClick={() => onOpen(tool.id)}
      className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
            <Icon size={18} />
          </span>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-50">{tool.name}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">{cat.label}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(tool.id);
          }}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={isFavorite}
          className={cx(
            'inline-flex h-8 w-8 items-center justify-center rounded-full transition',
            isFavorite
              ? 'text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40'
              : 'text-slate-400 hover:bg-slate-100 hover:text-rose-500 dark:hover:bg-slate-800',
          )}
        >
          <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{tool.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className={cx('rounded-full px-2 py-0.5 text-xs font-medium capitalize', pricingStyles[tool.pricing])}>
          {tool.pricing}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 opacity-0 transition group-hover:opacity-100 dark:text-indigo-400">
          Details <ExternalLink size={12} />
        </span>
      </div>
      {tool.custom && (
        <span className="mt-2 inline-block text-[10px] font-medium uppercase tracking-wide text-fuchsia-500">
          Custom
        </span>
      )}
    </article>
  );
}
