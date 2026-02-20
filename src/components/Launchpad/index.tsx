import { If, Text, Unless, FullPageLoader } from '@cleartax/mint';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import * as Styles from './styles.module.scss';

import { LaunchPadCardsCategory } from '@/queries/launchPadController';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BusinessSelectionDrawerV2 } from 'components/BusinessSelectionV2';
import { VoucherDateDrawer } from 'components/VoucherDateDrawer';
import { BUSINESS_SELECTION_ENABLED_VIEWS, VOUCHER_DATE_ENABLED_VIEWS } from 'components/BusinessSelectionDrawer/utils';
import { PRODUCT_NAME } from 'components/ImportFileDrawer/contants';
import { GL_STREAM_LP } from '@/constants/pageIds';
import OnboardingModal from 'components/Onboarding/OnboardingModal';
import { useFeatureFlags } from 'enterprise-shell-remote/FeatureFlagsService';
import { useHistory } from 'react-router-dom';
import {
  GL_STREAM_BUSINESS_SELECTION,
  GL_STREAM_CONFIG_BANNER_ENABLED,
  GL_STREAM_CONFIG_SETTINGS_ENABLED,
  GL_STREAM_INGESTION_LICENSE_ENABLED,
  HIDE_ONBOARDING_MODAL,
  useIsFeatureFlagEnabled,
} from 'utils/featureFlags';
import { DataViewerViews } from './constant';
import Launchpad1Cards from './Launchpad1Cards';
import { getGlDataBrowserViewFromLaunchPadCardId, getReconTypeFromLaunchPadCardId } from './Launchpad1Cards/utils';
import {
  SelectedBusinessData,
  getPrimaryNodeId,
  saveBusinessDataToStorage,
  buildDataBrowserUrl,
} from 'utils/businessSelectionUtils';
import { generateKeyAndSaveDataToStorage } from 'utils/localStorageUtil';
import { getOrgIdFromStorage } from 'utils/common';
import { useReconResultViewStore } from 'ct-recon-framework-remote/reconFrameworkServices';

// components
import GLReconSetupBanner from '@/components/Launchpad/GLReconSetupBanner';
import GLReconConfigBanner from '@/components/Launchpad/GLReconConfigBanner';

