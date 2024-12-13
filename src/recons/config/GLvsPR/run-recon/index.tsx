import React from 'react';

// components
import { dropdownOptionType, Text } from '@cleartax/mint';

// types
import { FilterLabelType } from '../../types';

// styles
import * as Styles from '../../Styles.module.scss';

// utils
import { getPanDetailsForGstinNodeIds } from '../../utils/business';
import {
  FilterMetaData,
  RunReconConfigType,
  DocumentSourceCountRequestDocumentSourceEnum,
  FilterMetaDataFilterTypeEnum,
  ReconConfigProps,
} from '@cleartax/clear-recon-ui-core';

export const FilterCompanyCodeKey = 'companycode';
export const FilterPostingDateKey = 'postingdate';
export const FilterReturnPeriodKey = 'returnPeriod';
export const FilterReturnFinancialYear = 'financialYear';
export const FilterReturnQuarterKey = 'quarter';
export const FilterGstinNodeKey = 'gstinNodeId';
export const FilterVoucherDateKey = 'voucherDate';
export const FilterGlCodeKey = 'glcode';

export const FilterLabels: FilterLabelType = {
  [FilterCompanyCodeKey]: { label: 'Company code', priority: 1 },
  [FilterPostingDateKey]: { label: 'Voucher Date Range', priority: 2 },
  [FilterGstinNodeKey]: { label: 'PAN number', priority: 1 },
  [FilterReturnPeriodKey]: { label: 'Return period', priority: 2 },
  [FilterVoucherDateKey]: { label: 'Voucher Date Range', priority: 3 },
};

const getSelectedPan = (
  filterGstinNodeKey: string,
  indBusinessList: Record<string, dropdownOptionType> | undefined,
  rhsDocumentFilterFromCurrentMatching?: FilterMetaData[],
) => {
  const preselectedGstins =
    rhsDocumentFilterFromCurrentMatching?.find((filter) => filter?.filterKey === filterGstinNodeKey)?.filterValues ||
    [];

  return getPanDetailsForGstinNodeIds(preselectedGstins, indBusinessList);
};

export const getGlVsPrRunReconConfig = (
  listOfBusinessOptions?: Record<string, dropdownOptionType>,
  rhsFilters?: FilterMetaData[],
): RunReconConfigType => ({
  header: (
    <>
      <Text size='large'>Add recon filters</Text>
      <Text size='small' className={Styles['sub-heading']}>
        these configs will be saved for future recons. You can also edit for every new recon
      </Text>
    </>
  ),
  lhs: {
    headerText: 'Input/receivable GL',
    documentSource: DocumentSourceCountRequestDocumentSourceEnum.GlVoucher,
    filtersNotConsidered: [FilterGlCodeKey],
  },
  rhs: {
    headerText: 'Purchase register',
    documentSource: DocumentSourceCountRequestDocumentSourceEnum.Purchase,
    filtersNotConsidered: [],
    extraFilterOptions: [
      {
        label: FilterLabels[FilterGstinNodeKey].label,
        numericIndex: FilterLabels[FilterGstinNodeKey].priority,
        required: true,
        filterKey: FilterGstinNodeKey,
        filterType: FilterMetaDataFilterTypeEnum.BhSelector,
        filterValues: [getSelectedPan(FilterGstinNodeKey, listOfBusinessOptions, rhsFilters)?.panNodeId ?? ''],
        bhOptions: listOfBusinessOptions,
        onlySendGstinNodeIdsInBhSelection: true,
        dropdownSelectedOptions: [
          {
            label: getSelectedPan(FilterGstinNodeKey, listOfBusinessOptions, rhsFilters)?.businessName ?? '',
            value: getSelectedPan(FilterGstinNodeKey, listOfBusinessOptions, rhsFilters)?.panNodeId,
          },
        ],
      } as ReconConfigProps,
    ],
  },
  filterLabels: FilterLabels,
});
