import { createContext } from 'react';
import type { HighlighterCore } from 'shiki/core';
import { getDefaultTheme } from './utils';

export interface CodeBlockContextValue {
  highlighter: null | HighlighterCore;
  theme: string | ((context: { colorScheme: string | undefined }) => string);
}

export const defaultCodeBlockContextValue: CodeBlockContextValue = {
  highlighter: null,
  theme: getDefaultTheme,
};

export const CodeBlockContext = createContext<CodeBlockContextValue>(defaultCodeBlockContextValue);
