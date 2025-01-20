import React, { useMemo } from 'react';

// types
import { DrawerStates } from '@cleartax/mint';
import { EventTypes } from 'notification/types';

// components
import { Views } from './views';

// client
import { QueryClientProvider } from '@tanstack/react-query';

import { useGLvsTDPSteps } from './ReconSteps';
import {
  CurrentMatchingInfoResponse,
  queryClient,
  ReconFilterResponseType,
  ReconProps,
  ReconRequestDtoMatchTypeEnum,
  ReconSection,
  RunReconDrawer,
  useReconNotifications,
  useReconViews,
  useRunRecon,
  withReconciliation,
} from '@cleartax/clear-recon-ui-core';
import { getGlVsPTdpSections, getGlVsTdpRunReconConfig, ReconHeading } from '../config/GLvsTDP';
import { FilterGstinNodeKey, getReconHomeRoute } from '../config/commonConfig/constants';
import { useNotification } from '@cleartax/mtsg-ui';

const GLvsTDPIntegration: React.FC<ReconProps> = (props) => {
  const {
    currentMatchingInfo = {} as CurrentMatchingInfoResponse,
    allBusinesses = {},
    reconFilters = {} as ReconFilterResponseType,
    reconType = ReconRequestDtoMatchTypeEnum.IndGlVsTdp as ReconRequestDtoMatchTypeEnum,
  } = props;

  // For handing recon notifications
  useReconNotifications(
    currentMatchingInfo as CurrentMatchingInfoResponse,
    [
      {
        eventType: EventTypes.MATCHING,
        includeInProgress: true,
      },
    ],
    useNotification as any,
  );

  const sections: ReconSection[] = useMemo(() => getGlVsPTdpSections(), []);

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

  const { steps } = useGLvsTDPSteps();
  /**
   * Run Recon hook
   */
  const runReconParams = useMemo(
    () => ({
      reconType,
      reconSteps: steps,
      reconProps: props,
      reconNodeKey: FilterGstinNodeKey,
      reconConfig: getGlVsTdpRunReconConfig(allBusinesses, rhsFilters),
      businesses: {
        businessOptions: allBusinesses,
      },
    }),
    [allBusinesses, props, reconType, rhsFilters, steps],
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
      homeRoute: getReconHomeRoute(reconType),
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

const EnhancedGLvsTDPIntegration = withReconciliation(GLvsTDPIntegration);

const GLvsTDP: React.FC<ReconProps> = (props) => {
  return (
    <QueryClientProvider client={queryClient}>
      <EnhancedGLvsTDPIntegration {...props} />
    </QueryClientProvider>
  );
};

export default React.memo(GLvsTDP);
