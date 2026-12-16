import { useContext, useEffect, useMemo, useState } from 'react';
import type { HighlighterCore } from 'shiki/core';
import { CodeBlockContext, defaultCodeBlockContextValue } from './context';
import { getDefaultHighlighterCore, getDefaultTheme } from './utils';

interface SingletonPool {
  highlighter: HighlighterCore | null;
}

const singletons: SingletonPool = {
  highlighter: null,
};

export function useHighlighter(): {
  highlighter: HighlighterCore | null;
  getTheme: (ctx: { colorScheme: string | undefined }) => string;
} {
  const context = useContext(CodeBlockContext);
  const { highlighter: givenHighlighter, theme: givenTheme } = context;
  const [highlighter, setHighlighter] = useState<HighlighterCore | null>(null);

  useEffect(() => {
    if (context.highlighter || context !== defaultCodeBlockContextValue) {
      return;
    }

    let mount = true;

    if (singletons.highlighter) {
      setHighlighter(singletons.highlighter);
      return;
    }

    getDefaultHighlighterCore()
      .then(result => {
        if (!mount) {
          return;
        }

        singletons.highlighter = result;

        setHighlighter(result);
      })
      .catch(error => {
        // eslint-disable-next-line no-console
        console.error(error);
      });

    return () => {
      mount = false;
    };
  }, [context]);

  return useMemo(
    () => ({
      highlighter: givenHighlighter ?? highlighter,
      getTheme(ctx) {
        if (!givenHighlighter) {
          return getDefaultTheme(ctx);
        }

        return typeof givenTheme === 'function' ? givenTheme(ctx) : givenTheme;
      },
    }),
    [highlighter, givenHighlighter, givenTheme],
  );
}
