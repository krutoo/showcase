import { useContext } from 'react';
import type { StoryModule } from '#core';
import { ShowcaseContext } from './context.ts';

export function useStories(): StoryModule[] {
  const { config } = useContext(ShowcaseContext);

  return config.stories;
}
