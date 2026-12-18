import type { RouterLocation } from '@krutoo/utils/router';
import type { StoryModule } from '#core';
import type { PathnameRoutingOptions, ShowcaseRouting } from './types.ts';
import { addBasePath, formatStoryPathname, removeBasePath } from './utils.ts';

export class PathnameRouting implements ShowcaseRouting {
  protected publicPath?: string;
  protected sandboxPathname: string;

  constructor(options: PathnameRoutingOptions = {}) {
    this.publicPath = options.publicPath;
    this.sandboxPathname = options.sandboxPathname ?? './sandbox.html';
  }

  getStoryPathname(location: RouterLocation): string {
    const result = `${location.pathname.replace(/\/$/, '')}/`;

    if (this.publicPath) {
      return formatStoryPathname(removeBasePath(this.publicPath, result));
    }

    return formatStoryPathname(result);
  }

  getStoryShowcaseUrl(story: StoryModule): string {
    const result = `.${story.pathname}`;

    if (this.publicPath) {
      return addBasePath(this.publicPath, result);
    }

    return story.pathname;
  }

  getStorySandboxUrl(story: StoryModule): string {
    const result = `${this.sandboxPathname}?path=${story.pathname}`;

    if (this.publicPath) {
      return addBasePath(this.publicPath, result);
    }

    return result;
  }
}
