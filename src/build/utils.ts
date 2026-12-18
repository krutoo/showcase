import type { EmitStoriesEntrypointConfig } from './types.ts';

/**
 * From given config returns config with all options set.
 * @param config Optional config.
 * @returns Config with all fields.
 * @internal
 */
export function validateConfig(
  config: EmitStoriesEntrypointConfig,
): Required<EmitStoriesEntrypointConfig> {
  const {
    filename = './.generated/found-stories.js',
    storiesGlob = './**/*.story.{ts,tsx,md,mdx}',
    storiesRootDir = './stories/',
    rawImport = defaultRawImport,
  } = config;

  return {
    filename,
    storiesGlob,
    storiesRootDir,
    rawImport,
  };
}

/**
 * Default value for `rawImport` option.
 * @param moduleData Module.
 * @returns Raw import data.
 * @internal
 */
export function defaultRawImport(moduleData: { importPath: string }): { importPath: string } {
  return {
    // по умолчанию такой потому что такой поддерживается в Vite, Webpack, Rspack
    // но в Webpack/Rspack почему-то не работает без начального "!"
    // поэтому даем возможность переопределить
    importPath: `${moduleData.importPath}?raw`,
  };
}

/**
 * Normalizes pathname.
 * @param pathname Pathname.
 * @returns Normalized pathname.
 * @internal
 */
export function normalizePathname(pathname: string): string {
  if (pathname === '.' || pathname.startsWith('./') || pathname.startsWith('/')) {
    return pathname;
  }

  return `./${pathname}`;
}
