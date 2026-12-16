import { type HTMLAttributes, type ReactNode } from 'react';

export interface CodeBlockProps extends HTMLAttributes<HTMLDivElement> {
  lang?: string;
}

export function CodeBlock({ lang, style, children, ...restProps }: CodeBlockProps): ReactNode {
  return (
    <div style={{ display: 'contents', ...style }} data-lang={lang} {...restProps}>
      <pre>{children}</pre>
    </div>
  );
}
