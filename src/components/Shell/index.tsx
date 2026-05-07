import { FullPageLoader, If, Unless } from '@cleartax/mint';
import { UI } from '@cleartax/ui-repo';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DataBrowser from 'components/DataBrowser';
import GLReconConfig from '@/components/GLReconConfig';
import { SideBarOptionsEnum, SideBarRoutes } from 'components/DataBrowserSidebar/constant';
import ImportHistoryTable from 'components/ImportHistoryTable';
import BusinessMapping from 'components/BusinessMapping';
import Launchpad from 'components/Launchpad';
import React, { useEffect, useMemo, useState } from 'react';
import { Route, Switch } from 'react-router-dom';
import { Actions as HeaderActions, useHeaderContext } from 'enterprise-shell-remote/HeaderContext';
import Header from 'components/Header/Header';
import { LicensedRoutes } from './LicensingWrapper';
import { setHeader } from 'enterprise-shell-remote/AxiosInstance';
import { Product } from '../DataBrowser/types';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { ReconRoutesProps } from './types';
import { GL_STREAM_LP } from '@/constants/pageIds';

import {
  GL_PURCHASE_TRINO_ENABLED,
  GL_SALES_TRINO_ENABLED,
  GL_STREAM_CONFIG_SETTINGS_ENABLED,
  GL_STREAM_INGESTION_LICENSE_ENABLED,
  HIDE_ONBOARDING_MODAL,
  ENABLE_NEW_GL_RECON_UI,
  ENABLE_NEW_GL_VS_PR_UI,
  ENABLE_NEW_GL_VS_SR_UI,
  ENABLE_NEW_EXP_GL_VS_PR_UI,
  ENABLE_NEW_REV_GL_VS_SR_UI,
  ENABLE_NEW_GL_VS_TDP_UI,
  ENABLE_NEW_RECON_SAVED_VIEWS,
} from '@/utils/featureFlags';
import {
  CurrentMatchingInfoMatchTypeEnum,
  ReconModeEnum,
  ReconProps,
  ReconRequestDtoMatchTypeEnum,
} from '@cleartax/clear-recon-ui-core';

// New GL Recons
import NewGLvsPR from '@/recons/NewRecons/GLVsPR';
import NewExpenseVsGLRecon from '@/recons/NewRecons/ExpenseVsGLRecon';
import NewGLvsSR from '@/recons/NewRecons/GLvsSR';
import NewGLvsTDP from '@/recons/NewRecons/GLvsTDP';
import NewRevGLvsSR from '@/recons/NewRecons/RevGLVsSR';

// GL Recons
import GLvsSR from '@/recons/GLvsSR';
import ExpGLvsPR from '@/recons/ExpGLvsPR';
import GLvsPR from '@/recons/GLvsPR';
import GLvsTDP from '@/recons/GLvsTDP';
import RevGLvsSR from '@/recons/RevGLvsSR';
import { useTriggerMatchingFailure } from '@/recons/notification/matchingFailureNotification';

// lazy import components
const ClearDataBrowserProviderWrapper = React.lazy(
  () => import('clear-data-viewer-remote/ClearDataBrowserProviderWrapper'),
);

// styles
import * as Styles from 'components/Launchpad/styles.module.scss';

// sentry
import * as Sentry from '@sentry/react';
import { beforeCapture, Fallback } from '@/shared/sentry';

// hooks
import useGLReconConfigData from '@/shared/hooks/useGLReconConfigData';
import { useFeatureFlags, useFeatureFlagsState } from 'enterprise-shell-remote/FeatureFlagsService';
import { ItcActionsProvider as ReconActionProvider } from 'ct-recon-framework-remote/reconFrameworkServices';
import { useLocationQuery } from '@cleartax/ui-repo';
import { useAuth } from 'enterprise-shell-remote/AuthService';

// utils
import { isFeatureAllowed as isFeatureAllowedUtil } from 'enterprise-shell-remote/FeatureFlagUtil';
import {
  businessHierarchyTransformer,
  getCustomUpdateFilterValue,
  getNodeFromFilterBasedOnReconType,
  getUIEnv,
} from './utils';
import { PRODUCT_NAME } from '../ImportFileDrawer/contants';
import PageTitleManager from './PageTitleManager';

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

const NewReconRoutes: React.FC = () => {
  const { query } = useLocationQuery();
  const getReconRoute = (reconType: ReconRequestDtoMatchTypeEnum) => {
    switch (reconType) {
      case 'IND_EXP_GL_VS_PR':
        return <NewExpenseVsGLRecon reconType={reconType} />;
      case 'IND_GL_VS_PR':
        return <NewGLvsPR reconType={reconType} />;
      case 'IND_GL_VS_SR':
        return <NewGLvsSR reconType={reconType} />;
      case 'IND_GL_VS_TDP':
        return <NewGLvsTDP reconType={reconType} />;
      case 'IND_REV_GL_VS_SR':
        return <NewRevGLvsSR reconType={reconType} />;
      default:
        return null;
    }
  };
  return (
    <UI axiosInstance={AxiosInstance} baseUrl={process.env.ORCHESTRATOR} env={getUIEnv()}>
      <ReconActionProvider>{getReconRoute(query.reconType as ReconRequestDtoMatchTypeEnum)}</ReconActionProvider>
    </UI>
  );
};

