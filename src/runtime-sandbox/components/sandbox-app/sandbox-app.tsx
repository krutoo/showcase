import { type FC, useMemo, useRef, useState } from 'react';
import { useIsomorphicLayoutEffect } from '@krutoo/utils/react';
import { StoryService } from '#runtime';
import { StoryLayout } from '#showcase/components/story-layout';
import type { SandboxAppProps } from './types.ts';

export const SandboxApp: FC<SandboxAppProps> = ({
  stories,
  defineStoryPathname = defaultDefinePathname,
}) => {
  const [pathname, setPathname] = useState<string | null>(null);

  const currentStory = useMemo(() => {
    const story = stories.find(s => s.pathname === pathname);

    if (!story) {
      return null;
    }

    return new StoryService(story);
  }, [stories, pathname]);

  const defineStoryPathnameRef = useRef(defineStoryPathname);

  // определяем pathname текущего story-модуля
  useIsomorphicLayoutEffect(() => {
    setPathname(defineStoryPathnameRef.current());
  }, []);

  // меняем title страницы
  useIsomorphicLayoutEffect(() => {
    const storyTitle = currentStory?.getTitle();

    if (storyTitle) {
      document.title = storyTitle;
    }
  }, [currentStory]);

  // применяем параметры фона
  useIsomorphicLayoutEffect(() => {
    const background = currentStory?.getDefaultBackground();

    if (typeof background === 'string') {
      document.documentElement.style.setProperty('background', background);
    }
  }, [currentStory]);

  const Component = currentStory?.getComponent();

  if (!Component) {
    return null;
  }

  return (
    <StoryLayout variant={currentStory?.getLayout()}>
      <Component />
    </StoryLayout>
  );
};

function defaultDefinePathname(): string {
  return new URL(window.location.href).searchParams.get('path') ?? '';
}
