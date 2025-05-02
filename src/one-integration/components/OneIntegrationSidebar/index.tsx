import React, { useCallback, useMemo } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
// components
import { AppNavigator, AppNavWrapper, If } from '@cleartax/mint';
// constants
import { APP_NAV_VARIANT, SideBarOptionsEnum, SideNav } from './constants';
import { ShellRoutes, ShellRoutesConfig } from 'one-integration/Shell/constants';
// styles
import * as Styles from './OneIntegrationSidebar.module.scss';

const Sidebar: React.FC = () => {
  const { pathname } = useLocation();
  const history = useHistory();

  const navigateTo = useCallback(
    (path: string) => {
      history.push(path);
    },
    [history],
  );

  const useSideBar = useMemo(() => {
    return pathname.includes(ShellRoutesConfig[ShellRoutes.LP1]);
  }, [pathname]);

  const selectedMenu = useMemo(() => {
    const currentPath = `/${pathname.split('/')[1]}`;
    return {
      settings: currentPath === SideNav[SideBarOptionsEnum.OneIntegrationSettings].path,
    };
  }, [pathname]);

  return (
    <If condition={useSideBar}>
      <AppNavigator variant={APP_NAV_VARIANT.ENTERPRISE_APP_SIDEBAR} drawerClassName={Styles['side-bar']}>
        <AppNavigator.AppItemContainer isLastOption>
          <AppNavigator.AppNavItem
            onSidebarItemClick={() => navigateTo(SideNav[SideBarOptionsEnum.OneIntegrationSettings].path)}
            sidebarItem={SideNav[SideBarOptionsEnum.OneIntegrationSettings]}
            isSelected={selectedMenu.settings}
          />
        </AppNavigator.AppItemContainer>
      </AppNavigator>
    </If>
  );
};

const OneIntegrationSidebar: React.FC = () => {
  return (
    <AppNavWrapper>
      <Sidebar />
    </AppNavWrapper>
  );
};

export default React.memo(OneIntegrationSidebar);
