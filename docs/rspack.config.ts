import fs from 'node:fs/promises';
import path from 'node:path';
import {
  type EmitStoriesEntrypointConfig,
  defineStories,
  emitStoriesEntrypoint,
} from '@krutoo/showcase/build';
import * as utils from '@krutoo/utils/rspack';
import { type Configuration } from '@rspack/core';
import dotenv from 'dotenv';

if (process.env.NODE_ENV) {
  dotenv.config({ path: `./.env.${process.env.NODE_ENV}`, quiet: true });
}

await fs.rm('./dist', { recursive: true, force: true });
await fs.rm('./temp', { recursive: true, force: true });

const isProd = process.env.NODE_ENV === 'production';

const storiesConfig: EmitStoriesEntrypointConfig = {
  filename: './.generated/found-stories.js',
  storiesGlob: './docs/**/*.story.{tsx,mdx}',
  storiesRootDir: './docs',
  rawImport: mod => ({ importPath: `!${mod.importPath}?raw` }),
};

await emitStoriesEntrypoint(storiesConfig);

const watchOptions = {
  ignored: (entry: string): boolean => {
    if (entry.includes('.git')) {
      return true;
    }

    if (entry.includes('node_modules')) {
      return !entry.includes('@krutoo/showcase');
    }

    return false;
  },
};

const config: Configuration[] = [
  {
    name: 'critical',
    target: 'web',
    mode: isProd ? 'production' : 'development',
    entry: {
      index: './src/critical.ts',
    },
    output: {
      path: path.resolve(import.meta.dirname, 'temp/critical'),
      filename: '[name].js',
      publicPath: process.env.PUBLIC_PATH ?? '/',
      module: true,
    },
    optimization: {
      minimize: true,
      splitChunks: false,
      runtimeChunk: false,
    },
    plugins: [
      //
      utils.pluginTypeScript(),
    ],
    devServer: false,
    watchOptions,
  },

  {
    name: 'server',
    target: 'node',
    dependencies: ['critical'],
    mode: isProd ? 'production' : 'development',
    entry: {
      index: './src/server.tsx',
    },
    output: {
      path: path.resolve(import.meta.dirname, 'temp/server'),
      filename: '[name].js',
      publicPath: process.env.PUBLIC_PATH ?? '/',
      module: true,
    },
    devtool: isProd ? false : undefined,
    externals: utils.nodeExternals({
      importType: 'module',
      allow: [/css-loader/, /\.css$/],
    }),
    externalsPresets: {
      node: true,
    },
    resolve: {
      alias: {
        '#found-stories$': path.resolve(import.meta.dirname, storiesConfig.filename),
      },
    },
    module: {
      rules: [
        {
          test: /\.mdx?$/,
          loader: '@mdx-js/loader',
          options: {
            providerImportSource: '@mdx-js/react',
          },
        },
      ],
    },
    plugins: [
      utils.pluginTypeScript(),
      utils.pluginCSS({ extract: false }),
      utils.pluginPublicFiles(),
      utils.pluginRawImport(),
      utils.pluginImportMetaEnv(['PUBLIC_PATH', 'TEMPLATES_DIR']),
      utils.pluginExec({ script: 'node temp/server/index.js' }),
    ],
    devServer: {
      static: false,
      hot: false,
      liveReload: true,
      historyApiFallback: true,
      devMiddleware: {
        writeToDisk: true,
      },
    },
    watchOptions,
  },

  {
    name: 'client',
    target: 'web',
    mode: isProd ? 'production' : 'development',
    dependencies: ['server'],
    entry: {
      showcase: './src/showcase.tsx',
      sandbox: './src/sandbox.tsx',
    },
    output: {
      filename: isProd ? '[name].[contenthash].js' : '[name].js',
      publicPath: process.env.PUBLIC_PATH ?? '/',
      module: true,
    },
    devtool: isProd ? false : undefined,
    resolve: {
      alias: {
        '#found-stories$': path.resolve(import.meta.dirname, storiesConfig.filename),
      },
    },
    module: {
      rules: [
        {
          test: /\.mdx?$/,
          loader: '@mdx-js/loader',
          options: {
            providerImportSource: '@mdx-js/react',
          },
        },
      ],
    },
    plugins: [
      utils.pluginTypeScript(),
      utils.pluginCSS(),
      utils.pluginPublicFiles(),
      utils.pluginRawImport(),
      utils.pluginImportMetaEnv(['PUBLIC_PATH', 'TEMPLATES_DIR']),
      utils.pluginHTML({
        template: path.join(process.env.TEMPLATES_DIR!, '_default.html'),
        filename: 'sandbox.html',
        chunks: ['sandbox'],
      }),
      utils.pluginHTML({
        template: path.join(process.env.TEMPLATES_DIR!, '_default.html'),
        filename: 'index.html',
        chunks: ['showcase'],
      }),
      ...(await defineStories(storiesConfig)).map(story =>
        utils.pluginHTML({
          template: path.join(process.env.TEMPLATES_DIR!, `.${story.storyPathname}.html`),
          filename: `.${story.storyPathname}/index.html`,
          chunks: ['showcase'],
        }),
      ),
    ],
    watchOptions,
  },
];

export default config;
