import type { Store } from '@krutoo/utils/store';
import type { StoryModule } from '#core';
import type { ShowcaseRouting } from '#showcase/routing';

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
