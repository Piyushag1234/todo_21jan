import React from 'react';

// components
import { dropdownOptionType, Text } from '@cleartax/mint';

// types
import { FilterLabelType } from '../../types';

// styles
import * as Styles from '../../Styles.module.scss';

// utils
import {
  FilterMetaData,
  RunReconConfigType,
  DocumentSourceCountRequestDocumentSourceEnum,
  FilterMetaDataFilterTypeEnum,
  ReconConfigProps,
} from '@cleartax/clear-recon-ui-core';
import { getSelectedPan } from '../../utils/reconFilterUtils';
import { FilterGlCodeKey, FilterGstinNodeKey, FilterLabels } from '../../commonConfig/constants';

export const getGlVsSrRunReconConfig = (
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
    headerText: 'Output tax/Payable GL',
    documentSource: DocumentSourceCountRequestDocumentSourceEnum.GlVoucher,
    filtersNotConsidered: [FilterGlCodeKey],
  },
  rhs: {
    headerText: 'Sales register',
    documentSource: DocumentSourceCountRequestDocumentSourceEnum.Sales,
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
