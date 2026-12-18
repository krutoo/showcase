import { useContext, useMemo } from 'react';
import { useLocation } from '@krutoo/utils/react';
import { StoryService } from '#runtime';
import { ShowcaseContext } from './context.ts';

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
