import { Suspense } from 'react';
import { Switch, Route, useHistory } from 'react-router-dom';
import { FullPageLoader } from '@cleartax/mint';
import { AppRouteConfigs } from './CustomRouteConfigs';
import { useAuth } from 'enterprise-shell-remote/AuthService';
import * as Styles from './Styles.module.scss';
import { NO_ACCESS_IMAGE } from 'one-integration/constants/urls';
import { FullPageDisplay } from '@cleartax/ui-repo';
import React from 'react';

export default function OneIntegrationShell() {
  const {
    authState: { isSuperAdmin },
  } = useAuth();

  const history = useHistory();

  const redirectBackToSettings = () => {
    history.push('/settings?product=ENTERPRISE&settingType=PROFILE');
  };

  if (!isSuperAdmin) {
    return (
      <div className={Styles['no-data-wrapper']}>
        <FullPageDisplay
          iconUrl={NO_ACCESS_IMAGE}
          firstLine={'You do not have access to this setting.'}
          secondLine={'Please contact your Workspace or Product Administrator.'}
          helpText={'Go back to settings'}
          helpCallback={redirectBackToSettings}
        />
      </div>
    );
  }

  return (
    <Switch>
      <Suspense fallback={<FullPageLoader />}>
        {AppRouteConfigs.map((route) => (
          <Route key={route.name} exact={!!route?.exact} path={route.path}>
            {route.comp}
          </Route>
        ))}
      </Suspense>
    </Switch>
  );
}
