import { run } from 'node:test';
import { spec } from 'node:test/reporters';
import { parseArgs } from 'node:util';

const args = parseArgs({
  allowPositionals: true,
});

const testGlobs = args.positionals.length ? args.positionals : ['src/**/*.test.{js,jsx,ts,tsx}'];

run({ globPatterns: testGlobs })
  .on('test:fail', () => void (process.exitCode = 1))
  .compose(spec)
  .pipe(process.stdout);
