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
import GLvsPR from '@/recons/GLvsPR';
import { useLocationQuery } from '@cleartax/ui-repo';
import { useAuth } from 'enterprise-shell-remote/AuthService';
import { businessHierarchyTransformer } from './util/utils';
import { ReconProps } from '@cleartax/clear-recon-ui-core';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';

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

  const state = useAuth();
  const businessDetails = businessHierarchyTransformer(state.authState?.businessHierarchy);
  const commonReconProps = {
    reconMode: 'GL_STREAM' as any,
    product: 'GST',
    allBusinesses: businessDetails as any,
    workspaceId: sessionStorage.getItem('workspaceId') ?? '',
    orgId: sessionStorage.getItem('orgId') ?? '',
    homeRoute: '/gl-stream',
    matchType: 'IND_GL_VS_PR' as any,
    axiosInstance: AxiosInstance,
  };
  useEffect(() => {
    setHeader('x-cleartax-product', Product.GL_STREAM);
  }, []);
  console.log('navvay-code');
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
            {/* <LicensedRoutes>/ */}
            <GLvsPR {...commonReconProps} />
            {/* </LicensedRoutes> */}
          </Route>
        </Switch>
      </React.Suspense>
    </QueryClientProvider>
  );
};

export default Shell;
