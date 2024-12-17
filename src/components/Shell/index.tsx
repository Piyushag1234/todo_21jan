import { FullPageLoader } from '@cleartax/mint';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DataBrowser from 'components/DataBrowser';
import { SideBarOptionsEnum, SideBarRoutes } from 'components/DataBrowserSidebar/constant';
import ImportHistoryTable from 'components/ImportHistoryTable';
import Launchpad from 'components/Launchpad';
import React, { useEffect } from 'react';
import { Route, Switch } from 'react-router-dom';
import { Actions as HeaderActions, useHeaderContext } from 'enterprise-shell-remote/HeaderContext';
import Header from 'components/Header/Header';
import { LicensedRoutes } from './LicensingWrapper';
import { setHeader } from 'enterprise-shell-remote/AxiosInstance';
import { Product } from '../DataBrowser/types';
import { useFeatureFlags } from 'enterprise-shell-remote/FeatureFlagsService';
import { GL_STREAM_LICENSING_ENABLED, useIsFeatureFlagEnabled } from '@/utils/featureFlags';
const GLRecon = React.lazy(() => import('clear-recon-ui-remote/GLReconV2'));

const Shell: React.FC = () => {
  const queryClient = new QueryClient();
  const { dispatch } = useHeaderContext();
  useEffect(() => {
    dispatch({
      type: HeaderActions.UPDATE_HEADER,
      configuredHeader: true,
      headerComponents: <Header />,
    });
  }, []);
  const {
    actions: { getFeatureFlagsResponse },
    models: { isGetFeatureFlagsLoading },
  } = useFeatureFlags({
    featureIds: [GL_STREAM_LICENSING_ENABLED],
  });

  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);
  const isGlStreamLicensingEnabled = useIsFeatureFlagEnabled(GL_STREAM_LICENSING_ENABLED);
  useEffect(() => {
    setHeader('x-cleartax-product', isGlStreamLicensingEnabled ? Product.GL_STREAM : 'GST');
  }, [isGlStreamLicensingEnabled]);

  return (
    <QueryClientProvider client={queryClient}>
      <React.Suspense fallback={<FullPageLoader />}>
        <Switch>
          <Route path={SideBarRoutes[SideBarOptionsEnum.Home]} exact={true}>
            <Launchpad />
          </Route>
          <Route path='/gl-stream/data-browser' exact={true}>
            <LicensedRoutes>
              <DataBrowser />
            </LicensedRoutes>
          </Route>
          {/* <Route path='/gl-stream/data-browser/v1' exact={true}>
        <DataBrowser />
      </Route> */}
          <Route path={SideBarRoutes[SideBarOptionsEnum.ImportHistory]} exact={true}>
            <ImportHistoryTable />
          </Route>
          <Route path='/gl-stream/reconciliation' exact={true}>
            <LicensedRoutes>
              <GLRecon />
            </LicensedRoutes>
          </Route>
        </Switch>
      </React.Suspense>
    </QueryClientProvider>
  );
};

export default Shell;
