import type { FC, HTMLAttributes } from 'react';
import classNames from 'classnames';
import styles from './layout.m.css';

export interface LayoutProps extends HTMLAttributes<HTMLDivElement> {}

export interface HeaderProps extends HTMLAttributes<HTMLElement> {}

export interface AsideProps extends HTMLAttributes<HTMLElement> {}

export interface MainProps extends HTMLAttributes<HTMLElement> {}

export const Root: FC<LayoutProps> = ({ className, children, ...restProps }) => {
  // currently preset "fixed nav" is always enabled
  // @todo ability to disable preset "fixed nav"
  const rootClassName = classNames(styles.root, styles.presetFixedNav, className);

  return (
    <div data-kind='PageLayout' className={rootClassName} {...restProps}>
      {children}
    </div>
  );
};

export const Header: FC<HeaderProps> = ({ className, children, ...restProps }) => {
  const rootClassName = classNames(styles.header, className);

  return (
    <header data-kind='PageHeader' className={rootClassName} {...restProps}>
      {children}
    </header>
  );
};

export const Aside: FC<HeaderProps> = ({ className, children, ...restProps }) => {
  const rootClassName = classNames(styles.aside, className);

  return (
    <aside data-kind='PageAside' className={rootClassName} {...restProps}>
      {children}
    </aside>
  );
};

export const Main: FC<MainProps> = ({ className, children, ...restProps }) => {
  const rootClassName = classNames(styles.main, className);

  return (
    <main data-kind='PageMain' className={rootClassName} {...restProps}>
      {children}
    </main>
  );
};

/** Set of UI components to define page layout. */
export const Layout = {
  Root,
  Header,
  Main,
  Aside,
};
