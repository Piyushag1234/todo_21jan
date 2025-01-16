import React from 'react';

// components
import { dropdownOptionType, Text } from '@cleartax/mint';
import {
  DocumentSourceCountRequestDocumentSourceEnum,
  FilterMetaData,
  FilterMetaDataFilterTypeEnum,
  ReconConfigProps,
  RunReconConfigType,
} from '@cleartax/clear-recon-ui-core';

// styles
import * as Styles from '../../Styles.module.scss';

// utils
import { getSelectedPan } from '../../utils/reconFilterUtils';
import { FilterGlCodeKey, FilterGstinNodeKey, FilterLabels } from '../../commonConfig/constants';

export const getExpGlVsPrRunReconConfig = (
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
    headerText: 'Expense GL',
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
