import { LaunchPadCardsCategory, useGetLaunchPad1Cards } from '@/queries/launchPadController';
import { LaunchpadCardsLayout } from '@cleartax/mint';
import useTrackAnalyticsEvent from 'enterprise-shell-remote/useTrackAnalyticsEvent';
import React, { useMemo } from 'react';
import { getLaunchPad1CardsBasedOnCountry } from './adaptor';
import { getCardConfigFromCardResponse } from './utils';

const Launchpad1Cards: React.FC<{
  isGlStreamLicensingEnabled: boolean;
  layoutHeading: string;
  layoutSubHeading: string;
  cardCategory: LaunchPadCardsCategory;
  onCardClick: (cardId: string) => void;
}> = ({ layoutHeading, layoutSubHeading, cardCategory, onCardClick, isGlStreamLicensingEnabled }) => {
  const { trackEventV2 } = useTrackAnalyticsEvent();

  const { data: launchpadCards } = useGetLaunchPad1Cards(isGlStreamLicensingEnabled ? cardCategory : undefined);
  const launchPadCardsData = useMemo(() => {
    if (launchpadCards?.data) {
      return launchpadCards?.data?.cards?.map((cardDetail) =>
        getCardConfigFromCardResponse(cardDetail, onCardClick(cardDetail.cardId ?? ''), trackEventV2),
      );
    }
    if (!isGlStreamLicensingEnabled) {
      const lp1Cards = getLaunchPad1CardsBasedOnCountry();
      const cards = lp1Cards[cardCategory];
      return cards?.map((cardDetail) =>
        getCardConfigFromCardResponse(cardDetail, onCardClick(cardDetail.cardId ?? ''), trackEventV2),
      );
    }
    return [];
  }, [launchpadCards?.data, isGlStreamLicensingEnabled, onCardClick, trackEventV2, cardCategory]);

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
