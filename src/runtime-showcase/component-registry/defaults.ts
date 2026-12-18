import { AppAside } from '#showcase/components/app-aside';
import { AppHeader } from '#showcase/components/app-header';
import { AppMain } from '#showcase/components/app-main';
import { AppModals } from '#showcase/components/app-modals';
import { CodeBlock } from '#showcase/components/code-block';
import { HeaderLinks } from '#showcase/components/header-links';
import { Logo } from '#showcase/components/logo';
import type { ShowcaseComponentMap } from './types.ts';

export const DefaultComponents: ShowcaseComponentMap = {
  Aside: AppAside,
  Header: AppHeader,
  HeaderLinks,
  HeaderLogo: Logo,
  Main: AppMain,
  Modals: AppModals,
  CodeBlock,
};
