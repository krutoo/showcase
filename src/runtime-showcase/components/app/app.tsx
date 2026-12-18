import { type FC, useContext, useMemo } from 'react';
import classNames from 'classnames';
import { ColorSchemesContext } from '#showcase/color-scheme';
import { ComponentRegistryContext } from '#showcase/component-registry';
import { Layout } from '#showcase/components/layout';
import { useColorSchemeRoot } from './hooks.ts';
import styles from './app.m.css';

export const App: FC = () => {
  const { Header, Aside, Main, Modals } = useContext(ComponentRegistryContext);

  const { colorScheme, toggleColorScheme, props } = useColorSchemeRoot({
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
};
