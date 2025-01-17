import { LaunchPadCardsCategory } from '@/queries/launchPadController';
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

export const GL_RECON_LABEL_MAP = {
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

const GL_STREAM_DATA_BROWSER_CARD_RESPONSE = [
  {
    name: 'Trial Balance',
    description: 'Ensure the accuracy of your GL with Trial Balance',
    uiName: 'Trial Balance',
    isNew: false,
    level: 'PAN',
    cardId: 'GL_DATA_BROWSER_TB',
    globalActiveFlag: true,
    subscriptionType: 'STANDARD',
    rank: 'report_rank:a',
    isAccessibleThroughRole: true,
    isBranchBannerRequired: false,
    isAccessibleThroughLicense: true,
  },
  {
    name: 'General Ledger',
    description: 'View detailed entries within your GL',
    uiName: 'General Ledger',
    isNew: false,
    level: 'PAN',
    cardId: 'GL_DATA_BROWSER_GL',
    globalActiveFlag: true,
    subscriptionType: 'STANDARD',
    rank: 'report_rank:b',
    isAccessibleThroughRole: true,
    isBranchBannerRequired: false,
    isAccessibleThroughLicense: true,
  },
  {
    name: 'Purchase Register',
    description: 'View and manage your purchase invoices',
    uiName: 'Purchase Register',
    isNew: false,
    level: 'PAN',
    cardId: 'GL_DATA_BROWSER_PR',
    globalActiveFlag: true,
    subscriptionType: 'STANDARD',
    rank: 'report_rank:c',
    isAccessibleThroughRole: true,
    isBranchBannerRequired: false,
    isAccessibleThroughLicense: true,
  },
  {
    name: 'Sales Register',
    description: 'View and manage your customer invoices',
    uiName: 'Sales Register',
    isNew: false,
    level: 'PAN',
    cardId: 'GL_DATA_BROWSER_SR',
    globalActiveFlag: true,
    subscriptionType: 'STANDARD',
    rank: 'report_rank:d',
    isAccessibleThroughRole: true,
    isBranchBannerRequired: false,
    isAccessibleThroughLicense: true,
  },
];

const GL_STREAM_RECONCILIATION_CARD_RESPONSE = [
  {
    name: 'Input Tax GL vs PR',
    description: 'Compare Input Tax GL with ITC claims in Purchase',
    uiName: 'Input Tax GL vs PR',
    isNew: false,
    level: 'PAN',
    cardId: 'GL_RECON_IND_GL_VS_PR',
    globalActiveFlag: true,
    subscriptionType: 'STANDARD',
    rank: 'report_rank:a',
    isAccessibleThroughRole: true,
    isBranchBannerRequired: false,
    isAccessibleThroughLicense: true,
  },
  {
    name: 'Output Tax GL vs SR',
    description: 'Compare Output Tax GL with tax amount in Sales',
    uiName: 'Output Tax GL vs SR',
    isNew: false,
    level: 'PAN',
    cardId: 'GL_RECON_IND_GL_VS_SR',
    globalActiveFlag: true,
    subscriptionType: 'STANDARD',
    rank: 'report_rank:b',
    isAccessibleThroughRole: true,
    isBranchBannerRequired: false,
    isAccessibleThroughLicense: true,
  },
  {
    name: 'Revenue GL vs SR',
    description: 'Compare taxable value in sales to revenue reported in your GL',
    uiName: 'Revenue GL vs SR',
    isNew: false,
    level: 'PAN',
    cardId: 'GL_RECON_IND_REV_GL_VS_SR',
    globalActiveFlag: true,
    subscriptionType: 'STANDARD',
    rank: 'report_rank:c',
    isAccessibleThroughRole: true,
    isBranchBannerRequired: false,
    isAccessibleThroughLicense: true,
  },
  {
    name: 'TDS Payable GL vs TDS Deductions',
    description: 'Compare TDS payable GLs with the TDS amount in TDS deductions',
    uiName: 'TDS Payable GL vs TDS Deductions',
    isNew: false,
    level: 'PAN',
    cardId: 'GL_RECON_IND_GL_VS_TDP',
    globalActiveFlag: true,
    subscriptionType: 'STANDARD',
    rank: 'report_rank:e',
    isAccessibleThroughRole: true,
    isBranchBannerRequired: false,
    isAccessibleThroughLicense: true,
  },
];

export const CARD_CATEGORY_CARD_RESPONSE = {
  [LaunchPadCardsCategory.GL_DATA_BROWSER]: GL_STREAM_DATA_BROWSER_CARD_RESPONSE,
  [LaunchPadCardsCategory.GL_RECON]: GL_STREAM_RECONCILIATION_CARD_RESPONSE,
};
