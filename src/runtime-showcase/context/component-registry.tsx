import {
  type ComponentType,
  type Context,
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

export function ComponentsProvider({
  components,
  children,
}: {
  components: Partial<ShowcaseComponentMap>;
  children?: ReactNode;
}): ReactNode {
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
}

export function useComponents() {
  return useContext(ComponentRegistryContext);
}
