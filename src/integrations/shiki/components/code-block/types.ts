import type { HTMLAttributes, ReactNode, Ref } from 'react';

export interface CodeBlockProps extends HTMLAttributes<HTMLDivElement> {
  rootRef?: Ref<HTMLDivElement>;
  lang?: string;
  background?: 'unset';
}

/** @internal */
export interface CodeProps {
  children?: ReactNode;
  className?: string;
}
