import { If, Text, Unless } from '@cleartax/mint';
import React, { useCallback, useEffect, useState } from 'react';
import * as Styles from './styles.module.scss';

import { LaunchPadCardsCategory } from '@/queries/launchPadController';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BusinessSelectionDrawer } from 'components/BusinessSelectionDrawer';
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
  GL_STREAM_LICENSING_ENABLED,
  HIDE_ONBOARDING_MODAL,
  useIsFeatureFlagEnabled,
} from 'utils/featureFlags';
import { DataViewerViews } from './constant';
import Launchpad1Cards from './Launchpad1Cards';
import { getGlDataBrowserViewFromLaunchPadCardId, getReconTypeFromLaunchPadCardId } from './Launchpad1Cards/utils';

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
    actions: { getFeatureFlagsResponse },
  } = useFeatureFlags({
    featureIds: [GL_STREAM_BUSINESS_SELECTION, HIDE_ONBOARDING_MODAL],
  });
  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);

  const isGlStreamBusinessSelectionEnabled = useIsFeatureFlagEnabled(GL_STREAM_BUSINESS_SELECTION);
  const isGlStreamLicensingEnabled = useIsFeatureFlagEnabled(GL_STREAM_LICENSING_ENABLED);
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
  const onBusinessSelectionSuccess = useCallback(() => {
    if (showDataPullSidebar)
      return (dataPullActivityId: string) => {
        history.push(`/gl-stream/data-browser?view=${showDataPullSidebar}&dataPullActivityId=${dataPullActivityId}`);
      };
  }, [showDataPullSidebar, history]);

  return (
    <div>
      <If condition={Boolean(showDataPullSidebar)}>
        <BusinessSelectionDrawer
          product={PRODUCT_NAME.GST}
          isOpen={Boolean(showDataPullSidebar)}
          tenant={getDataPullTenantForDataBrowserView(showDataPullSidebar as DataViewerViews)}
          onClose={() => setShowDataPullSidebar(false)}
          onSuccess={onBusinessSelectionSuccess()}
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
            <OnboardingModal isGlStreamLicensingEnabled={isGlStreamLicensingEnabled} />
          </Unless>
          <Launchpad1Cards
            isGlStreamLicensingEnabled={isGlStreamLicensingEnabled}
            layoutHeading='Data Browser'
            layoutSubHeading='Explore and analyze your data'
            cardCategory={LaunchPadCardsCategory.GL_DATA_BROWSER}
            onCardClick={onGlDataBrowserCardClick}
          />
          <Launchpad1Cards
            isGlStreamLicensingEnabled={isGlStreamLicensingEnabled}
            layoutHeading='GL reconciliations'
            layoutSubHeading='Reconcile your GL and your Registers'
            cardCategory={LaunchPadCardsCategory.GL_RECON}
            onCardClick={onGlReconCardClick}
          />
        </div>
        <div>{/* Placeholder for Announcements */}</div>
      </div>
    </div>
  );
};
