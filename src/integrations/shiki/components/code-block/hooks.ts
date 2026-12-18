import { useContext, useEffect, useMemo, useState } from 'react';
import { once } from '@krutoo/utils';
import type { HighlighterCore } from 'shiki/core';
import { CodeBlockContext, defaultCodeBlockContextValue } from './context.ts';
import { getDefaultHighlighter, getDefaultTheme } from './utils.ts';

// IMPORTANT: make singleton by using once
const initDefaultHighlighterCore = once(getDefaultHighlighter);

export function useHighlighter(): {
  highlighter: HighlighterCore | null;
  getTheme: (ctx: { colorScheme: string | undefined }) => string | Record<string, string>;
} {
  const context = useContext(CodeBlockContext);
  const { highlighter: givenHighlighter, theme: givenTheme } = context;
  const [highlighter, setHighlighter] = useState<HighlighterCore | null>(null);

  useEffect(() => {
    if (context.highlighter || context !== defaultCodeBlockContextValue) {
      return;
    }

    let mount = true;

    initDefaultHighlighterCore()
      .then(result => {
        if (!mount) {
          return;
        }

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
