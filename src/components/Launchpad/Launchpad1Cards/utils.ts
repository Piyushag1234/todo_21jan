import { LaunchPadCardResponse } from '@/clients/ct-orchestrator-api';
import { DataViewerViews } from '../constant';
import { getLicensingMessage, GL_RECON_TYPES, LaunchPad1CardsIconMap, LAUNCHPAD_CARD_IDS } from './constant';
import { UserEventPayload } from '@cleartax/analytics-fe';

export const getCardConfigFromCardResponse = (
  cardResponse: LaunchPadCardResponse,
  onCardClick: any,
  trackEvent?: (eventName: string, payload: UserEventPayload) => void,
) => {
  const { name, cardId, description, isAccessibleThroughLicense, isAccessibleThroughRole } = cardResponse;

  return {
    icon: getCardIcon(cardId as LAUNCHPAD_CARD_IDS),
    cardName: name,
    cardDescription: description,
    onCardClick: onCardClick,
    includeLicensingWrapper: !isAccessibleThroughLicense,
    activateWrapper: !isAccessibleThroughLicense,
    licensingWrapperProps: {
      upgradeModalConfig: {
        isDismissable: true,
        upgradeLicenseText: getLicensingMessage(cardId as LAUNCHPAD_CARD_IDS),
        heading: `Get access to this feature`,
        hideActions: true,
      },
    },
  };
};
const getCardIcon = (cardId: keyof typeof LaunchPad1CardsIconMap) => {
  return LaunchPad1CardsIconMap[cardId];
};

export const reverseKeyValuePairs = <T extends Record<string, string>>(obj: T): Record<string, string> => {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    acc[value] = key;
    return acc;
  }, {} as Record<string, string>);
};
const GL_RECON_CARD_ID_TO_RECON_TYPE: Record<string, GL_RECON_TYPES> = {
  [LAUNCHPAD_CARD_IDS.GL_RECON_IND_GL_VS_PR]: GL_RECON_TYPES.IND_GL_VS_PR,
  [LAUNCHPAD_CARD_IDS.GL_RECON_IND_GL_VS_SR]: GL_RECON_TYPES.IND_GL_VS_SR,
  [LAUNCHPAD_CARD_IDS.GL_RECON_IND_REV_GL_VS_SR]: GL_RECON_TYPES.IND_REV_GL_VS_SR,
  [LAUNCHPAD_CARD_IDS.GL_RECON_IND_EXP_GL_VS_PR]: GL_RECON_TYPES.IND_EXP_GL_VS_PR,
  [LAUNCHPAD_CARD_IDS.GL_RECON_IND_GL_VS_TDP]: GL_RECON_TYPES.IND_GL_VS_TDP,
};

const GL_RECON_TYPE_TO_CARD_ID: Record<string, string> = reverseKeyValuePairs(GL_RECON_CARD_ID_TO_RECON_TYPE);

export const getReconTypeFromLaunchPadCardId = (cardId: string): GL_RECON_TYPES => {
  return GL_RECON_CARD_ID_TO_RECON_TYPE[cardId] || GL_RECON_TYPES.IND_GL_VS_PR;
};

export const getLaunchPadCardIdFromReconType = (reconType: GL_RECON_TYPES): string => {
  return GL_RECON_TYPE_TO_CARD_ID[reconType];
};

const GL_DATA_BROWSER_CARD_ID_TO_VIEW_NAME: Record<string, DataViewerViews> = {
  [LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_TB]: DataViewerViews.TRIAL_BALANCE,
  [LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_GL]: DataViewerViews.GENERAL_LEDGER,
  [LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_PR]: DataViewerViews.PURCHASE_REGISTER,
  [LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_SR]: DataViewerViews.SALES_REGISTER,
};
const GL_DATA_BROWSER_VIEW_TO_CARD_ID = reverseKeyValuePairs(GL_DATA_BROWSER_CARD_ID_TO_VIEW_NAME);

export const getGlDataBrowserViewFromLaunchPadCardId = (cardId: string): DataViewerViews => {
  return GL_DATA_BROWSER_CARD_ID_TO_VIEW_NAME[cardId] || DataViewerViews.GENERAL_LEDGER;
};
export const getLaunchPadCardIdFromGlDataBrowserView = (viewName: DataViewerViews): string => {
  return GL_DATA_BROWSER_VIEW_TO_CARD_ID[viewName];
};

export const filterCardsUponFeatureFlag = (
  cardResponse: LaunchPadCardResponse,
  isGlReconIndExpGlVsPrEnabled: boolean,
): boolean => {
  if (cardResponse.cardId === LAUNCHPAD_CARD_IDS.GL_RECON_IND_EXP_GL_VS_PR) {
    return isGlReconIndExpGlVsPrEnabled;
  }

  return true;
};
