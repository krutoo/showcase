import type { RouterLocation } from '@krutoo/utils/router';
import type { StoryModule } from '#core';
import type { QueryRoutingOptions, ShowcaseRouting } from './types.ts';

export class QueryRouting implements ShowcaseRouting {
  protected sandboxPathname: string;

  constructor(options: QueryRoutingOptions = {}) {
    this.sandboxPathname = options.sandboxPathname ?? './sandbox.html';
  }

  getStoryPathname(location: RouterLocation): string | null {
    return new URLSearchParams(location.search).get('path');
  }

  getStoryShowcaseUrl(story: StoryModule): string {
    return `?path=${story.pathname}`;
  }

  getStorySandboxUrl(story: StoryModule): string {
    return `${this.sandboxPathname}?path=${story.pathname}`;
  }
}
