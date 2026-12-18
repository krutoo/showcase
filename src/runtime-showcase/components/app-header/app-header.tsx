import { type FC, useContext } from 'react';
import { ComponentRegistryContext } from '#showcase/component-registry';
import { Header } from '#showcase/components/layout';

export const AppHeader: FC = () => {
  const { HeaderLogo, HeaderLinks } = useContext(ComponentRegistryContext);

  return (
    <Header>
      <HeaderLogo />
      <HeaderLinks />
    </Header>
  );
};
