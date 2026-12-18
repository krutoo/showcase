import { type FC, useContext } from 'react';
import { ComponentRegistryContext } from '../../context/component-registry';
import { Header } from '../layout';

export const AppHeader: FC = () => {
  const { HeaderLogo, HeaderLinks } = useContext(ComponentRegistryContext);

  return (
    <Header>
      <HeaderLogo />
      <HeaderLinks />
    </Header>
  );
};
