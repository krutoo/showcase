import { type FC } from 'react';
import { useMatchMedia } from '@krutoo/utils/react';
import { MenuModal } from '#showcase/components/menu-modal';
import { useMainMenu } from '#showcase/menu';

export const AppModals: FC = () => {
  const [open, setOpen] = useMainMenu();
  const mobile = useMatchMedia('(max-width: 960px)');

  if (!mobile) {
    return null;
  }

  return <MenuModal open={open} onClose={() => setOpen(false)} />;
};
