import { type FC } from 'react';
import { useMatchMedia } from '@krutoo/utils/react';
import { useMainMenu } from '../../context/showcase';
import { MenuModal } from '../menu-modal';

export const AppModals: FC = () => {
  const [open, setOpen] = useMainMenu();
  const mobile = useMatchMedia('(max-width: 960px)');

  if (!mobile) {
    return null;
  }

  return <MenuModal open={open} onClose={() => setOpen(false)} />;
};
