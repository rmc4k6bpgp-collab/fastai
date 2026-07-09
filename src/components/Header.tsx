import { Plus, Sparkles } from 'lucide-react';
import type { Theme } from '../lib/theme';
import { SearchBar } from './SearchBar';
import { ThemeToggle } from './ThemeToggle';

interface Props {
  query: string;
  onQueryChange: (value: string) => void;
  theme: Theme;
  onToggleTheme: () => void;
  onAdd: () => void;
}

export function Header({ query, onQueryChange, theme, onToggleTheme, onAdd }: Props) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-sm">
            <Sparkles size={18} />
          </span>
          <div>
            <h1 className="text-base font-semibold leading-tight text-slate-900 dark:text-slate-50">FastAI</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">A curated catalog of popular AI tools</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-full md:w-80 lg:w-96">
            <SearchBar value={query} onChange={onQueryChange} />
          </div>
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500"
          >
            <Plus size={16} /> <span className="hidden sm:inline">Add tool</span>
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
