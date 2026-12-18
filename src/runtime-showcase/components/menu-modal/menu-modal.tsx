import { type FC, useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from '@krutoo/utils/react';
import { Input } from '#showcase/components/input';
import { Menu, MenuItem, MenuItemTitle } from '#showcase/components/menu';
import { CrossSVG } from '#showcase/icons';
import { useMenuItems } from '#showcase/menu';
import { ShowcaseContext, useStorySearchResult } from '#showcase/stories';
import styles from './menu-modal.m.css';

export interface MenuModalProps {
  open?: boolean;
  onClose?: VoidFunction;
}

export const MenuModal: FC<MenuModalProps> = ({ open, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const { config } = useContext(ShowcaseContext);
  const { headerLinks, routing } = config;
  const [search, setSearch] = useState('');
  const searchResult = useStorySearchResult(search);
  const menuItems = useMenuItems();

  useEffect(() => {
    if (!open) {
      setSearch('');
    }
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <CrossSVG className={styles.close} onClick={() => onClose?.()} />
      </div>
      <div className={styles.body}>
        {headerLinks?.map((item, index) => (
          <MenuItem key={index}>
            <MenuItemTitle href={item.href} target='_blank'>
              {item.name}
            </MenuItemTitle>
          </MenuItem>
        ))}

        {config.search && (
          <div className={styles.search}>
            <Input
              className={styles.searchField}
              type='search'
              placeholder='Search...'
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </div>
        )}

        {!config.search && <hr className={styles.hr} />}

        {search.length === 0 && (
          <Menu
            items={menuItems}
            getTitle={data => data.title}
            getChildItems={data => (data.type === 'group' ? data.items : [])}
            getHref={data => {
              if (data.type !== 'story') {
                return undefined;
              }

              return routing.getStoryShowcaseUrl(data.story);
            }}
            isActive={data => {
              return !!data.story && data.story.pathname === routing.getStoryPathname(location);
            }}
            isInteractive={data => {
              return !!data.story && !data.story.meta?.menuHidden;
            }}
            onItemClick={(event, data) => {
              if (data.type === 'story' && !data.menuHidden) {
                event.preventDefault();
                navigate(routing.getStoryShowcaseUrl(data.story));
                onClose?.();
                return;
              }

              if (data.type === 'group' && data.story && !data.story.meta?.menuHidden) {
                event.preventDefault();
                navigate(routing.getStoryShowcaseUrl(data.story));
                onClose?.();
                return;
              }

              if (data.type === 'story') {
                event.preventDefault();
                return;
              }
            }}
          />
        )}

        {search.length > 0 && (
          <div className={styles.menu}>
            <Menu
              items={searchResult}
              getTitle={data => {
                return data.meta?.title || data.meta?.category;
              }}
              getHref={data => {
                return routing.getStoryShowcaseUrl(data);
              }}
              isActive={data => {
                return data.pathname === routing.getStoryPathname(location);
              }}
              onItemClick={(event, data) => {
                event.preventDefault();
                navigate(routing.getStoryShowcaseUrl(data));
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
