import { type Context, createContext } from 'react';
import type { ShowcaseComponentMap } from './types.ts';

/** @internal */
export const COMPONENTS_STUB: ShowcaseComponentMap = {
  // IMPORTANT: we can't use default components here because it will cause cyclic dependencies
  Aside: () => null,
  Header: () => null,
  HeaderLinks: () => null,
  HeaderLogo: () => null,
  Main: () => null,
  Modals: () => null,
  CodeBlock: () => null,
};

/**
 * Context for injecting UI component implementation.
 */
export const ComponentRegistryContext: Context<ShowcaseComponentMap> =
  createContext<ShowcaseComponentMap>(COMPONENTS_STUB);

ComponentRegistryContext.displayName = 'ComponentRegistryContext';
