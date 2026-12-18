import type { ComponentType, ReactNode } from 'react';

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