const ReconRoutes: React.FC<ReconRoutesProps> = ({
  isNewReconGlVsPrEnabled,
  isNewReconGlVsSrEnabled,
  isNewReconExpGlVsPrEnabled,
  isNewReconRevGlVsSrEnabled,
  isNewReconGlVsTdpEnabled,
}) => {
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

  const getReconRoute = (reconType: ReconRequestDtoMatchTypeEnum) => {
    switch (reconType) {
      case 'IND_GL_VS_PR':
        return isNewReconGlVsPrEnabled ? <NewGLvsPR reconType={reconType} /> : <GLvsPR {...commonReconProps} />;
      case 'IND_GL_VS_SR':
        return isNewReconGlVsSrEnabled ? <NewGLvsSR reconType={reconType} /> : <GLvsSR {...commonReconProps} />;
      case 'IND_EXP_GL_VS_PR':
        return isNewReconExpGlVsPrEnabled ? (
          <NewExpenseVsGLRecon reconType={reconType} />
        ) : (
          <ExpGLvsPR {...commonReconProps} />
        );
      case 'IND_REV_GL_VS_SR':
        return isNewReconRevGlVsSrEnabled ? (
          <NewRevGLvsSR reconType={reconType} />
        ) : (
          <RevGLvsSR {...commonReconProps} />
        );
      case 'IND_GL_VS_TDP':
        return isNewReconGlVsTdpEnabled ? <NewGLvsTDP reconType={reconType} /> : <GLvsTDP {...commonReconProps} />;
      default:
        return null;
    }
  };

  return (
    <UI axiosInstance={AxiosInstance} baseUrl={process.env.ORCHESTRATOR} env={getUIEnv()}>
      <ReconActionProvider>{getReconRoute(query.reconType as ReconRequestDtoMatchTypeEnum)}</ReconActionProvider>
    </UI>
  );
};

const GLReconLaunchpad: React.FC = () => {
  useGLReconConfigData();
  return <Launchpad />;
};

const Shell: React.FC = () => {
  // QueryClient must be stable across re-renders to preserve cache. useState ensures a single instance per mount.
  // Using new QueryClient() directly or useMemo would create new instances on re-renders, wiping the cache.
  const [queryClient] = useState(() => new QueryClient());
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
      ENABLE_NEW_GL_RECON_UI,
      ENABLE_NEW_GL_VS_PR_UI,
      ENABLE_NEW_GL_VS_SR_UI,
      ENABLE_NEW_EXP_GL_VS_PR_UI,
      ENABLE_NEW_REV_GL_VS_SR_UI,
      ENABLE_NEW_GL_VS_TDP_UI,
      ENABLE_NEW_RECON_SAVED_VIEWS,
    ],
  });

  const {
    featureFlagsState: { featureFlags },
  } = useFeatureFlagsState();

  const isNewReconUIEnabled = useMemo(() => {
    return isFeatureAllowedUtil(featureFlags, ENABLE_NEW_GL_RECON_UI);
  }, [featureFlags]);

  const isNewReconGlVsPrEnabled = useMemo(() => {
    return isFeatureAllowedUtil(featureFlags, ENABLE_NEW_GL_VS_PR_UI);
  }, [featureFlags]);

  const isNewReconGlVsSrEnabled = useMemo(() => {
    return isFeatureAllowedUtil(featureFlags, ENABLE_NEW_GL_VS_SR_UI);
  }, [featureFlags]);

  const isNewReconExpGlVsPrEnabled = useMemo(() => {
    return isFeatureAllowedUtil(featureFlags, ENABLE_NEW_EXP_GL_VS_PR_UI);
  }, [featureFlags]);

  const isNewReconRevGlVsSrEnabled = useMemo(() => {
    return isFeatureAllowedUtil(featureFlags, ENABLE_NEW_REV_GL_VS_SR_UI);
  }, [featureFlags]);

  const isNewReconGlVsTdpEnabled = useMemo(() => {
    return isFeatureAllowedUtil(featureFlags, ENABLE_NEW_GL_VS_TDP_UI);
  }, [featureFlags]);

  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);

  useEffect(() => {
    setHeader('x-cleartax-product', Product.GL_STREAM);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <PageTitleManager />
      <React.Suspense fallback={<FullPageLoader />}>
        <Switch>
          <Route path='/gl-stream/data-browser' exact={true}>
            <LicensedRoutes>
              <DataBrowser pageId={GL_STREAM_LP} product={PRODUCT_NAME.GL_STREAM} />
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
          <Route path={SideBarRoutes[SideBarOptionsEnum.BusinessMapping]} exact={true}>
            <BusinessMapping />
          </Route>
          <ClearDataBrowserProviderWrapper product={Product.GL_STREAM}>
            <Route path={SideBarRoutes[SideBarOptionsEnum.Home]} exact={true}>
              <GLReconLaunchpad />
            </Route>
            <Route path='/gl-stream/reconciliation' exact={true}>
              <LicensedRoutes>
                <>
                  <If condition={isGetFeatureFlagsLoading}>
                    <div className={Styles['loading-container']}>
                      <FullPageLoader />
                    </div>
                  </If>
                  <Unless condition={isGetFeatureFlagsLoading}>
                    <ReconRoutes
                      isNewReconGlVsPrEnabled={isNewReconGlVsPrEnabled}
                      isNewReconGlVsSrEnabled={isNewReconGlVsSrEnabled}
                      isNewReconExpGlVsPrEnabled={isNewReconExpGlVsPrEnabled}
                      isNewReconRevGlVsSrEnabled={isNewReconRevGlVsSrEnabled}
                      isNewReconGlVsTdpEnabled={isNewReconGlVsTdpEnabled}
                    />
                  </Unless>
                </>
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
