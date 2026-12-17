import fs from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { $ } from './utils.ts';

const args = parseArgs({
  options: {
    // suitable to copy dist files to node_modules of docs/examples
    copy: { type: 'string', multiple: true },
  },
});

// clean
await fs.rm('dist', { recursive: true, force: true });
await fs.rm('css', { recursive: true, force: true });

// compile ts
await $('tsc -p tsconfig.build.json');

// add import extensions
await $('tsc-alias -p tsconfig.build.json');

// fix css imports
await $('npx babel dist --out-dir dist');

// build css
await $('rspack build');

// format (for reduce package size by replacing indent from 4 to 2)
await $('npx prettier "dist/**/*.js" -w --log-level=error --ignore-path=./.nonexistent');

if (args.values.copy) {
  for (const item of args.values.copy) {
    const copyTo = path.resolve(item);

    await fs.mkdir(copyTo, { recursive: true });
    await fs.cp('dist', path.join(copyTo, 'dist'), { recursive: true, force: true });
    await fs.cp('css', path.join(copyTo, 'css'), { recursive: true, force: true });
  }
}
