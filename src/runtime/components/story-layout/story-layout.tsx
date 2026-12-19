import type { CSSProperties, FC, HTMLAttributes } from 'react';
import { useMatchMedia } from '@krutoo/utils/react';

export interface StoryLayoutProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'fullscreen' | 'padded' | 'reading';
}

// IMPORTANT: inline styles because also used in SandboxApp
const styles = {
  fullscreen: {
    margin: 0,
    padding: 0,
  } satisfies CSSProperties,

  padded: {
    margin: 0,
    padding: '2rem',
  } satisfies CSSProperties,

  reading: {
    width: 'var(--showcase-ui-layout-reading-width, 1024px)',
    maxWidth: '100%',
    marginLeft: 'auto',
    marginRight: 'auto',
    padding: '2rem',
  } satisfies CSSProperties,

  readingMobile: {
    width: 'var(--showcase-ui-layout-reading-width, 1024px)',
    maxWidth: '100%',
    marginLeft: 'auto',
    marginRight: 'auto',
    padding: '1rem',
  } satisfies CSSProperties,
} as const;

/**
 * Layout for story content. Implements `meta.parameters.layout`.
 * @param props Props.
 * @returns `ReactNode`.
 * @internal
 */
export const StoryLayout: FC<StoryLayoutProps> = ({ variant, style, children, ...restProps }) => {
  const mobile = useMatchMedia('(max-width: 600px)');

  let variantStyle = variant && styles[variant];

  if (variant === 'reading' && mobile) {
    variantStyle = styles.readingMobile;
  }

  const rootStyle = {
    ...variantStyle,
    ...style,
  };

  return (
    <div style={rootStyle} {...restProps}>
      {children}
    </div>
  );
};
