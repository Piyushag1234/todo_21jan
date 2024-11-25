import React, { useCallback, useMemo } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { SideBarOption } from '@cleartax/mint';
// components
import { AppNavigator, AppNavWrapper } from '@cleartax/mint';

// constants
import { SideNav, APP_NAV_VARIANT } from './constant';

// styles
import * as Styles from './styles.module.scss';

const ReportsSidebar: React.FC = () => {
  const history = useHistory();
  const location = useLocation();

  const navigateTo = useCallback(
    (path: string) => {
      history.push(path);
    },
    [history],
  );

  const currentPath = useMemo(() => {
    const currentPath = `${location.pathname}`;
    return currentPath;
  }, [location.pathname]);

  return (
    <AppNavigator variant={APP_NAV_VARIANT.ENTERPRISE_APP_SIDEBAR} drawerClassName={Styles['side-bar']}>
      <AppNavigator.AppItemContainer>
        {Object.values(SideNav).map((sideNavItem: SideBarOption) => {
          return (
            <AppNavigator.AppNavItem
              className={Styles['side-bar-item']}
              key={sideNavItem.id}
              onSidebarItemClick={() => navigateTo(sideNavItem.path)}
              sidebarItem={sideNavItem}
              isSelected={currentPath === sideNavItem.path}
            />
          );
        })}
      </AppNavigator.AppItemContainer>
    </AppNavigator>
  );
};

const SidebarWrapper: React.FC = () => {
  return (
    <AppNavWrapper>
      <ReportsSidebar />
    </AppNavWrapper>
  );
};

export default React.memo(SidebarWrapper);
