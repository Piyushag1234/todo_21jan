import { LaunchPadCardsCategory, useGetLaunchPad1Cards } from '@/queries/launchPadController';
import useTrackAnalyticsEvent from 'enterprise-shell-remote/useTrackAnalyticsEvent';
import { LaunchpadCardsLayout } from '@cleartax/mint';
import React, { useMemo } from 'react';
import { getCardConfigFromCardResponse } from './utils';
import { CARD_CATEGORY_CARD_RESPONSE } from './constant';

const Launchpad1Cards: React.FC<{
  layoutHeading: string;
  layoutSubHeading: string;
  cardCategory: LaunchPadCardsCategory;
  onCardClick: (cardId: string) => void;
}> = ({ layoutHeading, layoutSubHeading, cardCategory, onCardClick }) => {
  const { trackEventV2 } = useTrackAnalyticsEvent();

  const { data: launchpadCards } = useGetLaunchPad1Cards(cardCategory);
  const launchPadCardsData = useMemo(() => {
    if (launchpadCards?.data) {
      return launchpadCards?.data?.cards?.map((cardDetail) =>
        getCardConfigFromCardResponse(cardDetail, onCardClick(cardDetail.cardId ?? ''), trackEventV2),
      );
    }

    const cards = CARD_CATEGORY_CARD_RESPONSE[cardCategory];
    return cards?.map((cardDetail) =>
      getCardConfigFromCardResponse(cardDetail, onCardClick(cardDetail.cardId ?? ''), trackEventV2),
    );
    return [];
  }, [launchpadCards?.data, , onCardClick, trackEventV2, cardCategory]);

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
