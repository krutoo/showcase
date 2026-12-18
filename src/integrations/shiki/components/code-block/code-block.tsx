import { type FC, type HTMLAttributes, useContext, useMemo } from 'react';
import { ColorSchemesContext } from '../../../../runtime-showcase';
import { useHighlighter } from './hooks';
import type { CodeBlockProps } from './types';
import { defineSource } from './utils';

/**
 * Shiki-based code block with syntax highlighting.
 * @param props Props.
 * @returns `ReactNode`.
 */
export const CodeBlock: FC<CodeBlockProps> = ({
  rootRef,
  lang,
  children,
  background,
  style,
  ...restProps
}) => {
  const { colorScheme } = useContext(ColorSchemesContext);
  const { highlighter, getTheme } = useHighlighter();

  const source = useMemo(() => {
    return defineSource({ children, lang });
  }, [children, lang]);

  const parsed = useMemo<string | null>(() => {
    if (!source || !highlighter) {
      return null;
    }

    try {
      const theme = getTheme({ colorScheme });

      const html = highlighter.codeToHtml(source.code, {
        lang: source.lang ?? 'plaintext',
        ...(typeof theme === 'string' ? { theme } : { themes: theme, defaultColor: false }),
        transformers:
          background === 'unset'
            ? [
                {
                  pre(node) {
                    delete node.properties.style;
                  },
                },
              ]
            : undefined,
      });

      return html;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error);

      return null;
    }
  }, [highlighter, getTheme, colorScheme, source, background]);

  const props: HTMLAttributes<HTMLDivElement> = {
    ...restProps,
    style: {
      display: 'contents',
      ...style,
    },
  };

  if (parsed) {
    props.dangerouslySetInnerHTML = { __html: parsed };
  } else {
    props.children = <pre>{children}</pre>;
  }

  return <div ref={rootRef} {...props} />;
};
