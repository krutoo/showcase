import { useContext, useEffect, useMemo } from 'react';
import { useMatchMedia, useStorageItem } from '@krutoo/utils/react';
import { ShowcaseContext } from '#showcase/stories';
import { setColorScheme } from './set-color-scheme.ts';
import styles from './color-schemes.m.css';

export interface UseColorSchemeRootReturn {
  colorScheme: 'dark' | 'light';
  toggleColorScheme: VoidFunction;
  props:
    | undefined
    | {
        'data-color-scheme': string;
        className?: string;
      };
}

/**
 * Hook for setting color scheme attributes to root element or document.
 * @returns Color scheme controls.
 * @internal
 */
export function useColorSchemeRoot(): UseColorSchemeRootReturn {
  const { config } = useContext(ShowcaseContext);
  const { title } = config;
  const { defaults = true, enabled, attributeTarget } = config.colorSchemes;

  const preferredDark = useMatchMedia('(prefers-color-scheme: dark)');
  const defaultScheme = preferredDark ? 'dark' : 'light';
  const storageKey = `${title ?? 'showcase'}:color-scheme`;
  const [savedScheme, setSavedScheme] = useStorageItem(storageKey, {
    storage: () => localStorage,
  });

  const scheme = savedScheme ?? defaultScheme;
  const className = styles[`default-${scheme}`];
  const enabledForRoot = enabled && attributeTarget === 'rootElement';

  useEffect(() => {
    if (!enabled || !scheme || attributeTarget !== 'documentElement') {
      return;
    }

    return setColorScheme(document.documentElement, scheme, defaults ? className : undefined);
  }, [enabled, attributeTarget, defaults, scheme, className]);

  return useMemo(() => {
    return {
      colorScheme: scheme as 'light' | 'dark',
      toggleColorScheme() {
        setSavedScheme(scheme === 'dark' ? 'light' : 'dark');
      },
      props: enabledForRoot ? { className, 'data-color-scheme': scheme } : undefined,
    };
  }, [scheme, setSavedScheme, className, enabledForRoot]);
}
