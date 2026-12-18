import { type FC, type ReactNode, useEffect, useMemo } from 'react';
import { isObject } from '@krutoo/utils';
import { RouterContext, useStableCallback } from '@krutoo/utils/react';
import { BrowserRouter } from '@krutoo/utils/router';
import { createStore } from '@krutoo/utils/store';
import { RoutingContext, extendRouting } from '../../context/routing';
import { ShowcaseContext, type ShowcaseContextValue } from '../../context/showcase';
import { useMountEffect } from '../../shared/hooks';
import type { ShowcaseRouting, StandaloneAppConfig } from '../../types';
import { findFirstMenuItem, getMenuItems } from '../../utils/menu';
import { QueryRouting } from '../../utils/routing';

export interface StandaloneProviderProps extends StandaloneAppConfig {
  children?: ReactNode;
}

export const StandaloneProvider: FC<StandaloneProviderProps> = props => {
  const {
    //
    children,
    stories,
    defaultStory: givenDefaultStory,
    router: givenRouter,
    routing: givenRouting,
    defineStoryUrl,
  } = props;

  const menuStore = useMemo(() => createStore<{ open: boolean }>({ open: false }), []);
  const toggleMenu = useStableCallback(() => menuStore.set({ open: !menuStore.get().open }));

  const router = useMemo(() => givenRouter ?? new BrowserRouter(), [givenRouter]);

  const routing = useMemo<ShowcaseRouting>(() => {
    if (defineStoryUrl) {
      const base = new QueryRouting();

      return {
        getStoryPathname: base.getStoryPathname.bind(base),
        getStoryShowcaseUrl: base.getStoryShowcaseUrl.bind(base),
        getStorySandboxUrl: defineStoryUrl,
      };
    }

    return givenRouting ?? new QueryRouting();
  }, [givenRouting, defineStoryUrl]);

  const extendedRouting = useMemo(() => {
    return extendRouting(routing, stories);
  }, [routing, stories]);

  const defaultStory = useMemo(
    () =>
      givenDefaultStory ?? {
        pathname: findFirstMenuItem(getMenuItems(stories))?.pathname ?? '',
      },
    [stories, givenDefaultStory],
  );

  const context: ShowcaseContextValue = {
    config: {
      stories,
      title: props.title,
      logoSrc: isObject(props.logoSrc)
        ? {
            light: props.logoSrc.light,
            dark: props.logoSrc.dark,
          }
        : {
            light: props.logoSrc,
          },
      headerLinks: props.headerLinks ?? [],
      search: !!props.storySearch,
      colorSchemes: isObject(props.colorSchemes)
        ? {
            enabled: props.colorSchemes.enabled ?? true,
            attributeTarget: props.colorSchemes.attributeTarget ?? 'rootElement',
            defaults: props.colorSchemes.defaults ?? true,
          }
        : {
            enabled: !!props.colorSchemes,
            attributeTarget: 'rootElement',
            defaults: true,
          },
      routing,
      defaultStory,
    },
    menu: {
      store: menuStore,
      toggle: toggleMenu,
    },
  };

  // connect router if it is created internally
  useEffect(() => {
    if (!givenRouter) {
      return router.connect();
    }
  }, [givenRouter, router]);

  // navigate to story by location or to default story
  useMountEffect(() => {
    const currentStoryPathname = routing.getStoryPathname(router.getLocation());

    const navigateToDefault = () => {
      const story = stories.find(item => item.pathname === defaultStory.pathname);

      if (story) {
        router.navigate(routing.getStoryShowcaseUrl(story));
      }
    };

    if (currentStoryPathname === null) {
      navigateToDefault();
    }

    if (currentStoryPathname === '/') {
      const story = stories.find(item => item.pathname === currentStoryPathname);

      if (!story) {
        navigateToDefault();
      }
    }
  });

  return (
    <RouterContext.Provider value={router}>
      <RoutingContext.Provider value={extendedRouting}>
        <ShowcaseContext.Provider value={context}>{children}</ShowcaseContext.Provider>
      </RoutingContext.Provider>
    </RouterContext.Provider>
  );
};
