import path from 'node:path';
import { emitStoriesEntrypoint } from '@krutoo/showcase/build';
import rspack, { type Configuration } from '@rspack/core';
import remarkGfm from 'remark-gfm';

const storiesEntrypoint = './.generated/found-stories.js';

await emitStoriesEntrypoint({
  filename: storiesEntrypoint,
  rawImport: mod => ({ importPath: `!${mod.importPath}?raw` }),
});

export default {
  entry: {
    showcase: './src/showcase.tsx',
    sandbox: './src/sandbox.tsx',
  },
  output: {
    path: path.resolve(import.meta.dirname, 'dist'),
    module: true,
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx'],
    alias: {
      '#found-stories': path.resolve(import.meta.dirname, storiesEntrypoint),
    },
  },
  module: {
    rules: [
      // modern JS & TS
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        loader: 'builtin:swc-loader',
        options: {
          jsc: {
            parser: {
              syntax: 'typescript',
              jsx: true,
            },
            transform: {
              react: {
                runtime: 'automatic',
              },
            },
          },
        },
      },

      // CSS & CSS-modules
      {
        test: /\.css$/i,
        use: [
          rspack.CssExtractRspackPlugin.loader,
          {
            loader: 'css-loader',
            options: {
              modules: {
                auto: /\.(module|m)\.css$/i,
                localIdentName: '[name]__[local]--[hash:3]',
                exportLocalsConvention: 'as-is',
                namedExport: false,
              },
            },
          },
        ],
      },

      // MDX support
      {
        test: /\.mdx?$/,
        loader: '@mdx-js/loader',
        options: {
          remarkPlugins: [remarkGfm],
        },
      },

      // Raw import support
      {
        resourceQuery: /raw/,
        type: 'asset/source',
      },
    ],
  },
  plugins: [
    // emit css bundle
    new rspack.CssExtractRspackPlugin({
      filename: '[name].css',
    }),

    // create html file for showcase
    new rspack.HtmlRspackPlugin({
      template: './src/index.html',
      filename: 'index.html',
      scriptLoading: 'module',
      chunks: ['showcase'],
    }),

    // create html file for sandbox
    new rspack.HtmlRspackPlugin({
      template: './src/index.html',
      filename: 'sandbox.html',
      scriptLoading: 'module',
      chunks: ['sandbox'],
    }),

    // copy public folder
    new rspack.CopyRspackPlugin({
      patterns: [{ from: 'public', to: 'public' }],
    }),
  ],
  experiments: {
    css: false,
  },
  devServer: {
    hot: false,
    liveReload: true,
  },
  watchOptions: {
    ignored: entry => {
      if (entry.includes('.git')) {
        return true;
      }

      if (entry.includes('node_modules')) {
        return !entry.includes('@krutoo/showcase');
      }

      return false;
    },
  },
} satisfies Configuration;
