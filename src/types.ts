export type Pricing = 'free' | 'freemium' | 'paid';

export type Category =
  | 'chat'
  | 'image'
  | 'video'
  | 'audio'
  | 'writing'
  | 'coding'
  | 'productivity'
  | 'research'
  | 'design'
  | 'data';

export const CATEGORY_KEYS: Category[] = [
  'chat',
  'image',
  'video',
  'audio',
  'writing',
  'coding',
  'productivity',
  'research',
  'design',
  'data',
];

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: Category;
  url: string;
  pricing: Pricing;
  tags?: string[];
  featured?: boolean;
  custom?: boolean;
}