// store
import useShellStore from '@/components/Shell/store';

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
  const [showVoucherDateSidebar, setShowVoucherDateSidebar] = useState<
    DataViewerViews.GENERAL_LEDGER | DataViewerViews.TRIAL_BALANCE | false
  >(false);
  const { reconSettingsData, isReconSettingsDataLoading, isReconSettingsConfigLoading } = useShellStore();
  const resetReconState = useReconResultViewStore.use.reset();

  const {
    models: { isGetFeatureFlagsLoading },
    actions: { getFeatureFlagsResponse },
  } = useFeatureFlags({
    featureIds: [
      GL_STREAM_BUSINESS_SELECTION,
      HIDE_ONBOARDING_MODAL,
      GL_STREAM_INGESTION_LICENSE_ENABLED,
      GL_STREAM_CONFIG_BANNER_ENABLED,
    ],
  });
  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);

  const isGLStreamConfigSettingsEnabled = useIsFeatureFlagEnabled(GL_STREAM_CONFIG_SETTINGS_ENABLED);
  const isGLStreamConfigBannerEnabled = useIsFeatureFlagEnabled(GL_STREAM_CONFIG_BANNER_ENABLED);
  const isReconConfigSettingsAvailable = useMemo(
    () =>
      !!reconSettingsData &&
      reconSettingsData?.data?.rows?.length > 0 &&
      !isReconSettingsDataLoading &&
      !isReconSettingsConfigLoading,
    [reconSettingsData, isReconSettingsDataLoading, isReconSettingsConfigLoading],
  );

  const isHideOnboardingModalEnabled = useIsFeatureFlagEnabled(HIDE_ONBOARDING_MODAL);
  const history = useHistory();
  const onGlReconCardClick = useCallback(
    (cardId: string) => () => {
      const redirectionUrl = `/gl-stream/reconciliation?reconType=${getReconTypeFromLaunchPadCardId(
        cardId,
      )}&section=summary`;
      resetReconState();
      history.push(redirectionUrl);
    },
    [history, resetReconState],
  );
  const onGlDataBrowserCardClick = useCallback(
    (cardId: string) => () => {
      const dataBrowserViewName = getGlDataBrowserViewFromLaunchPadCardId(cardId);

      if (BUSINESS_SELECTION_ENABLED_VIEWS.includes(dataBrowserViewName)) {
        setShowDataPullSidebar(
          dataBrowserViewName as DataViewerViews.PURCHASE_REGISTER | DataViewerViews.SALES_REGISTER,
        );
      } else if (VOUCHER_DATE_ENABLED_VIEWS.includes(dataBrowserViewName)) {
        setShowVoucherDateSidebar(
          dataBrowserViewName as DataViewerViews.GENERAL_LEDGER | DataViewerViews.TRIAL_BALANCE,
        );
      } else {
        history.push(`/gl-stream/data-browser?view=${dataBrowserViewName}`);
      }
    },
    [history],
  );

  const handleBusinessSelection = useCallback(
    (selectedData: SelectedBusinessData) => {
      // Only proceed if sidebar is showing
      if (!showDataPullSidebar) return;

      const nodeId = getPrimaryNodeId(selectedData);
      const view = showDataPullSidebar;

      // Build URL with or without storage key
      let url;
      if (nodeId) {
        const storageKey = saveBusinessDataToStorage(selectedData, nodeId, PRODUCT_NAME.GL_STREAM);
        url = buildDataBrowserUrl(view, '/gl-stream/data-browser?', storageKey);
      } else {
        url = buildDataBrowserUrl(view, '/gl-stream/data-browser?');
      }

      // Close sidebar and navigate
      setShowDataPullSidebar(false);
      history.push(url);
    },
    [showDataPullSidebar, history],
  );

  const handleVoucherDateSelection = useCallback(
    (postingDate: [string, string]) => {
      if (!showVoucherDateSidebar) return;

      const view = showVoucherDateSidebar;
      const nodeId = getOrgIdFromStorage();

      let url;
      if (nodeId) {
        const storageKey = generateKeyAndSaveDataToStorage({
          nodeId,
          pageContext: PRODUCT_NAME.GL_STREAM,
          data: { postingDate },
        });
        url = buildDataBrowserUrl(view, '/gl-stream/data-browser?', storageKey);
      } else {
        url = buildDataBrowserUrl(view, '/gl-stream/data-browser?');
      }

      setShowVoucherDateSidebar(false);
      history.push(url);
    },
    [showVoucherDateSidebar, history],
  );

  return (
    <div>
      <If condition={Boolean(showDataPullSidebar)}>
        <BusinessSelectionDrawerV2
          product={PRODUCT_NAME.GL_STREAM}
          pageId={GL_STREAM_LP}
          isOpen={Boolean(showDataPullSidebar)}
          onClose={() => setShowDataPullSidebar(false)}
          onContinue={handleBusinessSelection}
        />
      </If>
      <If condition={Boolean(showVoucherDateSidebar)}>
        <VoucherDateDrawer
          isOpen={Boolean(showVoucherDateSidebar)}
          onClose={() => setShowVoucherDateSidebar(false)}
          onContinue={handleVoucherDateSelection}
        />
      </If>
      <img src='https://assets.clear.in/cleartax/images/1721584020_bannerlp01.jpg' />
      <If
        condition={
          isGLStreamConfigBannerEnabled && !(isGLStreamConfigSettingsEnabled && !isReconConfigSettingsAvailable)
        }
      >
        <GLReconConfigBanner />
      </If>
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
          <If condition={isGLStreamConfigSettingsEnabled && !isReconConfigSettingsAvailable}>
            <GLReconSetupBanner />
          </If>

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
