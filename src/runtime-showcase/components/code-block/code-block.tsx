import { type FC, type HTMLAttributes } from 'react';

export interface CodeBlockProps extends HTMLAttributes<HTMLDivElement> {
  lang?: string;
}

export const CodeBlock: FC<CodeBlockProps> = ({ lang, style, children, ...restProps }) => {
  return (
    <div style={{ display: 'contents', ...style }} data-lang={lang} {...restProps}>
      <pre>{children}</pre>
    </div>
  );
};
