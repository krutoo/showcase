import {
  type ComponentType,
  type Context,
  type FC,
  type ReactNode,
  createContext,
  useContext,
  useMemo,
} from 'react';
import { useShallowMemo } from '@krutoo/utils/react';
import { AppAside } from '../components/app-aside';
import { AppHeader } from '../components/app-header';
import { AppMain } from '../components/app-main';
import { AppModals } from '../components/app-modals';
import { CodeBlock } from '../components/code-block';
import { HeaderLinks } from '../components/header-links';
import { Logo } from '../components/logo';

export interface ShowcaseComponentMap {
  Aside: ComponentType;
  Header: ComponentType;
  HeaderLinks: ComponentType;
  HeaderLogo: ComponentType;
  Main: ComponentType;
  Modals: ComponentType;
  CodeBlock: ComponentType<{ lang?: string; background?: 'unset'; children?: ReactNode }>;
}

export interface ComponentsProviderProps {
  components: Partial<ShowcaseComponentMap>;
  children?: ReactNode;
}

export const DefaultComponents: ShowcaseComponentMap = {
  Aside: AppAside,
  Header: AppHeader,
  HeaderLinks,
  HeaderLogo: Logo,
  Main: AppMain,
  Modals: AppModals,
  CodeBlock,
};

/**
 * Context for injecting UI component implementation.
 */
export const ComponentRegistryContext: Context<ShowcaseComponentMap> =
  createContext<ShowcaseComponentMap>(DefaultComponents);

ComponentRegistryContext.displayName = 'ComponentRegistryContext';

/**
 * Components provider. Allows to provide custom components to `ShowcaseApp`.
 * @param props Props.
 * @returns `ReactNode`.
 */
export const ComponentsProvider: FC<ComponentsProviderProps> = ({ components, children }) => {
  const stableComponents = useShallowMemo(components);

  const value = useMemo<ShowcaseComponentMap>(() => {
    return {
      ...DefaultComponents,
      ...stableComponents,
    };
  }, [stableComponents]);

  return (
    <ComponentRegistryContext.Provider value={value}>{children}</ComponentRegistryContext.Provider>
  );
};

/**
 * Hook to use actual provided component implementations.
 * @returns Component map.
 */
export function useComponents() {
  return useContext(ComponentRegistryContext);
}
