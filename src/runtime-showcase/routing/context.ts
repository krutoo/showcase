import { type Context, createContext } from 'react';
import type { StoryModule } from '#core';
import { QueryRouting } from './query-routing.ts';
import type { ShowcaseRouting } from './types.ts';

export interface ExtendedShowcaseRouting extends ShowcaseRouting {
  pathnameToUrl: (storyPathname: string) => string | undefined;
}

export function extendRouting(
  routing: ShowcaseRouting,
  stories: StoryModule[],
): ExtendedShowcaseRouting {
  return {
    getStoryPathname: routing.getStoryPathname.bind(routing),
    getStoryShowcaseUrl: routing.getStoryShowcaseUrl.bind(routing),
    getStorySandboxUrl: routing.getStorySandboxUrl.bind(routing),
    pathnameToUrl(pathname) {
      const story = stories.find(item => item.pathname === pathname);

      if (!story) {
        return undefined;
      }

      return routing.getStoryShowcaseUrl(story);
    },
  };
}

export const RoutingContext: Context<ExtendedShowcaseRouting> =
  createContext<ExtendedShowcaseRouting>(extendRouting(new QueryRouting(), []));

RoutingContext.displayName = 'RoutingContext';
