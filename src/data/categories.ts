import {
  MessageSquare,
  Image as ImageIcon,
  Video,
  Music,
  PenLine,
  Code2,
  Briefcase,
  Search,
  Palette,
  BarChart3,
  type LucideIcon,
} from 'lucide-react';
import type { Category } from '../types';

export interface CategoryMeta {
  key: Category;
  label: string;
  icon: LucideIcon;
}

export const CATEGORIES: CategoryMeta[] = [
  { key: 'chat', label: 'Chat & Assistants', icon: MessageSquare },
  { key: 'image', label: 'Image', icon: ImageIcon },
  { key: 'video', label: 'Video', icon: Video },
  { key: 'audio', label: 'Audio & Music', icon: Music },
  { key: 'writing', label: 'Writing', icon: PenLine },
  { key: 'coding', label: 'Coding', icon: Code2 },
  { key: 'productivity', label: 'Productivity', icon: Briefcase },
  { key: 'research', label: 'Research', icon: Search },
  { key: 'design', label: 'Design', icon: Palette },
  { key: 'data', label: 'Data & Analytics', icon: BarChart3 },
];

export const CATEGORY_MAP: Record<Category, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c]),
) as Record<Category, CategoryMeta>;
