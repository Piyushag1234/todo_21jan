import { FullPageLoader } from '@cleartax/mint';
import { UI, ENVS } from '@cleartax/ui-repo';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DataBrowser from 'components/DataBrowser';
import GLReconConfig from '@/components/GLReconConfig';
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
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { ItcActionsProvider } from 'ct-recon-framework-remote/reconFrameworkServices';

import {
  GL_PURCHASE_TRINO_ENABLED,
  GL_SALES_TRINO_ENABLED,
  GL_STREAM_CONFIG_SETTINGS_ENABLED,
  GL_STREAM_INGESTION_LICENSE_ENABLED,
  HIDE_ONBOARDING_MODAL,
} from '@/utils/featureFlags';
import { useLocationQuery } from '@cleartax/ui-repo';
import { useAuth } from 'enterprise-shell-remote/AuthService';
import { businessHierarchyTransformer, getCustomUpdateFilterValue, getNodeFromFilterBasedOnReconType } from './utils';

import {
  CurrentMatchingInfoMatchTypeEnum,
  ReconModeEnum,
  ReconProps,
  ReconRequestDtoMatchTypeEnum,
} from '@cleartax/clear-recon-ui-core';

// GL Recons
import GLvsPR from '@/recons/NewRecons/GLVsPR';
import { useTriggerMatchingFailure } from '@/recons/notification/matchingFailureNotification';
import ExpenseVsGLRecon from '@/recons/NewRecons/ExpenseVsGLRecon';
import GLvsSR from '@/recons/NewRecons/GLvsSR';
import GLvsTDP from '@/recons/NewRecons/GLvsTDP';
import RevGLvsSR from '@/recons/NewRecons/RevGLVsSR';
// lazy import components
const ClearDataBrowserProviderWrapper = React.lazy(
  () => import('clear-data-viewer-remote/ClearDataBrowserProviderWrapper'),
);

// sentry
import * as Sentry from '@sentry/react';
import { beforeCapture, Fallback } from '@/shared/sentry';

// hooks
import useGLReconConfigData from '@/shared/hooks/useGLReconConfigData';

export const getUIEnv = (): ENVS => {
  switch (process.env.APP_ENV) {
    case 'development':
    case 'dev':
    case 'local':
      return ENVS.development;
    case 'qa':
      return ENVS.qa;
    case 'sandbox':
      return ENVS.sandbox;
    case 'production':
      return ENVS.production;
    default:
      return ENVS.development;
  }
};

const GLReconRoutes: React.FC = () => {
  const { query } = useLocationQuery();
  const state = useAuth();
  const businessDetails = businessHierarchyTransformer(state.authState?.businessHierarchy);
  useGLReconConfigData();

  const commonReconProps = {
    reconMode: 'GL_STREAM' as ReconModeEnum,
    product: 'GL_STREAM',
    allBusinesses: businessDetails as any,
    workspaceId: sessionStorage.getItem('workspaceId') ?? '',
    orgId: sessionStorage.getItem('orgId') ?? '',
    homeRoute: '/gl-stream',
    matchType: query.reconType as CurrentMatchingInfoMatchTypeEnum,
    axiosInstance: AxiosInstance,
    onMatchingTriggerSuccess: useTriggerMatchingFailure(),
    utilCallbacks: {
      getNodeFromFilterBasedOnReconType: getNodeFromFilterBasedOnReconType,
      getCustomUpdatedFiltersForTriggerReconPayload: getCustomUpdateFilterValue,
    },
  } as ReconProps;
  switch (query.reconType) {
    case 'IND_GL_VS_PR':
      return (
        <UI axiosInstance={AxiosInstance} baseUrl={process.env.ORCHESTRATOR} env={getUIEnv()}>
          <ItcActionsProvider>
            <GLvsPR reconType={query.reconType as ReconRequestDtoMatchTypeEnum} />
          </ItcActionsProvider>
        </UI>
      );
    case 'IND_GL_VS_SR':
      return <GLvsSR reconType={query.reconType as ReconRequestDtoMatchTypeEnum} />;
    case 'IND_EXP_GL_VS_PR':
      return (
        <UI axiosInstance={AxiosInstance} baseUrl={process.env.ORCHESTRATOR} env={getUIEnv()}>
          <ExpenseVsGLRecon reconType={query.reconType as ReconRequestDtoMatchTypeEnum} />
        </UI>
      );
    case 'IND_REV_GL_VS_SR':
      return <RevGLvsSR reconType={query.reconType as ReconRequestDtoMatchTypeEnum} />;
    case 'IND_GL_VS_TDP':
      return <GLvsTDP reconType={query.reconType as ReconRequestDtoMatchTypeEnum} />;
    default:
      return null;
  }
};

const GLReconLaunchpad: React.FC = () => {
  useGLReconConfigData();
  return <Launchpad />;
};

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
    featureIds: [
      HIDE_ONBOARDING_MODAL,
      GL_STREAM_INGESTION_LICENSE_ENABLED,
      GL_SALES_TRINO_ENABLED,
      GL_PURCHASE_TRINO_ENABLED,
      GL_STREAM_CONFIG_SETTINGS_ENABLED,
    ],
  });

  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);

  useEffect(() => {
    setHeader('x-cleartax-product', Product.GL_STREAM);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <React.Suspense fallback={<FullPageLoader />}>
        <Switch>
          <Route path='/gl-stream/data-browser' exact={true}>
            <LicensedRoutes>
              <DataBrowser />
            </LicensedRoutes>
          </Route>
          <Route path={SideBarRoutes[SideBarOptionsEnum.ReconConfig]} exact={true}>
            <GLReconConfig />
          </Route>
          {/* <Route path='/gl-stream/data-browser/v1' exact={true}>
        <DataBrowser />
      </Route> */}
          <Route path={SideBarRoutes[SideBarOptionsEnum.ImportHistory]} exact={true}>
            <ImportHistoryTable />
          </Route>
          <ClearDataBrowserProviderWrapper>
            <Route path={SideBarRoutes[SideBarOptionsEnum.Home]} exact={true}>
              <GLReconLaunchpad />
            </Route>
            <Route path='/gl-stream/reconciliation' exact={true}>
              <LicensedRoutes>
                <GLReconRoutes />
              </LicensedRoutes>
            </Route>
          </ClearDataBrowserProviderWrapper>
        </Switch>
      </React.Suspense>
    </QueryClientProvider>
  );
};

export default Sentry.withErrorBoundary(React.memo(Shell), {
  beforeCapture,
  fallback: <Fallback />,
});
