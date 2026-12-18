import { useContext, useMemo, useSyncExternalStore } from 'react';
import { ShowcaseContext } from '#showcase/stories';

export function useMainMenu(): [boolean, (open: boolean) => void] {
  const { menu } = useContext(ShowcaseContext);
  const { store, toggle } = menu;
  const state = useSyncExternalStore(store.subscribe, store.get, store.get);

  return useMemo(() => [state.open, toggle], [state.open, toggle]);
}
