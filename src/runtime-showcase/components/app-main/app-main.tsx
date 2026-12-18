import type { FC } from 'react';
import { useCurrentStory } from '../../context/showcase';
import { Main } from '../layout';
import { StoryPlaceholder } from '../story-placeholder';
import { StoryViewer } from '../story-viewer';

export const AppMain: FC = () => {
  const story = useCurrentStory();

  return <Main>{story ? <StoryViewer story={story} /> : <StoryPlaceholder />}</Main>;
};
