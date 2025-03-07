import { LaunchPadCardsCategory, useGetLaunchPad1Cards } from '@/queries/launchPadController';
import { useQuery } from '@/shared/hooks/useQuery';
import React, { useEffect, useMemo } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import { DataViewerViews } from '../DataBrowser/types';
import {
  getLaunchPadCardIdFromGlDataBrowserView,
  getLaunchPadCardIdFromReconType,
} from '../Launchpad/Launchpad1Cards/utils';
import { GL_RECON_TYPES } from '../Launchpad/Launchpad1Cards/constant';
import { useFeatureFlags } from 'enterprise-shell-remote/FeatureFlagsService';
import {
  GL_STREAM_INGESTION_LICENSE_ENABLED,
  HIDE_ONBOARDING_MODAL,
  useIsFeatureFlagEnabled,
} from '@/utils/featureFlags';
import { getCountry } from '@/utils/common';
import { Country } from '@cleartax/ui-repo';
import { getLaunchPad1CardsBasedOnCountry } from '../Launchpad/Launchpad1Cards/adaptor';
import { LaunchPadCardResponse } from '@/clients/ct-orchestrator-api';

export const LicensedRoutes: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const location = useLocation();
  const history = useHistory();
  const { query } = useQuery();
  const {
    actions: { getFeatureFlagsResponse },
    models: { isGetFeatureFlagsLoading },
  } = useFeatureFlags({
    featureIds: [HIDE_ONBOARDING_MODAL, GL_STREAM_INGESTION_LICENSE_ENABLED],
  });

  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);

  const { cardCategory, cardId } = useMemo(() => {
    if (location.pathname.includes('/gl-stream/data-browser')) {
      const dataBrowserViewName = (query?.view as DataViewerViews) ?? DataViewerViews.TRIAL_BALANCE;
      return {
        cardCategory: LaunchPadCardsCategory.GL_DATA_BROWSER,
        cardId: getLaunchPadCardIdFromGlDataBrowserView(dataBrowserViewName),
      };
    }
    if (location.pathname.includes('/gl-stream/reconciliation')) {
      const reconType = (query?.reconType as GL_RECON_TYPES) ?? GL_RECON_TYPES.IND_GL_VS_PR;
      return { cardCategory: LaunchPadCardsCategory.GL_RECON, cardId: getLaunchPadCardIdFromReconType(reconType) };
    }
    return {};
  }, [location.pathname, query]);

  const { data: cardsData, isFetching } = useGetLaunchPad1Cards(cardCategory);

  const isAccessibleThroughLicense = React.useMemo(() => {
    let isAccessible = false;

    const envCountry = getCountry();

    let cards;
    switch (envCountry) {
      case Country.sa:
      case Country.my:
        cards = getLaunchPad1CardsBasedOnCountry()[
          cardCategory ?? LaunchPadCardsCategory.GL_RECON
        ] as LaunchPadCardResponse[];
        break;
      default:
        cards = cardsData?.data?.cards;
    }

    if (!isFetching && cardsData && cardId) {
      const card = cards?.find((card) => card.cardId === cardId);
      isAccessible = card?.isAccessibleThroughLicense ?? false;

      if (!isAccessible) {
        history.push('/gl-stream');
        // route to
      }
    }
    return isAccessible;
  }, [isFetching, cardsData, cardId, cardCategory, history]);
  if (!isAccessibleThroughLicense) {
    return null;
  } else {
    return children;
  }
};
