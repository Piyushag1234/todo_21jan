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
import { useLocationQuery } from '@cleartax/ui-repo';
import { useAuth } from 'enterprise-shell-remote/AuthService';
import { businessHierarchyTransformer } from './utils';
import { AxiosInstance } from 'enterprise-shell-remote/AxiosInstance';
import { CurrentMatchingInfoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';

// GL Recons
import GLvsSR from '@/recons/GLvsSR';
import ExpGLvsPR from '@/recons/ExpGLvsPR';
import GLvsPR from '@/recons/GLvsPR';
import GLvsTDP from '@/recons/GLvsTDP';
import RevGLvsSR from '@/recons/RevGLvsSR';
//context
// const GLvsPR = React.lazy(() => import('clear-recon-ui-remote/GLvsPR'));
// // const GLvsSR = React.lazy(() => import('clear-recon-ui-remote/GLvsSR'));
// const ExpGLvsPR = React.lazy(() => import('clear-recon-ui-remote/ExpGLvsPR'));
// const RevGLvsSR = React.lazy(() => import('clear-recon-ui-remote/RevGLvsSR'));
// const GLvsTDP = React.lazy(() => import('clear-recon-ui-remote/GLvsTDP'));

const GLReconRoutes: React.FC = () => {
  const { query } = useLocationQuery();
  const state = useAuth();
  const businessDetails = businessHierarchyTransformer(state.authState?.businessHierarchy);
  const commonReconProps = {
    reconMode: 'GL_STREAM' as any,
    product: 'GL_STREAM' as any,
    allBusinesses: businessDetails as any,
    workspaceId: sessionStorage.getItem('workspaceId') ?? '',
    orgId: sessionStorage.getItem('orgId') ?? '',
    homeRoute: '/gl-stream',
    matchType: query.reconType as CurrentMatchingInfoMatchTypeEnum,
    axiosInstance: AxiosInstance,
  };
  switch (query.reconType) {
    case 'IND_GL_VS_PR':
      return <GLvsPR {...commonReconProps} />;
    case 'IND_GL_VS_SR':
      return <GLvsSR {...commonReconProps} />;
    case 'IND_EXP_GL_VS_PR':
      return <ExpGLvsPR {...commonReconProps} />;
    case 'IND_REV_GL_VS_SR':
      return <RevGLvsSR {...commonReconProps} />;
    case 'IND_GL_VS_TDP':
      return <GLvsTDP {...commonReconProps} />;
    default:
      return null;
  }
};

// const GLRecon = React.lazy(() => import('clear-recon-ui-remote/GLReconV2'));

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
              <GLReconRoutes />
            </LicensedRoutes>
          </Route>
        </Switch>
      </React.Suspense>
    </QueryClientProvider>
  );
};

export default Shell;
