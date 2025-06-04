import { useState, useEffect, PropsWithChildren } from 'react';
import * as ExplorerCss from './index.module.scss';
import React from 'react';

type MenuItemsProps = {
  label: string;
  onClick: () => void;
};

type MenuProps = {
  config: MenuItemsProps[];
};

export const ActionMenu: React.FC<PropsWithChildren> = (props) => {
  const [showMenu, setShowMenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setShowMenu(true);
      setMenuPosition({ x: e.clientX, y: e.clientY });
      console.log(e.detail);
    };

    const handleMouseDown = () => {
      setShowMenu(false);
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('mousedown', handleMouseDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  return showMenu ? (
    <div className={ExplorerCss['menu']} style={{ position: 'absolute', top: menuPosition.y, left: menuPosition.x }}>
      {props.children}
    </div>
  ) : null;
};

export const contextMenuItemConfig = () => [
  {
    label: 'New File',
    onClick: () => {
      console.log('New Folder');
      // add new file
    },
  },
  {
    label: 'New Folder',
    onClick: () => {
      console.log('New Folder');
    },
  },
  {
    label: 'Rename',
    onClick: () => {
      console.log('Rename');
    },
  },
  {
    label: 'Delete',
    onClick: () => {
      console.log('Delete');
    },
  },
];

export const MenuItems: React.FC<MenuProps> = (props) => (
  <>
    {props.config.map((item) => (
      <div key={item.label} className={ExplorerCss['menu-item']} onClick={item.onClick}>
        {item.label}
      </div>
    ))}
  </>
);
