import { useContext } from 'react';
import { ComponentRegistryContext } from './context.ts';
import type { ShowcaseComponentMap } from './types.ts';

/**
 * Hook to use actual provided component implementations.
 * @returns Component map.
 */
export function useComponents(): ShowcaseComponentMap {
  return useContext(ComponentRegistryContext);
}
