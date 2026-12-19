import fs from 'node:fs/promises';
import path from 'node:path';
import * as utils from '@krutoo/utils/rspack';
import { type Configuration } from '@rspack/core';
import * as cssLoader from 'css-loader';
import packageJson from './package.json' with { type: 'json' };

async function emitCssModuleExports(data: {
  exports: Array<{ name: string; value: string }>;
  resourcePath: string;
}) {
  const targetFilename = path.join('dist', path.relative('./src', `${data.resourcePath}.js`));

  await fs.mkdir(path.dirname(targetFilename), { recursive: true });

  const content = JSON.stringify(
    Object.fromEntries(data.exports.map(item => [item.name, item.value])),
    null,
    2,
  );

  await fs.writeFile(targetFilename, `export default ${content};`);
}

const config: Configuration = {
  entry: {
    showcase: './src/runtime-showcase/mod.ts',
    'integrations-shiki': './src/integrations/shiki/mod.ts',
  },
  output: {
    path: path.resolve(import.meta.dirname, 'temp'),
    filename: '[name].js',
    clean: true,
    module: true,
  },
  mode: 'development',
  devtool: false,
  externals: Object.fromEntries(
    Object.entries(packageJson.dependencies).map(([key]) => [key, key]),
  ),
  plugins: [
    utils.pluginTypeScript(),
    utils.pluginCSS({
      extract: {
        filename: '../css/[name].css',
      },
      cssModules: {
        auto: /\.(module|m)\.css$/i,
        localIdentName: 'showcase__[name]__[local]--[hash:4]',
        getLocalIdent: (
          context: object,
          localIdentName: string,
          localName: string,
          options: object,
        ) => {
          const ident = cssLoader.defaultGetLocalIdent(context, localIdentName, localName, options);

          return ident.replace(/\.(m|module)__/, '__').replace('[local]', localName);
        },
        exportLocalsConvention: 'as-is',
        namedExport: false,
        getJSON: emitCssModuleExports,
      },
    }),
  ],
  experiments: {
    css: false,
  },
};

export default config;
