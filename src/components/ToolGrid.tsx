import type { Tool } from '../types';
import { ToolCard } from './ToolCard';
import { EmptyState } from './EmptyState';

interface Props {
  tools: Tool[];
  has: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onOpen: (id: string) => void;
}

export function ToolGrid({ tools, has, onToggleFavorite, onOpen }: Props) {
  if (tools.length === 0) return <EmptyState />;
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {tools.map((t) => (
        <ToolCard
          key={t.id}
          tool={t}
          isFavorite={has(t.id)}
          onToggleFavorite={onToggleFavorite}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
