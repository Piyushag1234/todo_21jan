import { FilterLabelType } from '../types';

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
