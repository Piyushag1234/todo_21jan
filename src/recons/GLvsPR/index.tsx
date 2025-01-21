import React, { useMemo, useEffect } from 'react';

// types
import { EventTypes } from 'notification/types';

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
  useReconNotifications,
} from '@cleartax/clear-recon-ui-core';

// config
import { getGlVsPrRunReconConfig, getGlVsPrSections, ReconHeading } from '../config/GLvsPR';
import { DrawerStates } from '@cleartax/mint';
import { useReconSteps } from '../ReconSteps/ReconSteps';
import { FilterGstinNodeKey, FilterPostingDateKey, FilterVoucherDateKey } from '../config/commonConfig/constants';
import { useNotification } from '@cleartax/mtsg-ui';
import { getValueFromRunReconConfigState, onPostingDateChange } from '../reconUtils/reconConfigUtils';

const GLvsPRIntegration: React.FC<ReconProps> = (props) => {
  const {
    currentMatchingInfo = {} as CurrentMatchingInfoResponse,
    allBusinesses = {},
    reconFilters = {} as ReconFilterResponseType,
    reconType = ReconRequestDtoMatchTypeEnum.IndExpGlVsPr as ReconRequestDtoMatchTypeEnum,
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
      reconConfig: getGlVsPrRunReconConfig(allBusinesses, rhsFilters),
      businesses: {
        businessOptions: allBusinesses,
      },
    }),
    [allBusinesses, props, reconType, rhsFilters, steps],
  );

  // Run Recon Headless Hook
  const runRecon = useRunRecon(runReconParams);
  const postingDate = getValueFromRunReconConfigState(FilterPostingDateKey, 'lhsConfigState', runRecon);
  useEffect(() => {
    if (postingDate) {
      onPostingDateChange(postingDate, runRecon.configState.setRhsConfigState);
    }
  }, [postingDate]);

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
  return (
    <QueryClientProvider client={queryClient}>
      <EnhancedGLvsPRIntegration {...props} />
    </QueryClientProvider>
  );
};

export default React.memo(GLvsPR);
