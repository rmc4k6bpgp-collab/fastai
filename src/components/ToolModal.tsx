import { useRef } from 'react';
import { ExternalLink, Heart, Pencil, Trash2, X } from 'lucide-react';
import type { Tool } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import { cx } from '../lib/cx';
import { useDialog } from '../hooks/useDialog';

interface Props {
  tool: Tool;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onClose: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
}

export function ToolModal({ tool, isFavorite, onToggleFavorite, onClose, onDelete, onEdit }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const cat = CATEGORY_MAP[tool.category];
  const Icon = cat.icon;
  useDialog(onClose);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${tool.name} details`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-t-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Icon size={22} />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">{tool.name}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{cat.label}</p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            autoFocus
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{tool.description}</p>

        {tool.tags && tool.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tool.tags.map((t) => (
              <span key={t} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center gap-2">
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium capitalize text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {tool.pricing}
          </span>
          {tool.custom && (
            <span className="rounded-full bg-fuchsia-100 px-2 py-0.5 text-xs font-medium text-fuchsia-700 dark:bg-fuchsia-950/50 dark:text-fuchsia-300">
              Custom
            </span>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
              className={cx(
                'inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition',
                isFavorite
                  ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300'
                  : 'border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800',
              )}
            >
              <Heart size={15} fill={isFavorite ? 'currentColor' : 'none'} /> {isFavorite ? 'Favorited' : 'Favorite'}
            </button>
            {onEdit && (
              <button
                type="button"
                onClick={onEdit}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-indigo-950/40"
              >
                <Pencil size={15} /> Edit
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={onDelete}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/40"
              >
                <Trash2 size={15} /> Delete
              </button>
            )}
          </div>
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
          >
            Visit site <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
