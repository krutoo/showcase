import { defineConfig } from 'dpdm';

export default defineConfig({
  files: [
    //
    './src/core/mod.ts',
    './src/build/mod.ts',
    './src/runtime/mod.ts',
    './src/runtime-sandbox/mod.ts',
    './src/runtime-showcase/mod.ts',
    './src/runtime-integrations/mod.ts',
  ],
  exitCode: 'circular:1',
  transform: true,
  warning: false,
});
