import { useContext, useMemo } from 'react';
import type { StoryModule } from '#core';
import { StoryService } from '#runtime';
import { ShowcaseContext } from './context.ts';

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
