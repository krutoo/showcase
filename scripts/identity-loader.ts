import { registerHooks } from 'node:module';

const EXTENSIONS = /\.css$/;

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (EXTENSIONS.test(specifier)) {
      return {
        url: `identity-proxy:${specifier}`,
        shortCircuit: true,
      };
    }

    return nextResolve(specifier, context);
  },

  load(url, context, nextLoad) {
    if (url.startsWith('identity-proxy:')) {
      const source = `
        export default new Proxy(
          {},
          {
            get (target, key) {
              if (key === '__esModule') {
                return false;
              }
              return key;
            },
          }
        );
      `;

      return {
        format: 'module',
        source,
        shortCircuit: true,
      };
    }

    return nextLoad(url, context);
  },
});
