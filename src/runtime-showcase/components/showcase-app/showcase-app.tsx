import type { FC } from 'react';
import type { StandaloneAppConfig } from '../../types';
import { App } from '../app';
import { StandaloneProvider } from '../standalone-provider';

export const ShowcaseApp: FC<StandaloneAppConfig> = props => {
  return (
    <StandaloneProvider {...props}>
      <App />
    </StandaloneProvider>
  );
};
