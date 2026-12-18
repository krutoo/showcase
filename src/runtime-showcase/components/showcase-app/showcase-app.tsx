import type { FC } from 'react';
import { App } from '#showcase/components/app';
import { StandaloneProvider } from '#showcase/components/standalone-provider';
import type { StandaloneAppConfig } from '#showcase/types';

export const ShowcaseApp: FC<StandaloneAppConfig> = props => {
  return (
    <StandaloneProvider {...props}>
      <App />
    </StandaloneProvider>
  );
};
