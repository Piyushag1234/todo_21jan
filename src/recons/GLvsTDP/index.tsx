import React, { useMemo, useEffect } from 'react';

// types
import { DrawerStates } from '@cleartax/mint';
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
  useReconNotifications,
  useReconViews,
  useRunRecon,
  withReconciliation,
} from '@cleartax/clear-recon-ui-core';
import { useNotification } from '@cleartax/mtsg-ui';
import { getGlVsPTdpSections, getGlVsTdpRunReconConfig, ReconHeading } from '../config/GLvsTDP';
import { FilterGstinNodeKey, FilterPostingDateKey } from '../config/commonConfig/constants';
import { useGLvsTDPSteps } from './ReconSteps';
import { getValueFromRunReconConfigState, onPostingDateChange } from '../reconUtils/reconConfigUtils';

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

const EnhancedGLvsTDPIntegration = withReconciliation(GLvsTDPIntegration);

const GLvsTDP: React.FC<ReconProps> = (props) => {
  return (
    <QueryClientProvider client={queryClient}>
      <EnhancedGLvsTDPIntegration {...props} />
    </QueryClientProvider>
  );
};

export default React.memo(GLvsTDP);
