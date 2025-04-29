import { If, Text, Unless, FullPageLoader } from '@cleartax/mint';
import React, { useCallback, useEffect, useState } from 'react';
import * as Styles from './styles.module.scss';

import { LaunchPadCardsCategory } from '@/queries/launchPadController';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BusinessSelectionDrawerV2 } from 'components/BusinessSelectionV2';
import {
  BUSINESS_SELECTION_ENABLED_VIEWS,
  getDataPullTenantForDataBrowserView,
} from 'components/BusinessSelectionDrawer/utils';
import { PRODUCT_NAME } from 'components/ImportFileDrawer/contants';
import OnboardingModal from 'components/Onboarding/OnboardingModal';
import { useFeatureFlags } from 'enterprise-shell-remote/FeatureFlagsService';
import { useHistory } from 'react-router-dom';
import {
  GL_STREAM_BUSINESS_SELECTION,
  GL_STREAM_INGESTION_LICENSE_ENABLED,
  HIDE_ONBOARDING_MODAL,
  useIsFeatureFlagEnabled,
} from 'utils/featureFlags';
import { DataViewerViews } from './constant';
import Launchpad1Cards from './Launchpad1Cards';
import { getGlDataBrowserViewFromLaunchPadCardId, getReconTypeFromLaunchPadCardId } from './Launchpad1Cards/utils';
import { generateKeyAndSaveDataToStorage } from 'utils/localStorageUtil';

export default function Launchpad(): React.JSX.Element {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <HomePage />
    </QueryClientProvider>
  );
}

const HomePage = () => {
  const [showDataPullSidebar, setShowDataPullSidebar] = useState<
    DataViewerViews.PURCHASE_REGISTER | DataViewerViews.SALES_REGISTER | false
  >(false);

  const {
    models: { isGetFeatureFlagsLoading },
    actions: { getFeatureFlagsResponse },
  } = useFeatureFlags({
    featureIds: [GL_STREAM_BUSINESS_SELECTION, HIDE_ONBOARDING_MODAL, GL_STREAM_INGESTION_LICENSE_ENABLED],
  });
  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);

  const isGlStreamBusinessSelectionEnabled = useIsFeatureFlagEnabled(GL_STREAM_BUSINESS_SELECTION);

  const isHideOnboardingModalEnabled = useIsFeatureFlagEnabled(HIDE_ONBOARDING_MODAL);
  const history = useHistory();
  const onGlReconCardClick = useCallback(
    (cardId: string) => () => {
      const redirectionUrl = `/gl-stream/reconciliation?reconType=${getReconTypeFromLaunchPadCardId(
        cardId,
      )}&section=summary`;
      history.push(redirectionUrl);
    },
    [history],
  );
  const onGlDataBrowserCardClick = useCallback(
    (cardId: string) => () => {
      const dataBrowserViewName = getGlDataBrowserViewFromLaunchPadCardId(cardId);
      console.log('dataBrowserViewName', dataBrowserViewName, isGlStreamBusinessSelectionEnabled);

      if (isGlStreamBusinessSelectionEnabled && BUSINESS_SELECTION_ENABLED_VIEWS.includes(dataBrowserViewName)) {
        setShowDataPullSidebar(
          dataBrowserViewName as DataViewerViews.PURCHASE_REGISTER | DataViewerViews.SALES_REGISTER,
        );
      } else {
        history.push(`/gl-stream/data-browser?view=${dataBrowserViewName}`);
      }
    },
    [isGlStreamBusinessSelectionEnabled, history],
  );

  const handleBusinessSelection = useCallback(
    (selectedData: {
      gstinNodeIds: string[];
      panNodeIds: string[];
      nodeType: string;
      returnPeriod: [string, string];
    }) => {
      if (showDataPullSidebar) {
        const params = new URLSearchParams();
        params.append('view', showDataPullSidebar);

        const nodeId =
          selectedData.nodeType === 'GSTIN' && selectedData.gstinNodeIds.length > 0
            ? selectedData.gstinNodeIds[0]
            : selectedData.nodeType === 'PAN' && selectedData.panNodeIds.length > 0
            ? selectedData.panNodeIds[0]
            : '';

        if (nodeId) {
          const storageKey = generateKeyAndSaveDataToStorage({
            nodeId: nodeId,
            pageContext: PRODUCT_NAME.GST,
            data: {
              nodeType: selectedData.nodeType,
              nodeId: nodeId,
              gstinNodeIds: selectedData.gstinNodeIds,
              panNodeIds: selectedData.panNodeIds,
              returnPeriod: selectedData.returnPeriod,
            },
          });

          params.append('key', storageKey);
        }

        setShowDataPullSidebar(false);

        history.push(`/gl-stream/data-browser?${params.toString()}`);
      }
    },
    [showDataPullSidebar, history],
  );

  return (
    <div>
      <If condition={Boolean(showDataPullSidebar)}>
        <BusinessSelectionDrawerV2
          product={PRODUCT_NAME.GST}
          isOpen={Boolean(showDataPullSidebar)}
          onClose={() => setShowDataPullSidebar(false)}
          onContinue={handleBusinessSelection}
        />
      </If>

      <img src='https://assets.clear.in/cleartax/images/1721584020_bannerlp01.jpg' />
      <div className={Styles['grid']}>
        <div>
          <div>
            <Text size='xlarge' bold='semibold'>
              Home
            </Text>
          </div>
          <Unless condition={isHideOnboardingModalEnabled}>
            <OnboardingModal />
          </Unless>
          <Unless condition={isGetFeatureFlagsLoading}>
            <Launchpad1Cards
              layoutHeading='Data Browser'
              layoutSubHeading='Explore and analyze your data'
              cardCategory={LaunchPadCardsCategory.GL_DATA_BROWSER}
              onCardClick={onGlDataBrowserCardClick}
            />
            <Launchpad1Cards
              layoutHeading='GL reconciliations'
              layoutSubHeading='Reconcile your GL and your Registers'
              cardCategory={LaunchPadCardsCategory.GL_RECON}
              onCardClick={onGlReconCardClick}
            />
          </Unless>
          <If condition={isGetFeatureFlagsLoading}>
            <div className={Styles['loading-container']}>
              <FullPageLoader />
            </div>
          </If>
        </div>
        <div>{/* Placeholder for Announcements */}</div>
      </div>
    </div>
  );
};
