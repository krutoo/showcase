import { type Context, createContext } from 'react';
import { createStore } from '@krutoo/utils/store';
import type { ShowcaseContextValue } from './types.ts';

/**
 * Context that available inside ShowcaseApp.
 */
export const ShowcaseContext: Context<ShowcaseContextValue> = createContext<ShowcaseContextValue>({
  config: {
    stories: [],
    headerLinks: [],
    routing: {
      getStorySandboxUrl: () => '/',
      getStoryShowcaseUrl: () => '/',
      getStoryPathname: () => null,
    },
    search: false,
    colorSchemes: {
      enabled: false,
      attributeTarget: 'rootElement',
      defaults: true,
    },
    defaultStory: {
      pathname: '/',
    },
  },
  menu: {
    store: createStore({ open: false }),
    toggle: () => {},
  },
});

ShowcaseContext.displayName = 'ShowcaseContext';
