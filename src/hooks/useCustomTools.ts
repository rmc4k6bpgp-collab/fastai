import { useCallback, useState } from 'react';
import type { Tool } from '../types';
import { createCustomId, removeTool, upsertTool } from '../lib/customTools';
import { readJSON, writeJSON } from '../lib/storage';

const KEY = 'aitd:custom-tools';

export function useCustomTools(seedIds: string[]) {
  const [tools, setTools] = useState<Tool[]>(() => readJSON<Tool[]>(KEY, []));

  const add = useCallback(
    (input: Omit<Tool, 'id' | 'custom'>) => {
      const tool: Tool = { ...input, id: createCustomId(tools, seedIds), custom: true };
      setTools((prev) => {
        const next = upsertTool(prev, tool);
        writeJSON(KEY, next);
        return next;
      });
      return tool;
    },
    [tools, seedIds],
  );

  const update = useCallback((tool: Tool) => {
    setTools((prev) => {
      const next = upsertTool(prev, tool);
      writeJSON(KEY, next);
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setTools((prev) => {
      const next = removeTool(prev, id);
      writeJSON(KEY, next);
      return next;
    });
  }, []);

  return { tools, add, update, remove };
}
