import { createContext } from 'react';
import type { HighlighterCore } from 'shiki/core';
import { getDefaultTheme } from './utils.ts';

export interface CodeBlockContextValue {
  /** Highlighter instance or null. */
  highlighter: null | HighlighterCore;

  /** Theme. Object will be interpreted as "dual theme". */
  theme:
    | string
    | Record<string, string>
    | ((context: { colorScheme: string | undefined }) => string | Record<string, string>);
}

export const defaultCodeBlockContextValue: CodeBlockContextValue = {
  highlighter: null,
  theme: getDefaultTheme,
};

export const CodeBlockContext = createContext<CodeBlockContextValue>(defaultCodeBlockContextValue);
