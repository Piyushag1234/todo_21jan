import React, { useMemo } from 'react';
import * as Sentry from '@sentry/react';

// types
import { DrawerStates } from '@cleartax/mint';
import { EventTypes } from 'notification/types';

// components
import { Views } from './views';

// client
import {
  CurrentMatchingInfoResponse,
  FilterMetaData,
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
import { QueryClientProvider } from '@tanstack/react-query';

// sentry
import { beforeCapture, Fallback } from '@/shared/sentry';

// config
import { useNotification } from 'enterprise-shell-remote/NotificationService';
import { FilterGstinNodeKey } from '../config/commonConfig/constants';
import { getExpGlVsPrRunReconConfig, getExpGlVsPrSections, ReconHeading } from '../config/ExpGLvsPR';
import { useReconSteps } from '../ReconSteps/ReconSteps';
import { usePostingDateChangeEffect } from '../reconUtils/reconConfigUtils';

const ExpGLvsPRIntegration: React.FC<ReconProps> = (props) => {
  const {
    currentMatchingInfo = {} as CurrentMatchingInfoResponse,
    allBusinesses = {},
    reconFilters = {} as ReconFilterResponseType,
    reconType = ReconRequestDtoMatchTypeEnum.IndExpGlVsPr as ReconRequestDtoMatchTypeEnum,
  } = props;

  // For handing recon notifications
  useReconNotifications(
    [
      {
        eventType: EventTypes.MATCHING,
        includeInProgress: true,
      },
    ],
    useNotification as any,
    props?.utilCallbacks?.updateMatchingParamsAndRefetch,
    reconType,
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
  ) as FilterMetaData[] | undefined;

  const { steps } = useReconSteps();
  /**
   * Run Recon hook
   */
  const runReconParams = useMemo(
    () => ({
      reconType,
      reconSteps: steps,
      reconProps: props,
      reconNodeKey: FilterGstinNodeKey,
      reconConfig: getExpGlVsPrRunReconConfig(allBusinesses, rhsFilters),
      businesses: {
        businessOptions: allBusinesses,
      },
    }),
    [allBusinesses, props, reconType, rhsFilters, steps],
  );

  // Run Recon Headless Hook
  const runRecon = useRunRecon(runReconParams);
  usePostingDateChangeEffect(runRecon);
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

export default Sentry.withErrorBoundary(React.memo(ExpGLvsPR), {
  beforeCapture,
  fallback: <Fallback />,
});
