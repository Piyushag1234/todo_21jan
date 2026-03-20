import {
  ExpenseVsPrIcon,
  GlIcon,
  InputVsPrIcon,
  OutputVsSrIcon,
  PrIcon,
  RevenueVsSrIcon,
  SrIcon,
  TbIcon,
  TdsGlVsTdpReconIcon,
} from '@cleartax/icons';
import React from 'react';

export enum LAUNCHPAD_CARD_IDS {
  GL_DATA_BROWSER_TB = 'GL_DATA_BROWSER_TB',
  GL_DATA_BROWSER_GL = 'GL_DATA_BROWSER_GL',
  GL_DATA_BROWSER_PR = 'GL_DATA_BROWSER_PR',
  GL_DATA_BROWSER_SR = 'GL_DATA_BROWSER_SR',
  GL_RECON_IND_GL_VS_PR = 'GL_RECON_IND_GL_VS_PR',
  GL_RECON_IND_GL_VS_SR = 'GL_RECON_IND_GL_VS_SR',
  GL_RECON_IND_REV_GL_VS_SR = 'GL_RECON_IND_REV_GL_VS_SR',
  GL_RECON_IND_EXP_GL_VS_PR = 'GL_RECON_IND_EXP_GL_VS_PR',
  GL_RECON_IND_GL_VS_TDP = 'GL_RECON_IND_GL_VS_TDP',
}

export const LaunchPad1CardsIconMap = {
  [LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_TB]: <TbIcon width='67px' height='67px' />,
  [LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_GL]: <GlIcon width='67px' height='67px' />,
  [LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_PR]: <PrIcon width='67px' height='67px' />,
  [LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_SR]: <SrIcon width='67px' height='67px' />,
  [LAUNCHPAD_CARD_IDS.GL_RECON_IND_GL_VS_PR]: <InputVsPrIcon width='67px' height='67px' />,
  [LAUNCHPAD_CARD_IDS.GL_RECON_IND_GL_VS_SR]: <OutputVsSrIcon width='67px' height='67px' />,
  [LAUNCHPAD_CARD_IDS.GL_RECON_IND_REV_GL_VS_SR]: <RevenueVsSrIcon width='67px' height='67px' />,
  [LAUNCHPAD_CARD_IDS.GL_RECON_IND_EXP_GL_VS_PR]: <ExpenseVsPrIcon width='67px' height='67px' />,
  [LAUNCHPAD_CARD_IDS.GL_RECON_IND_GL_VS_TDP]: <TdsGlVsTdpReconIcon width='67px' height='67px' />,
};

export enum GL_RECON_TYPES {
  'IND_GL_VS_PR' = 'IND_GL_VS_PR',
  'IND_GL_VS_SR' = 'IND_GL_VS_SR',
  'IND_REV_GL_VS_SR' = 'IND_REV_GL_VS_SR',
  'IND_EXP_GL_VS_PR' = 'IND_EXP_GL_VS_PR',
  'IND_GL_VS_TDP' = 'IND_GL_VS_TDP',
}

export const GL_RECON_LABEL_MAP: Record<GL_RECON_TYPES, string> = {
  [GL_RECON_TYPES.IND_GL_VS_PR]: 'Input Tax GL vs PR',
  [GL_RECON_TYPES.IND_GL_VS_SR]: 'Output Tax GL vs SR',
  [GL_RECON_TYPES.IND_REV_GL_VS_SR]: 'Revenue GL vs SR',
  [GL_RECON_TYPES.IND_EXP_GL_VS_PR]: 'Expense GL vs PR',
  [GL_RECON_TYPES.IND_GL_VS_TDP]: 'TDS Payable GL vs TDS Deductions',
};
export const getLicensingMessage = (cardId: LAUNCHPAD_CARD_IDS): any => {
  let text = null;
  switch (cardId) {
    case LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_TB:
    case LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_GL:
    case LAUNCHPAD_CARD_IDS.GL_RECON_IND_GL_VS_TDP:
      text = (
        <>
          You don&apos;t have license to access this feature. Please upgrade to <b> CCC STANDARD or CCC DT </b> to
          access this feature
        </>
      );
      break;
    case LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_PR:
    case LAUNCHPAD_CARD_IDS.GL_DATA_BROWSER_SR:
    case LAUNCHPAD_CARD_IDS.GL_RECON_IND_GL_VS_PR:
    case LAUNCHPAD_CARD_IDS.GL_RECON_IND_GL_VS_SR:
    case LAUNCHPAD_CARD_IDS.GL_RECON_IND_REV_GL_VS_SR:
    case LAUNCHPAD_CARD_IDS.GL_RECON_IND_EXP_GL_VS_PR:
      text = (
        <>
          You don&apos;t have license to access this feature. Please upgrade to <b> CCC STANDARD or CCC IDT </b> license
          to access this feature
        </>
      );
      break;
  }
  return text;
};
