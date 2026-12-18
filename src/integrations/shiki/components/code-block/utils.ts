import { isValidElement } from 'react';
import { type HighlighterCore, createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import themeLight from 'shiki/themes/github-light.mjs';
import themeDark from 'shiki/themes/one-dark-pro.mjs';
import type { CodeBlockProps } from '../../../../runtime-showcase/components/code-block';
import type { CodeProps } from './types';

const defaultThemes = {
  light: {
    name: 'github-light',
    theme: themeLight,
  },
  dark: {
    name: 'one-dark-pro',
    theme: themeDark,
  },
};

/**
 * Returns promise that resolves with default configured highlighter.
 * @returns Promise.
 */
export function getDefaultHighlighter(): Promise<HighlighterCore> {
  // @todo надо как-то подгружать языки по требованию с помощью loadLanguage
  return createHighlighterCore({
    engine: createJavaScriptRegexEngine(),
    langs: [
      // default langs:
      import('shiki/langs/html.mjs'),
      import('shiki/langs/css.mjs'),
      import('shiki/langs/js.mjs'),
      import('shiki/langs/json.mjs'),
      import('shiki/langs/jsx.mjs'),
      import('shiki/langs/ts.mjs'),
      import('shiki/langs/tsx.mjs'),
      import('shiki/langs/md.mjs'),
    ],
    themes: [
      // default themes:
      defaultThemes.light.theme,
      defaultThemes.dark.theme,
    ],
  });
}

/**
 * Returns default theme.
 * When called without arguments returns "dual theme" object.
 * @param ctx Context.
 * @returns Theme.
 */
export function getDefaultTheme(ctx?: { colorScheme?: string }): string | Record<string, string> {
  if (!ctx) {
    return {
      light: defaultThemes.light.name,
      dark: defaultThemes.dark.name,
    };
  }

  if (ctx.colorScheme === 'dark') {
    return defaultThemes.dark.name;
  }

  return defaultThemes.light.name;
}

export function defineSource({
  children,
  lang,
}: Pick<CodeBlockProps, 'children' | 'lang'>): null | { lang: string | undefined; code: string } {
  // default strategy: children is string with source code
  if (typeof children === 'string') {
    return {
      code: children,
      lang,
    };
  }

  // strategy to make CodeBlock MDX-ready
  if (
    isValidElement<CodeProps>(children) &&
    children.type === 'code' &&
    typeof children.props.children === 'string'
  ) {
    return {
      code: children.props.children,
      lang: /^language-(.+)$/g.exec(children.props.className ?? '')?.[1] ?? lang,
    };
  }

  return null;
}
