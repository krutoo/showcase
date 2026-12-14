import { type Context, createContext, useContext, useMemo, useSyncExternalStore } from 'react';
import { useLocation } from '@krutoo/utils/react';
import { type Store, createStore } from '@krutoo/utils/store';
import type { StoryModule } from '#core';
import { StoryService } from '#runtime';
import type { ShowcaseRouting } from '../types';
import { type AnyMenuNode, getMenuItems } from '../utils/menu';

export interface ShowcaseContextValue {
  /** Config, this is processed props given to ShowcaseApp. */
  config: {
    title?: string;
    logoSrc?: { light?: string; dark?: string };
    headerLinks: Array<{ name: string; href: string }>;
    stories: StoryModule[];
    defaultStory: {
      pathname: string;
    };
    routing: ShowcaseRouting;
    search: boolean;
    colorSchemes: {
      enabled: boolean;
      attributeTarget: 'rootElement' | 'documentElement';
      defaults: boolean;
    };
  };

  /** Menu open state. */
  menu: {
    store: Store<{ open: boolean }>;
    toggle: (open: boolean) => void;
  };
}

/** Context that available inside ShowcaseApp. */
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

export function useStories(): StoryModule[] {
  const { config } = useContext(ShowcaseContext);
  const { stories } = config;

  return stories;
}

export function useCurrentStory(): StoryService | undefined {
  const location = useLocation();

  const { config } = useContext(ShowcaseContext);
  const { stories, routing } = config;

  return useMemo(() => {
    const targetPathname = routing.getStoryPathname(location);

    const story = stories.find(item => item.pathname === targetPathname);

    if (!story) {
      return undefined;
    }

    return new StoryService(story);
  }, [stories, location, routing]);
}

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

export function useMainMenu(): [boolean, (open: boolean) => void] {
  const { menu } = useContext(ShowcaseContext);
  const { store, toggle } = menu;
  const state = useSyncExternalStore(store.subscribe, store.get, store.get);

  return useMemo(() => [state.open, toggle], [state.open, toggle]);
}

export function useStorySearchResult(query: string): StoryModule[] {
  const { config } = useContext(ShowcaseContext);
  const { stories } = config;

  const items = useMemo(() => {
    return stories.map(data => new StoryService(data));
  }, [stories]);

  return useMemo(() => {
    if (!query) {
      return stories;
    }

    const result: StoryModule[] = [];

    for (const item of items) {
      if (
        !item.isMenuItemHidden() &&
        (item.getTitle()?.toLowerCase().includes(query.toLowerCase()) ||
          item.getCategory()?.toLowerCase().includes(query.toLowerCase()))
      ) {
        result.push(item.data);
      }
    }

    return result;
  }, [query, stories, items]);
}
