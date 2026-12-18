import { type FC, useContext } from 'react';
import { ColorSchemesContext } from '#showcase/color-scheme';
import { Link } from '#showcase/components/link';
import { RoutingContext } from '#showcase/routing';
import { ShowcaseContext } from '#showcase/stories';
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
