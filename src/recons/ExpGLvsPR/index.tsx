import React, { useMemo } from 'react';

// types
// import { ReconProps, CurrentMatchingInfo } from 'framework/container/types';
// import { ReconSection } from 'framework/hooks/headless-controller/useReconViews/types';
import { DrawerStates, useNotification } from '@cleartax/mint';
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
import { CurrentMatchingInfoResponse, queryClient } from '@cleartax/clear-recon-ui-core';

// container
// import withReconciliation from 'framework/container';

// components
// import RunReconDrawer from 'framework/modules/run-recon-drawer';

// utils
// import {
//   getExpGlVsPrSections,
//   getExpGlVsPrRunReconConfig,
//   FilterGstinNodeKey,
//   ReconHeading,
// } from 'framework/integrations/config/ExpGLvsPR';

// config
import { ExpGLvsPRSteps } from './ReconSteps';
import { ReconProps, useReconViews, useRunRecon } from '@cleartax/clear-recon-ui-core';
import { CurrentMatchingInfo, ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import { ReconFilterResponseType } from '@cleartax/clear-recon-ui-core';
import { ReconSection } from '@cleartax/clear-recon-ui-core';
import {
  FilterGstinNodeKey,
  getExpGlVsPrRunReconConfig,
  getExpGlVsPrSections,
  ReconHeading,
} from '../config/ExpGLvsPR';
import { RunReconDrawer } from '@cleartax/clear-recon-ui-core';
import { withReconciliation } from '@cleartax/clear-recon-ui-core';

// notification
import { useReconNotifications } from '@cleartax/clear-recon-ui-core';

const ExpGLvsPRIntegration: React.FC<ReconProps> = (props) => {
  const {
    currentMatchingInfo = {} as CurrentMatchingInfoResponse,
    allBusinesses = {},
    reconFilters = {} as ReconFilterResponseType,
    reconType = ReconRequestDtoMatchTypeEnum.IndExpGlVsPr as ReconRequestDtoMatchTypeEnum,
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

  const sections: ReconSection[] = useMemo(() => getExpGlVsPrSections(), []);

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
      reconSteps: ExpGLvsPRSteps,
      reconProps: props,
      reconNodeKey: FilterGstinNodeKey,
      reconConfig: getExpGlVsPrRunReconConfig(allBusinesses, rhsFilters),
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

const EnhancedExpGLvsPRIntegration = withReconciliation(ExpGLvsPRIntegration);

const ExpGLvsPR: React.FC<ReconProps> = (props) => {
  return (
    <QueryClientProvider client={queryClient}>
      <EnhancedExpGLvsPRIntegration {...props} />
    </QueryClientProvider>
  );
};

export default React.memo(ExpGLvsPR);
