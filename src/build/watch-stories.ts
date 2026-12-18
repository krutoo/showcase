import { debounce } from '@krutoo/utils';
import chokidar from 'chokidar';
import { emitStoriesEntrypoint } from './emit-stories-entrypoint.ts';
import type { EmitStoriesEntrypointConfig } from './types.ts';
import { validateConfig } from './utils.ts';

/**
 * Enables watching story modules and updates entrypoint on change.
 * @param config Config.
 */
export function watchStories(config: EmitStoriesEntrypointConfig): void {
  const validConfig = validateConfig(config);

  const emitEntrypoint = async () => {
    await emitStoriesEntrypoint(config);
  };

  const onWatcherEvent = debounce(emitEntrypoint, 1000);

  const watcher = chokidar.watch(validConfig.storiesRootDir, {
    persistent: true,
  });

  watcher.on('add', onWatcherEvent);
  watcher.on('unlink', onWatcherEvent);
}
