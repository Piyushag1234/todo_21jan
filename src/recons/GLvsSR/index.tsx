import React, { useMemo } from 'react';

// types
// import { ReconProps, CurrentMatchingInfo } from 'framework/container/types';
// import { ReconSection } from 'framework/hooks/headless-controller/useReconViews/types';
// import { DrawerStates } from '@cleartax/mint';
// import { ReconFilterResponseType } from 'framework/hooks/apis/recon-ultimatum/useReconFilters';
// import { ReconRequestDtoMatchTypeEnum } from 'clients/recon-ultimatum';
import { EventTypes } from 'notification/types';

// UI Orchestrator hook
// import { useReconViews } from '../../hooks/headless-controller';
// import useRunRecon from 'framework/hooks/headless-controller/useRunReconDrawer';

// components
import { Views } from './views';

// client
import { QueryClientProvider } from '@tanstack/react-query';
import { CurrentMatchingInfoResponse, queryClient, useReconNotifications } from '@cleartax/clear-recon-ui-core';

// container
// import withReconciliation from 'framework/container';

// components
// import RunReconDrawer from 'framework/modules/run-recon-drawer';

// utils
// import {
//   getGlVsSrSections,
//   getGlVsSrRunReconConfig,
//   FilterGstinNodeKey,
//   ReconHeading,
// } from 'framework/integrations/config/GLvsSR';

// config
import { GLvsSRSteps } from './ReconSteps';
import { ReconProps, useReconViews, useRunRecon } from '@cleartax/clear-recon-ui-core';
import { ReconFilterResponseType } from '@cleartax/clear-recon-ui-core';
import { ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import { ReconSection } from '@cleartax/clear-recon-ui-core';
import { FilterGstinNodeKey, getGlVsSrRunReconConfig, getGlVsSrSections, ReconHeading } from '../config/GLvsSR';
import { DrawerStates, useNotification } from '@cleartax/mint';
import { RunReconDrawer } from '@cleartax/clear-recon-ui-core';
import { withReconciliation } from '@cleartax/clear-recon-ui-core';

// notification
// import { useReconNotifications } from 'framework/hooks/utility/useReconNotifications';

const GLvsSRIntegration: React.FC<ReconProps> = (props) => {
  const {
    currentMatchingInfo = {} as CurrentMatchingInfoResponse,
    allBusinesses = {},
    reconFilters = {} as ReconFilterResponseType,
    reconType = ReconRequestDtoMatchTypeEnum.IndGlVsSr as ReconRequestDtoMatchTypeEnum,
  } = props;

  // For handing recon notifications
  useReconNotifications(
    (currentMatchingInfo as CurrentMatchingInfoResponse) || {},
    [
      {
        eventType: EventTypes.MATCHING,
        includeInProgress: true,
      },
    ],
    useNotification,
  );

  const sections: ReconSection[] = useMemo(() => getGlVsSrSections(), []);

  const rhsFilters = useMemo(
    () =>
      currentMatchingInfo?.data?.data?.payload?.rhsDocumentFilter?.filters ||
      reconFilters?.data?.data?.payload?.rhsDocumentFilter?.filters ||
      [],
    [
      currentMatchingInfo?.data?.data?.payload?.rhsDocumentFilter?.filters,
      reconFilters?.data?.data?.payload?.rhsDocumentFilter?.filters,
    ],
  );

  /**
   * Run Recon hook
   */
  const runReconParams = useMemo(
    () => ({
      reconType,
      reconSteps: GLvsSRSteps,
      reconProps: props,
      reconNodeKey: FilterGstinNodeKey,
      reconConfig: getGlVsSrRunReconConfig(allBusinesses, rhsFilters),
      businesses: {
        businessOptions: allBusinesses,
      },
    }),
    [allBusinesses, props, reconType, rhsFilters],
  );

  // Run Recon Headless Hook
  const runRecon = useRunRecon(runReconParams);

  const {
    drawer: { toggleDrawer, drawerState },
  } = runRecon;

  /**
   * Recon View hook
   */
  const reconViewParams = useMemo(
    () => ({
      ...props,
      currentMatchingInfo,
      sections,
      toggleDrawer,
      reconType,
      reconHeading: ReconHeading,
      homeRoute: `${props?.homeRoute}/reconciliation`,
    }),
    [currentMatchingInfo, props, reconType, sections, toggleDrawer],
  );

  // Recon Views Headless Hook
  const reconViewsConfigs = useReconViews(reconViewParams);

  return (
    <>
      <Views {...props} reconViewsConfigs={reconViewsConfigs} />
      {drawerState === DrawerStates.Open && <RunReconDrawer runRecon={runRecon} />}
    </>
  );
};

const EnhancedGLvsSRIntegration = withReconciliation(GLvsSRIntegration);

const GLvsSR: React.FC<ReconProps> = (props) => {
  return (
    <QueryClientProvider client={queryClient}>
      <EnhancedGLvsSRIntegration {...props} />
    </QueryClientProvider>
  );
};

export default React.memo(GLvsSR);
