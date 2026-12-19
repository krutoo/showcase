import { type FC, useContext, useMemo } from 'react';
import classNames from 'classnames';
import { ColorSchemesContext } from '#showcase/color-scheme';
import { useColorSchemeRoot } from '#showcase/color-scheme';
import { ComponentRegistryContext } from '#showcase/component-registry';
import { Layout } from '#showcase/components/layout';
import styles from './app.m.css';

export const App: FC = () => {
  const { Header, Aside, Main, Modals } = useContext(ComponentRegistryContext);
  const { colorScheme, toggleColorScheme, props } = useColorSchemeRoot();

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
      <Layout.Root {...props} className={rootClassName}>
        <Header />
        <Aside />
        <Main />
      </Layout.Root>
      <Modals />
    </ColorSchemesContext.Provider>
  );
};
