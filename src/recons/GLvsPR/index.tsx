import React, { useMemo } from 'react';

// types
import { EventTypes } from 'notification/types';

// UI Orchestrator hook

// components
import { Views } from './views';

// client
import { QueryClientProvider } from '@tanstack/react-query';
import {
  CurrentMatchingInfoResponse,
  queryClient,
  ReconFilterResponseType,
  ReconProps,
  ReconRequestDtoMatchTypeEnum,
  ReconSection,
  RunReconDrawer,
  useReconViews,
  useRunRecon,
  withReconciliation,
} from '@cleartax/clear-recon-ui-core';

// config
import { GLvsPRSteps } from './ReconSteps';
import { FilterGstinNodeKey, getGlVsPrRunReconConfig, getGlVsPrSections, ReconHeading } from '../config/GLvsPR';
import { DrawerStates, useNotification } from '@cleartax/mint';

// notification
import { useReconNotifications } from '@cleartax/clear-recon-ui-core';

const GLvsPRIntegration: React.FC<ReconProps> = (props) => {
  console.log('GLvsPRIntegration-1');
  const {
    currentMatchingInfo = {} as CurrentMatchingInfoResponse,
    allBusinesses = {},
    reconFilters = {} as ReconFilterResponseType,
    reconType = ReconRequestDtoMatchTypeEnum.IndExpGlVsPr as ReconRequestDtoMatchTypeEnum,
  } = props;
  console.log(props);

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

  const sections: ReconSection[] = useMemo(() => getGlVsPrSections(), []);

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
      reconSteps: GLvsPRSteps,
      reconProps: props,
      reconNodeKey: FilterGstinNodeKey,
      reconConfig: getGlVsPrRunReconConfig(allBusinesses, rhsFilters),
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

const EnhancedGLvsPRIntegration = withReconciliation(GLvsPRIntegration);

const GLvsPR: React.FC<ReconProps> = (props) => {
  console.log('GLvsPRIntegration-2');
  return (
    // <div>hi</div>
    <QueryClientProvider client={queryClient}>
      {/* <div>hi</div> */}
      <EnhancedGLvsPRIntegration {...props} />
    </QueryClientProvider>
  );
};

export default React.memo(GLvsPR);
