import type { FC } from 'react';
import { Main } from '#showcase/components/layout';
import { StoryPlaceholder } from '#showcase/components/story-placeholder';
import { StoryViewer } from '#showcase/components/story-viewer';
import { useCurrentStory } from '#showcase/stories';

export const AppMain: FC = () => {
  const story = useCurrentStory();

  return <Main>{story ? <StoryViewer story={story} /> : <StoryPlaceholder />}</Main>;
};
