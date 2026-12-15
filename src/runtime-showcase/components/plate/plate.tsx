import type { HTMLAttributes, ReactNode } from 'react';
import classNames from 'classnames';
import styles from './plate.m.css';

export type PlateProps = HTMLAttributes<HTMLDivElement>;

export function Plate({ children, className, ...restProps }: PlateProps): ReactNode {
  return (
    <div data-kind='Plate' {...restProps} className={classNames(styles.plate, className)}>
      {children}
    </div>
  );
}

export type PlateBodyProps = HTMLAttributes<HTMLDivElement> & {
  padding?: 'unset';
};

export function PlateBody({
  children,
  className,
  padding,
  ...restProps
}: PlateBodyProps): ReactNode {
  return (
    <div
      {...restProps}
      className={classNames(styles.body, padding !== 'unset' && styles.bodyPadding, className)}
    >
      {children}
    </div>
  );
}

export type PlateHeaderProps = HTMLAttributes<HTMLDivElement>;

export function PlateHeader({ children, className, ...restProps }: PlateHeaderProps): ReactNode {
  return (
    <div {...restProps} className={classNames(styles.header, className)}>
      {children}
    </div>
  );
}
