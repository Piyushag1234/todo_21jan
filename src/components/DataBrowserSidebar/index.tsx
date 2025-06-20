import { SideBarOption } from '@cleartax/mint';
import React, { useCallback, useMemo } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
// components
import { AppNavigator, AppNavWrapper } from '@cleartax/mint';

// utils
import { isFeatureAllowed as isFeatureAllowedUtil } from 'enterprise-shell-remote/FeatureFlagUtil';

// constants
import { APP_NAV_VARIANT, SideNav, SideNavList, SideNavWithReconConfig } from './constant';
import { FEATURE_FLAGS } from 'shared/constants/featureFlags';

// store
import { useFeatureFlagsState } from 'enterprise-shell-remote/FeatureFlagsService';

// styles
import * as Styles from './styles.module.scss';

// sentry
import * as Sentry from '@sentry/react';
import { beforeCapture, Fallback } from '@/shared/sentry';

const ReportsSidebar: React.FC = () => {
  const history = useHistory();
  const location = useLocation();

  const {
    featureFlagsState: { featureFlags },
  } = useFeatureFlagsState();

  const isGLStreamConfigSettingsEnabled = useMemo(
    () => isFeatureAllowedUtil(featureFlags, FEATURE_FLAGS.GL_STREAM_CONFIG_SETTINGS_ENABLED),
    [featureFlags],
  );

  const UpdatedSideNavList = useMemo(() => {
    return SideNavList.map((sideNavItem) => {
      if (sideNavItem.id === 'glStreamTopNav') {
        return {
          ...sideNavItem,
          navOptions: isGLStreamConfigSettingsEnabled ? SideNavWithReconConfig : SideNav,
        };
      }
      return sideNavItem;
    });
  }, [isGLStreamConfigSettingsEnabled]);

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
      {UpdatedSideNavList.map((sideNavItem) => {
        const sideNavOptions: Record<string, SideBarOption> = sideNavItem.navOptions;
        return (
          <AppNavigator.AppItemContainer
            key={sideNavItem.id}
            dataTestId={sideNavItem.id}
            isLastOption={sideNavItem.isLastOption}
          >
            {Object.values(sideNavOptions).map((sideNavItem: SideBarOption) => {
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
        );
      })}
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

export default Sentry.withErrorBoundary(React.memo(SidebarWrapper), {
  beforeCapture,
  fallback: <Fallback />,
});
