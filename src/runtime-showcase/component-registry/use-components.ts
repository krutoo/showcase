import { useContext, useMemo } from 'react';
import { useShallowMemo } from '@krutoo/utils/react';
import { ComponentRegistryContext } from './context.ts';
import { DefaultComponents } from './defaults.ts';
import type { ShowcaseComponentMap } from './types.ts';

/**
 * Hook to use actual provided component implementations.
 * @returns Component map.
 */
export function useComponents(): ShowcaseComponentMap {
  const customComponents = useShallowMemo(useContext(ComponentRegistryContext));

  return useMemo<ShowcaseComponentMap>(() => {
    return {
      ...DefaultComponents,
      ...customComponents,
    };
  }, [customComponents]);
}
