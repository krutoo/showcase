import { type ReactNode, useContext } from 'react';
import { useMatchMedia } from '@krutoo/utils/react';
import { ShowcaseContext } from '../../context/showcase';
import { BurgerMenuSVG } from '../../icons';
import { ColorSchemeToggle } from '../color-scheme-toggle';
import { Link } from '../link';
import styles from './header-links.m.css';

export function HeaderButtons(): ReactNode {
  const { config, menu } = useContext(ShowcaseContext);
  const { headerLinks, colorSchemes } = config;
  const mobile = useMatchMedia('(max-width: 960px)');

  return (
    <div className={styles.root}>
      {colorSchemes.enabled && <ColorSchemeToggle />}

      {!mobile && (
        <>
          {headerLinks?.map((item, index) => (
            <Link key={index} variant='subtle' href={item.href} target='_blank'>
              {item.name}
            </Link>
          ))}
        </>
      )}

      {mobile && (
        <BurgerMenuSVG
          role='button'
          className={styles.menuIcon}
          onClick={() => menu.toggle(true)}
        />
      )}
    </div>
  );
}
