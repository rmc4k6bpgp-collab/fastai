import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { Category, Pricing, Tool } from '../types';
import { CATEGORIES } from '../data/categories';
import { parseTags, validateTool, type ToolInput, type ValidationErrors } from '../lib/validateTool';
import { useDialog } from '../hooks/useDialog';

interface Props {
  onSubmit: (input: Omit<Tool, 'id' | 'custom'>) => void;
  onCancel: () => void;
  initial?: Tool | null;
}

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-500 dark:focus:ring-indigo-900/40';
const labelClass = 'mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300';

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-rose-500">{error}</span>}
    </label>
  );
}

export function AddToolForm({ onSubmit, onCancel, initial }: Props) {
  const [form, setForm] = useState<ToolInput>(() => ({
    name: initial?.name ?? '',
    description: initial?.description ?? '',
    category: initial?.category ?? 'chat',
    url: initial?.url ?? '',
    pricing: initial?.pricing ?? 'freemium',
    tags: initial?.tags?.join(', ') ?? '',
  }));
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [tried, setTried] = useState(false);
  useDialog(onCancel);

  const update = (field: keyof ToolInput, value: string) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (tried) setErrors(validateTool(next));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const errs = validateTool(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category as Category,
      url: form.url.trim(),
      pricing: form.pricing as Pricing,
      tags: parseTags(form.tags ?? ''),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onCancel}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={initial ? 'Edit tool' : 'Add a tool'}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-t-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:rounded-2xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">{initial ? 'Edit tool' : 'Add a tool'}</h2>
          <button type="button" onClick={onCancel} aria-label="Close" className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <Field label="Name" error={errors.name}>
            <input className={inputClass} value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. Awesome AI" />
          </Field>
          <Field label="Description" error={errors.description}>
            <textarea className={inputClass} rows={2} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="What does it do?" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Category" error={errors.category}>
              <select className={inputClass} value={form.category} onChange={(e) => update('category', e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c.key} value={c.key}>{c.label}</option>
                ))}
              </select>
            </Field>
            <Field label="Pricing" error={errors.pricing}>
              <select className={inputClass} value={form.pricing} onChange={(e) => update('pricing', e.target.value)}>
                <option value="free">Free</option>
                <option value="freemium">Freemium</option>
                <option value="paid">Paid</option>
              </select>
            </Field>
          </div>
          <Field label="URL" error={errors.url}>
            <input className={inputClass} value={form.url} onChange={(e) => update('url', e.target.value)} placeholder="https://example.com" />
          </Field>
          <Field label="Tags (optional, comma-separated)">
            <input className={inputClass} value={form.tags ?? ''} onChange={(e) => update('tags', e.target.value)} placeholder="writing, marketing" />
          </Field>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button type="button" onClick={onCancel} className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
              Cancel
            </button>
            <button type="submit" className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500">
              {initial ? 'Save changes' : 'Save tool'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
