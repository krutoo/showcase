import { type SpawnOptions, spawn } from 'node:child_process';

export type RunOptions = Omit<SpawnOptions, 'stdio' | 'shell'>;

/**
 * Runs given shell command and resolves when it exits with code 0.
 * @param command Command line.
 * @param options Spawn options (`cwd`, `env`, `timeout`, `signal`).
 */
export function $(command: string, options?: RunOptions): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(command, { ...options, stdio: 'inherit', shell: true });

    child.once('error', reject);
    child.once('close', (code, signal) => {
      if (code === 0) {
        return resolve();
      }

      const message = signal
        ? `"${command}" killed by ${signal}`
        : `"${command}" exited with code ${code}`;

      reject(Error(message));
    });
  });
}
