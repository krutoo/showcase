import { type ReactNode, useContext, useMemo } from 'react';
import classNames from 'classnames';
import { ColorSchemesContext } from '../../context/color-schemes';
import { ComponentRegistryContext } from '../../context/component-registry';
import { Layout } from '../layout';
import { useColorSchemeState } from './use-color-scheme-state';
import styles from './app.m.css';

export function App(): ReactNode {
  const { Header, Aside, Main, Modals } = useContext(ComponentRegistryContext);

  const { colorScheme, toggleColorScheme, props } = useColorSchemeState({
    classes: {
      dark: styles[`default-color-scheme-dark`],
      light: styles[`default-color-scheme-light`],
    },
  });

  const colorSchemeContext = useMemo(
    () => ({
      colorScheme,
      onColorSchemeToggle: toggleColorScheme,
    }),
    [colorScheme, toggleColorScheme],
  );

  const rootClassName = classNames(styles.root, props?.className);

  return (
    <ColorSchemesContext.Provider value={colorSchemeContext}>
      <Layout.Root className={rootClassName} data-color-scheme={props?.dataAttr}>
        <Header />
        <Aside />
        <Main />
      </Layout.Root>
      <Modals />
    </ColorSchemesContext.Provider>
  );
}
