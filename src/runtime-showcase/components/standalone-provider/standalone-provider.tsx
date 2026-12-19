import { type FC, type ReactNode, useContext, useEffect, useMemo } from 'react';
import { isObject } from '@krutoo/utils';
import { RouterContext, useStableCallback } from '@krutoo/utils/react';
import { BrowserRouter } from '@krutoo/utils/router';
import { createStore } from '@krutoo/utils/store';
import { COMPONENTS_STUB } from '#showcase/component-registry';
import { ComponentRegistryContext } from '#showcase/component-registry';
import { DefaultComponents } from '#showcase/component-registry/defaults';
import { findFirstMenuItem, getMenuItems } from '#showcase/menu';
import {
  QueryRouting,
  RoutingContext,
  type ShowcaseRouting,
  extendRouting,
} from '#showcase/routing';
import { useMountEffect } from '#showcase/shared/hooks';
import { ShowcaseContext, type ShowcaseContextValue } from '#showcase/stories';
import type { StandaloneAppConfig } from '#showcase/types';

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
  } = props;

  const menuStore = useMemo(() => createStore<{ open: boolean }>({ open: false }), []);
  const toggleMenu = useStableCallback(() => menuStore.set({ open: !menuStore.get().open }));

  const router = useMemo(() => givenRouter ?? new BrowserRouter(), [givenRouter]);

  const routing = useMemo<ShowcaseRouting>(() => {
    return givenRouting ?? new QueryRouting();
  }, [givenRouting]);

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

  const components = useContext(ComponentRegistryContext);

  return (
    <RouterContext.Provider value={router}>
      <RoutingContext.Provider value={extendedRouting}>
        <ShowcaseContext.Provider value={context}>
          {components === COMPONENTS_STUB ? (
            <ComponentRegistryContext.Provider value={DefaultComponents}>
              {children}
            </ComponentRegistryContext.Provider>
          ) : (
            children
          )}
        </ShowcaseContext.Provider>
      </RoutingContext.Provider>
    </RouterContext.Provider>
  );
};
