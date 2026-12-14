import { type ReactNode } from 'react';
import { useMatchMedia } from '@krutoo/utils/react';
import { useMainMenu } from '../../context/showcase';
import { MenuModal } from '../menu-modal';

export function AppModals(): ReactNode {
  const [open, setOpen] = useMainMenu();
  const mobile = useMatchMedia('(max-width: 960px)');

  if (!mobile) {
    return null;
  }

  return <MenuModal open={open} onClose={() => setOpen(false)} />;
}
