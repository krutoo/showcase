import { type FC, useContext } from 'react';
import { useMatchMedia } from '@krutoo/utils/react';
import { ColorSchemeToggle } from '#showcase/components/color-scheme-toggle';
import { Link } from '#showcase/components/link';
import { BurgerMenuSVG } from '#showcase/icons';
import { ShowcaseContext } from '#showcase/stories';
import styles from './header-links.m.css';

export const HeaderButtons: FC = () => {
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
};
