import { setColorScheme } from './set-color-scheme';
import styles from '../components/app/app.m.css';

export interface ColorSchemeInitOptions {
  /** Same as `title` in `ShowcaseApp`. */
  title: string;

  /** Same as `colorSchemes.defaults` in `ShowcaseApp`. */
  defaults: boolean;
}

/**
 * Initializes color scheme by setting attributes on `document.documentElement`.
 * Need to prevent color scheme flashes before JS initialized.
 *
 * Must be placed to inline script inside document `head` section.
 * Use this function only if you set attributeTarget to 'documentElement' in ShowcaseApp.
 * @param options Options.
 */
export function initColorScheme(options: ColorSchemeInitOptions): void {
  const { title, defaults } = options;

  const preferredDark = matchMedia('(prefers-color-scheme: dark)').matches ?? false;
  const defaultScheme = preferredDark ? 'dark' : 'light';
  const storageKey = `${title ?? 'showcase'}:color-scheme`;
  const savedScheme = localStorage.getItem(storageKey) ?? undefined;
  const className = defaults
    ? styles[`default-color-scheme-${savedScheme ?? defaultScheme}`]
    : undefined;

  setColorScheme(document.documentElement, savedScheme, className);
}
