export function isFavorite(ids: string[], id: string): boolean {
  return ids.includes(id);
}

export function toggleFavorite(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}
