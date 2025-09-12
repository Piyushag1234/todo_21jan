import { LaunchPadCardsCategory, useGetLaunchPad1Cards } from '@/queries/launchPadController';
import { LaunchpadCardsLayout } from '@cleartax/mint';
import useTrackAnalyticsEvent from 'enterprise-shell-remote/useTrackAnalyticsEvent';
import React, { useMemo } from 'react';
import { getLaunchPad1CardsBasedOnCountry } from './adaptor';
import { getCardConfigFromCardResponse, filterCardsUponFeatureFlag } from './utils';
import { Country } from '@cleartax/ui-repo';
import { getCountry } from '@/utils/common';
import { useIsFeatureFlagEnabled } from '@/utils/featureFlags';
import { ENABLE_NEW_EXP_GL_VS_PR_UI } from '@/utils/featureFlags';

const Launchpad1Cards: React.FC<{
  layoutHeading: string;
  layoutSubHeading: string;
  cardCategory: LaunchPadCardsCategory;
  onCardClick: (cardId: string) => void;
}> = ({ layoutHeading, layoutSubHeading, cardCategory, onCardClick }) => {
  const { trackEventV2 } = useTrackAnalyticsEvent();
  const isGlReconIndExpGlVsPrEnabled = useIsFeatureFlagEnabled(ENABLE_NEW_EXP_GL_VS_PR_UI);

  const envCountry = getCountry();
  const { data: launchpadCards } = useGetLaunchPad1Cards(envCountry === Country.in ? cardCategory : undefined);
  const launchPadCardsData = useMemo(() => {
    if (launchpadCards?.data) {
      return launchpadCards?.data?.cards
        ?.filter((cardDetail) => filterCardsUponFeatureFlag(cardDetail, isGlReconIndExpGlVsPrEnabled))
        .map((cardDetail) =>
          getCardConfigFromCardResponse(cardDetail, onCardClick(cardDetail.cardId ?? ''), trackEventV2),
        );
    }
    if (envCountry === Country.my || envCountry === Country.sa) {
      const cards = getLaunchPad1CardsBasedOnCountry()[cardCategory];
      return cards
        ?.filter((cardDetail) => filterCardsUponFeatureFlag(cardDetail, isGlReconIndExpGlVsPrEnabled))
        .map((cardDetail) =>
          getCardConfigFromCardResponse(cardDetail, onCardClick(cardDetail.cardId ?? ''), trackEventV2),
        );
    }

    return [];
  }, [launchpadCards?.data, envCountry, onCardClick, trackEventV2, cardCategory, isGlReconIndExpGlVsPrEnabled]);

  return (
    <div>
      <LaunchpadCardsLayout
        heading={''}
        layout={[
          {
            heading: layoutHeading,
            subHeading: layoutSubHeading,
            cards: launchPadCardsData ?? [],
          },
        ]}
      />
    </div>
  );
};

export default Launchpad1Cards;
