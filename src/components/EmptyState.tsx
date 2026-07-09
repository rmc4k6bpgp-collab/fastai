import { SearchX } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
      <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800">
        <SearchX size={22} />
      </span>
      <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">No tools found</h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Try a different search term or category, or add your own tool.
      </p>
    </div>
  );
}
