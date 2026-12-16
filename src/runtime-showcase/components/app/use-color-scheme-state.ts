import { useContext, useEffect, useMemo } from 'react';
import { useMatchMedia, useShallowMemo, useStorageItem } from '@krutoo/utils/react';
import { ShowcaseContext } from '../../context/showcase';

export interface UseColorSchemeStateOptions {
  classes: Record<string, string | undefined>;
}

export interface UseColorSchemeStateReturn {
  colorScheme: 'dark' | 'light';
  toggleColorScheme: VoidFunction;
  props:
    | undefined
    | {
        className: string;
        dataAttr: string;
      };
}

export function useColorSchemeState({
  classes,
}: UseColorSchemeStateOptions): UseColorSchemeStateReturn {
  const { config } = useContext(ShowcaseContext);
  const { defaults, enabled, attributeTarget } = config.colorSchemes;
  const isDefaultDark = useMatchMedia('(prefers-color-scheme: dark)');
  const defaultScheme = enabled && isDefaultDark ? 'dark' : 'light';
  const storageItemKey = `${config.title ?? 'showcase'}:color-scheme`;
  const [savedScheme, setSavedScheme] = useStorageItem(storageItemKey, {
    storage: () => localStorage,
  });

  const scheme = savedScheme ?? defaultScheme;
  const stableClasses = useShallowMemo(classes);
  const className = stableClasses[scheme] ?? '';
  const enabledForRoot = enabled && attributeTarget === 'rootElement';

  useEffect(() => {
    if (attributeTarget !== 'documentElement') {
      return;
    }

    if (enabled && scheme) {
      document.documentElement.setAttribute('data-color-scheme', scheme);

      if (defaults) {
        document.documentElement.classList.add(className);
      }

      return () => {
        document.documentElement.removeAttribute('data-color-scheme');

        if (defaults) {
          document.documentElement.classList.remove(className);
        }
      };
    }
  }, [enabled, attributeTarget, defaults, scheme, className]);

  return useMemo(() => {
    return {
      colorScheme: scheme as 'light' | 'dark',
      toggleColorScheme: () => {
        setSavedScheme(scheme === 'dark' ? 'light' : 'dark');
      },
      props: enabledForRoot ? { className, dataAttr: scheme } : undefined,
    };
  }, [scheme, setSavedScheme, className, enabledForRoot]);
}
