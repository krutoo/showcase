import { type FC, useMemo } from 'react';
import { useShallowMemo } from '@krutoo/utils/react';
import { ComponentRegistryContext } from './context.ts';
import { DefaultComponents } from './defaults.ts';
import type { ComponentsProviderProps, ShowcaseComponentMap } from './types.ts';

/**
 * Components provider. Allows to provide custom components to `ShowcaseApp`.
 * @param props Props.
 * @returns `ReactNode`.
 */
export const ComponentsProvider: FC<ComponentsProviderProps> = ({ components, children }) => {
  const customComponents = useShallowMemo(components);

  const value = useMemo<ShowcaseComponentMap>(() => {
    return {
      ...DefaultComponents,
      ...customComponents,
    };
  }, [customComponents]);

  return (
    <ComponentRegistryContext.Provider value={value}>{children}</ComponentRegistryContext.Provider>
  );
};
