// Main component to render app
export { ShowcaseApp } from './components/showcase-app';

// Basic types
export { type ShowcaseRouting, type StandaloneAppConfig as ShowcaseAppConfig } from './types';

// Color schemes
export { type ColorSchemesContextValue, ColorSchemesContext } from './context/color-schemes';
export { initColorScheme } from './utils/init-color-scheme';

// page layout
export { Layout } from './components/layout';

// Navigation (through router)
export { type LinkProps, Link } from './components/link';

// Routing (story to url, url to story, etc)
export { RoutingContext } from './context/routing';
export {
  type PathnameRoutingOptions,
  type QueryRoutingOptions,
  PathnameRouting,
  QueryRouting,
} from './utils/routing';

// Component registry
export {
  ComponentsProvider,
  useComponents,
  DefaultComponents,
  ComponentRegistryContext,
} from './context/component-registry';

// Menu
export { getMenuItems } from './utils/menu';
export { useMenuItems } from './context/showcase';
