import { useContext, useEffect, useMemo } from 'react';
import { useMatchMedia, useStorageItem } from '@krutoo/utils/react';
import { ShowcaseContext } from '../../context/showcase';
import { setColorScheme } from '../../utils/set-color-scheme';

export interface UseColorSchemeRootOptions {
  classes: Record<string, string | undefined>;
}

export interface UseColorSchemeRootReturn {
  colorScheme: 'dark' | 'light';
  toggleColorScheme: VoidFunction;
  props:
    | undefined
    | {
        dataAttr: string;
        className?: string;
      };
}

/**
 * Hook for setting color scheme attributes to root element or document.
 * @param options Options.
 * @returns Color scheme controls.
 * @internal
 */
export function useColorSchemeRoot({
  classes,
}: UseColorSchemeRootOptions): UseColorSchemeRootReturn {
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
  const className = classes[scheme];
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
      props: enabledForRoot ? { className, dataAttr: scheme } : undefined,
    };
  }, [scheme, setSavedScheme, className, enabledForRoot]);
}
