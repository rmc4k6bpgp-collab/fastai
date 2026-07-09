import type { Tool } from '../types';

export function upsertTool(tools: Tool[], tool: Tool): Tool[] {
  const idx = tools.findIndex((t) => t.id === tool.id);
  if (idx === -1) return [tool, ...tools];
  const next = tools.slice();
  next[idx] = tool;
  return next;
}

export function removeTool(tools: Tool[], id: string): Tool[] {
  return tools.filter((t) => t.id !== id);
}

export function createCustomId(existing: Tool[], seedIds: string[]): string {
  const used = new Set<string>([...existing.map((t) => t.id), ...seedIds]);
  let n = Date.now();
  let candidate = `custom-${n.toString(36)}`;
  while (used.has(candidate)) {
    n += 1;
    candidate = `custom-${n.toString(36)}`;
  }
  return candidate;
}
