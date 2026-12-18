import type { FC, HTMLAttributes } from 'react';
import classNames from 'classnames';
import styles from './plate.m.css';

export type PlateProps = HTMLAttributes<HTMLDivElement>;

export type PlateBodyProps = HTMLAttributes<HTMLDivElement> & {
  padding?: 'unset';
};

export type PlateHeaderProps = HTMLAttributes<HTMLDivElement>;

export const Plate: FC<PlateProps> = ({ children, className, ...restProps }) => {
  return (
    <div data-kind='Plate' {...restProps} className={classNames(styles.plate, className)}>
      {children}
    </div>
  );
};

export const PlateBody: FC<PlateBodyProps> = ({ children, className, padding, ...restProps }) => {
  return (
    <div
      {...restProps}
      className={classNames(styles.body, padding !== 'unset' && styles.bodyPadding, className)}
    >
      {children}
    </div>
  );
};

export const PlateHeader: FC<PlateHeaderProps> = ({ children, className, ...restProps }) => {
  return (
    <div {...restProps} className={classNames(styles.header, className)}>
      {children}
    </div>
  );
};
