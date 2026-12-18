import { useContext, useMemo } from 'react';
import { ShowcaseContext } from '#showcase/stories';
import type { AnyMenuNode } from './types.ts';
import { getMenuItems } from './utils.ts';

/**
 * Returns menu items for actual stories.
 * @param options Options.
 * @returns Menu items array.
 */
export function useMenuItems({ grouping = true }: { grouping?: boolean } = {}): AnyMenuNode[] {
  const { config } = useContext(ShowcaseContext);
  const { stories } = config;

  return useMemo(() => getMenuItems(stories, { grouping }), [stories, grouping]);
}
