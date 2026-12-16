import {
  type HTMLAttributes,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { ColorSchemesContext } from '../../../../runtime-showcase';
import { useHighlighter } from './hooks';
import type { CodeBlockProps } from './types';
import { defineSource } from './utils';

export function CodeBlock({
  rootRef,
  lang,
  children,
  background,
  style,
  ...restProps
}: CodeBlockProps): ReactNode {
  const { colorScheme } = useContext(ColorSchemesContext);
  const { highlighter, getTheme } = useHighlighter();
  const [parsed, setParsed] = useState<string | null>(null);

  const source = useMemo(() => {
    return defineSource({ children, lang });
  }, [children, lang]);

  useEffect(() => {
    if (!source) {
      setParsed(null);
      return;
    }

    if (!highlighter) {
      return;
    }

    try {
      const html = highlighter.codeToHtml(source.code, {
        lang: source.lang ?? 'plaintext',
        theme: getTheme({ colorScheme }),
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

      setParsed(html);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error);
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
}
