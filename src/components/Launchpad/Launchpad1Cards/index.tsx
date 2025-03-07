import { LaunchPadCardsCategory, useGetLaunchPad1Cards } from '@/queries/launchPadController';
import { LaunchpadCardsLayout } from '@cleartax/mint';
import useTrackAnalyticsEvent from 'enterprise-shell-remote/useTrackAnalyticsEvent';
import React, { useMemo } from 'react';
import { getLaunchPad1CardsBasedOnCountry } from './adaptor';
import { getCardConfigFromCardResponse } from './utils';
import { Country } from '@cleartax/ui-repo';
import { getCountry } from '@/utils/common';

const Launchpad1Cards: React.FC<{
  layoutHeading: string;
  layoutSubHeading: string;
  cardCategory: LaunchPadCardsCategory;
  onCardClick: (cardId: string) => void;
}> = ({ layoutHeading, layoutSubHeading, cardCategory, onCardClick }) => {
  const { trackEventV2 } = useTrackAnalyticsEvent();

  const envCountry = getCountry();
  const { data: launchpadCards } = useGetLaunchPad1Cards(envCountry === Country.in ? cardCategory : undefined);
  const launchPadCardsData = useMemo(() => {
    if (launchpadCards?.data) {
      return launchpadCards?.data?.cards?.map((cardDetail) =>
        getCardConfigFromCardResponse(cardDetail, onCardClick(cardDetail.cardId ?? ''), trackEventV2),
      );
    }
    if (envCountry === Country.my || envCountry === Country.sa) {
      const cards = getLaunchPad1CardsBasedOnCountry()[cardCategory];
      return cards?.map((cardDetail) =>
        getCardConfigFromCardResponse(cardDetail, onCardClick(cardDetail.cardId ?? ''), trackEventV2),
      );
    }

    return [];
  }, [launchpadCards?.data, envCountry, onCardClick, trackEventV2, cardCategory]);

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
