import type { Category, Pricing } from '../types';
import { CATEGORY_KEYS } from '../types';

export interface ToolInput {
  name: string;
  description: string;
  category: string;
  url: string;
  pricing: string;
  tags?: string;
}

export type ValidationErrors = Partial<Record<keyof ToolInput, string>>;

const PRICINGS: Pricing[] = ['free', 'freemium', 'paid'];

export function validateTool(input: ToolInput): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!input.name.trim()) errors.name = 'Name is required.';
  if (!input.description.trim()) errors.description = 'Description is required.';
  if (!CATEGORY_KEYS.includes(input.category as Category)) errors.category = 'Select a category.';
  if (!input.url.trim()) errors.url = 'URL is required.';
  else {
    try {
      new URL(input.url.trim());
    } catch {
      errors.url = 'Enter a valid URL.';
    }
  }
  if (!PRICINGS.includes(input.pricing as Pricing)) errors.pricing = 'Select a pricing tier.';
  return errors;
}

export function parseTags(tags: string): string[] {
  return tags
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
}
