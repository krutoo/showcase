import {
  type AnchorHTMLAttributes,
  type FC,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
} from 'react';
import { useIsomorphicLayoutEffect } from '@krutoo/utils/react';
import { type Store, createStore } from '@krutoo/utils/store';
import classNames from 'classnames';
import { ChevronRightSVG } from '#showcase/icons';
import styles from './menu.m.css';

export interface MenuProps<T> {
  depth?: number;
  items: T[];
  getTitle?: (item: T) => ReactNode;
  getHref?: (item: T) => string | undefined;
  getChildItems?: (item: T) => T[];
  isActive?: (item: T) => boolean;
  isInteractive?: (item: T) => boolean;
  onItemClick?: (event: MouseEvent<HTMLElement>, data: T) => void;
}

export interface MenuItemProps extends HTMLAttributes<HTMLDivElement> {
  active?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
}

export interface MenuItemTitleProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  interactive?: boolean;
}

interface MenuItemContextValue {
  store: Store<{ open: boolean }>;
  controlled: boolean;
}

const MenuItemContext = createContext<MenuItemContextValue>({
  store: createStore<{ open: boolean }>({ open: true }),
  controlled: false,
});

MenuItemContext.displayName = 'MenuItemContext';

export function Menu<T>({
  depth = 0,
  items,
  getTitle,
  getHref,
  isActive,
  isInteractive,
  onItemClick,
  getChildItems,
}: MenuProps<T>): ReactNode {
  return (
    <>
      {items.map((item, index) => {
        const childItems = getChildItems?.(item) ?? [];
        const toplevel = depth === 0;

        return (
          <MenuItem
            key={index}
            open={toplevel ? true : undefined}
            defaultOpen={toplevel}
            active={isActive?.(item)}
          >
            <MenuItemTitle
              href={getHref?.(item)}
              interactive={isInteractive?.(item)}
              className={toplevel && childItems.length > 0 ? styles.bold : undefined}
              style={{
                paddingLeft: depth >= 2 ? `${1 + (depth - 1) * 1.25}rem` : `1rem`,
              }}
              onClick={event => {
                onItemClick?.(event, item);
              }}
            >
              {!toplevel && childItems.length > 0 && <ChevronRightSVG className={styles.icon} />}
              {(getTitle ?? String)(item)}
            </MenuItemTitle>

            {childItems.length > 0 && (
              <MenuItemBody>
                <Menu
                  depth={depth + 1}
                  items={childItems}
                  {...{
                    getTitle,
                    getHref,
                    isActive,
                    onItemClick,
                    getChildItems,
                  }}
                />
              </MenuItemBody>
            )}
          </MenuItem>
        );
      })}
    </>
  );
}

export const MenuItem: FC<MenuItemProps> = ({
  active = false,
  open: openProp,
  defaultOpen,
  children,
  className,
  ...restProps
}) => {
  const [store] = useState(() =>
    createStore<{ open: boolean }>({
      open: openProp ?? defaultOpen ?? true,
    }),
  );
  const state = useSyncExternalStore(store.subscribe, store.get, store.get);

  useIsomorphicLayoutEffect(() => {
    if (openProp !== undefined && openProp !== state.open) {
      store.set({ open: openProp });
    }
  }, [store, state.open, openProp]);

  const rootClassName = classNames(
    styles.menuitem,
    active && styles.active,
    state.open && styles.open,
    className,
  );

  return (
    <MenuItemContext.Provider value={{ store, controlled: openProp !== undefined }}>
      <div data-kind='MenuItem' className={rootClassName} {...restProps}>
        {children}
      </div>
    </MenuItemContext.Provider>
  );
};

export const MenuItemTitle: FC<MenuItemTitleProps> = ({
  interactive = true,
  children,
  className,
  onClick,
  ...restProps
}) => {
  const { store, controlled } = useContext(MenuItemContext);

  return (
    <a
      className={classNames(styles.menuitemTitle, interactive && styles.interactive, className)}
      onClick={event => {
        onClick?.(event);

        if (event.defaultPrevented) {
          return;
        }

        if (!controlled) {
          store.set({ open: !store.get().open });
        }
      }}
      {...restProps}
    >
      {children}
    </a>
  );
};

export const MenuItemBody: FC<HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  ...restProps
}) => {
  const { store } = useContext(MenuItemContext);
  const state = useSyncExternalStore(store.subscribe, store.get, store.get);

  if (!state.open) {
    return null;
  }

  return (
    <div className={classNames(styles.menuitemBody, className)} {...restProps}>
      {children}
    </div>
  );
};
