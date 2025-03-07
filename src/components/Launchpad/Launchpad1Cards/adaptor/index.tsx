import { getCountry } from '@/utils/common';
import { Country } from '@cleartax/ui-repo';

import { LaunchPadCardsCategory } from '@/queries/launchPadController';
import { IN_CARD_CATEGORY_CARD_RESPONSE } from './in/constant';
import { SA_CARD_CATEGORY_CARD_RESPONSE } from './sa/constant';

type CardResponse = {
  name: string;
  description: string;
  uiName: string;
  isNew: boolean;
  level: string;
  cardId: string;
  globalActiveFlag: boolean;
  subscriptionType: string;
  rank: string;
  isAccessibleThroughRole: boolean;
  isBranchBannerRequired: boolean;
  isAccessibleThroughLicense: boolean;
};

type LaunchPadCardsCategoryResponse = {
  [key in LaunchPadCardsCategory]: CardResponse[];
};

export const getLaunchPad1CardsBasedOnCountry = (): LaunchPadCardsCategoryResponse => {
  const country = getCountry();
  switch (country) {
    case Country.sa:
    case Country.my:
      return SA_CARD_CATEGORY_CARD_RESPONSE;
    default:
      return IN_CARD_CATEGORY_CARD_RESPONSE;
  }
};
