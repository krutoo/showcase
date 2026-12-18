import type { RouterLocation } from '@krutoo/utils/router';
import type { StoryModule } from '#core';

/** Routing interface to define story urls. */
export interface ShowcaseRouting {
  /** Get story pathname from location. */
  getStoryPathname: (location: RouterLocation) => string | null;

  /** Get url to story sandbox url. */
  getStorySandboxUrl: (story: StoryModule) => string;

  /** Get url to story showcase page url. */
  getStoryShowcaseUrl: (story: StoryModule) => string;
}

export interface PathnameRoutingOptions {
  /**
   * Public path.
   * Will be used for correct routing between showcase pages.
   * By default public path is empty means your app is running on root path ("/").
   */
  publicPath?: string;

  /**
   * Path that will be used for defining story sandbox URL.
   * @default `./sandbox.html`
   */
  sandboxPathname?: string;
}

export interface QueryRoutingOptions {
  /**
   * Path that will be used for defining story sandbox URL.
   * @default `./sandbox.html`
   */
  sandboxPathname?: string;
}
