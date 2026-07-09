import { useDeferredValue, useMemo, useState } from 'react';
import type { Category, Tool } from './types';
import { SEED_TOOLS } from './data/tools';
import { categoryCounts, filterTools } from './lib/filter';
import { useFavorites } from './hooks/useFavorites';
import { useCustomTools } from './hooks/useCustomTools';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { CategoryBar } from './components/CategoryBar';
import { ToolGrid } from './components/ToolGrid';
import { ToolModal } from './components/ToolModal';
import { AddToolForm } from './components/AddToolForm';

export default function App() {
  const { theme, toggle: toggleTheme } = useTheme();
  const favorites = useFavorites();
  const seedIds = useMemo(() => SEED_TOOLS.map((t) => t.id), []);
  const customTools = useCustomTools(seedIds);

  const allTools = useMemo(() => [...customTools.tools, ...SEED_TOOLS], [customTools.tools]);

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Tool | null>(null);

  const deferredQuery = useDeferredValue(query);
  const counts = useMemo(() => categoryCounts(allTools, deferredQuery), [allTools, deferredQuery]);
  const visible = useMemo(
    () =>
      filterTools(allTools, {
        query: deferredQuery,
        category: activeCategory,
        favoritesOnly: showFavoritesOnly,
        favoriteIds: favorites.ids,
      }),
    [allTools, deferredQuery, activeCategory, showFavoritesOnly, favorites.ids],
  );

  const selected = selectedId ? allTools.find((t) => t.id === selectedId) ?? null : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        query={query}
        onQueryChange={setQuery}
        theme={theme}
        onToggleTheme={toggleTheme}
        onAdd={() => setAdding(true)}
      />
      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <CategoryBar
          counts={counts}
          active={activeCategory}
          onChange={(c) => {
            setActiveCategory(c);
            setShowFavoritesOnly(false);
          }}
          favoritesCount={favorites.count}
          showFavoritesOnly={showFavoritesOnly}
          onToggleFavorites={() => {
            setShowFavoritesOnly((v) => !v);
            setActiveCategory('all');
          }}
        />
        <ToolGrid
          tools={visible}
          has={favorites.has}
          onToggleFavorite={favorites.toggle}
          onOpen={setSelectedId}
        />
      </main>

      {selected && (
        <ToolModal
          tool={selected}
          isFavorite={favorites.has(selected.id)}
          onToggleFavorite={() => favorites.toggle(selected.id)}
          onClose={() => setSelectedId(null)}
          onDelete={
            selected.custom
              ? () => {
                  customTools.remove(selected.id);
                  setSelectedId(null);
                }
              : undefined
          }
          onEdit={
            selected.custom
              ? () => {
                  setEditing(selected);
                  setSelectedId(null);
                }
              : undefined
          }
        />
      )}

      {adding && (
        <AddToolForm
          onSubmit={(input) => {
            customTools.add(input);
            setAdding(false);
          }}
          onCancel={() => setAdding(false)}
        />
      )}

      {editing && (
        <AddToolForm
          initial={editing}
          onSubmit={(input) => {
            customTools.update({ ...editing, ...input });
            setEditing(null);
          }}
          onCancel={() => setEditing(null)}
        />
      )}
    </div>
  );
}
