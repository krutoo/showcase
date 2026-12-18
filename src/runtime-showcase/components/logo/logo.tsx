import { type FC, useContext } from 'react';
import { ColorSchemesContext } from '../../context/color-schemes';
import { RoutingContext } from '../../context/routing';
import { ShowcaseContext } from '../../context/showcase';
import { Link } from '../link';
import styles from './logo.m.css';

export const Logo: FC = () => {
  const { pathnameToUrl } = useContext(RoutingContext);
  const { colorScheme } = useContext(ColorSchemesContext);
  const { config } = useContext(ShowcaseContext);
  const { logoSrc, title, defaultStory } = config;
  const src = colorScheme === 'dark' ? (logoSrc?.dark ?? logoSrc?.light) : logoSrc?.light;

  return (
    <Link variant='subtle' className={styles.root} href={pathnameToUrl(defaultStory.pathname)}>
      {src && <img className={styles.logo} alt='logo' src={src} />}
      {title}
    </Link>
  );
};
