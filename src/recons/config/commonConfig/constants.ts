import { GL_RECON_TYPES } from '@/components/Launchpad/Launchpad1Cards/constant';
import { FilterLabelType, SectionType } from '../types';
import { ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';

export const FilterCompanyCodeKey = 'companycode';
export const FilterPostingDateKey = 'postingdate';
export const FilterReturnPeriodKey = 'returnPeriod';
export const FilterReturnFinancialYear = 'financialYear';
export const FilterGstinNodeKey = 'gstinNodeId';
export const FilterVoucherDateKey = 'voucherDate';
export const FilterGlCodeKey = 'glcode';
export const FilterReturnQuarterKey = 'quarterFyKey';

export const FilterLabels: FilterLabelType = {
  [FilterCompanyCodeKey]: { label: 'Company code', priority: 1 },
  [FilterPostingDateKey]: { label: 'Voucher Date Range', priority: 2 },
  [FilterGstinNodeKey]: { label: 'PAN number', priority: 1 },
  [FilterReturnPeriodKey]: { label: 'Return period', priority: 2 },
  [FilterVoucherDateKey]: { label: 'Voucher Date Range', priority: 3 },
};
const RECON_PATH = '/gl-stream/reconciliation';

export const getReconHomeRoute = (reconType: ReconRequestDtoMatchTypeEnum): string => {
  return `${RECON_PATH}?section=${SectionType.summary}&reconType=${reconType}`;
};
