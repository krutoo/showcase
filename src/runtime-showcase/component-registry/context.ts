import { type Context, createContext } from 'react';
import type { ShowcaseComponentMap } from './types.ts';

/**
 * Context for injecting UI component implementation.
 */
export const ComponentRegistryContext: Context<ShowcaseComponentMap> =
  createContext<ShowcaseComponentMap>({
    Aside: () => null,
    Header: () => null,
    HeaderLinks: () => null,
    HeaderLogo: () => null,
    Main: () => null,
    Modals: () => null,
    CodeBlock: () => null,
  });

ComponentRegistryContext.displayName = 'ComponentRegistryContext';
