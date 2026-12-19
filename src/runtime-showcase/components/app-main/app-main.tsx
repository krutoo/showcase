import type { FC } from 'react';
import { Main } from '#showcase/components/layout';
import { StoryPlaceholder } from '#showcase/components/story-placeholder';
import { StoryView } from '#showcase/components/story-view';
import { useCurrentStory } from '#showcase/stories';

export const AppMain: FC = () => {
  const story = useCurrentStory();

  return <Main>{story ? <StoryView story={story} /> : <StoryPlaceholder />}</Main>;
};
