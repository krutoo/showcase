/**
 * This is Link component module.
 * This is public component. So it should work as regular `a` but with next features:
 * - use default styles from css-variables
 * - routing by router from context if applicable.
 */
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { useNavigate } from '@krutoo/utils/react';
import classNames from 'classnames';
import styles from './link.m.css';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'subtle';
}

export function Link({
  children,
  href,
  target,
  className,
  onClick,

  // IMPORTANT: unset by default to easy use as regular link (for example in MDXProvider)
  variant,

  ...restProps
}: LinkProps): ReactNode {
  const navigate = useNavigate();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (event.defaultPrevented) {
      return;
    }

    if (!href) {
      return;
    }

    if (target) {
      return;
    }

    event.preventDefault();
    navigate(href);
  };

  const rootClassName = classNames(
    //
    variant === 'subtle' && styles.subtle,
    className,
  );

  return (
    <a href={href} target={target} className={rootClassName} onClick={handleClick} {...restProps}>
      {children}
    </a>
  );
}
