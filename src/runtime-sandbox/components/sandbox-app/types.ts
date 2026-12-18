import type { StoryModule } from '#core';

export interface SandboxAppProps {
  stories: StoryModule[];
  defineStoryPathname?: () => string;
}
