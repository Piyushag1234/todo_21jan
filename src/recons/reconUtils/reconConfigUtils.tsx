import { UseRunReconReturnType } from '@cleartax/clear-recon-ui-core';
import { ConfigState } from '@cleartax/clear-recon-ui-core/dist/framework/components/ReconConfig/config/types';
import React, { useEffect } from 'react';

import { VoucherDateMismatchHeader } from '@/components/VoucherDateMismatchHeader/VoucherDateMismatchHeader';
import isEqual from 'lodash/isEqual';
import { FilterPostingDateKey, FilterVoucherDateKey } from '../config/commonConfig/constants';

// Why?
// Because if the date range for GL and SR/PR is not same, it will result in reconcilation in different data sets,
// resulting in incorrect reconciliation
export const onPostingDateChange = (
  postingDate: ConfigState[keyof ConfigState],
  updatePostingDate: (configState: ConfigState) => void,
): void => {
  updatePostingDate({ voucherDate: postingDate } as ConfigState);
};

export const usePostingDateChangeEffect = (runRecon: UseRunReconReturnType): void => {
  const postingDate = getValueFromRunReconConfigState(FilterPostingDateKey, 'lhsConfigState', runRecon);
  useEffect(() => {
    if (postingDate) {
      onPostingDateChange(postingDate, runRecon.configState.setRhsConfigState);
    }
  }, [postingDate]);
};

type ConfigStateKey = 'commonConfigState' | 'lhsConfigState' | 'rhsConfigState';
export const getValueFromRunReconConfigState = (
  key: string,
  configStateKey: ConfigStateKey,
  runRecon: UseRunReconReturnType,
): ConfigState[keyof ConfigState] => {
  const value = runRecon.configState?.[configStateKey]?.[key];
  return value;
};

export const getReconConfigUpdatedProps = (
  props: UseRunReconReturnType,
  isPurchaseType = false,
): UseRunReconReturnType => {
  const updatedProps = { ...props };
  const postingDate = getValueFromRunReconConfigState(FilterPostingDateKey, 'lhsConfigState', props);
  const voucherDate = getValueFromRunReconConfigState(FilterVoucherDateKey, 'rhsConfigState', props);

  if (!isEqual(postingDate, voucherDate)) {
    updatedProps.reconConfig.header = (
      <>
        {updatedProps.reconConfig.header}
        {
          <VoucherDateMismatchHeader
            firstSectionName='GL'
            secondSectionName={isPurchaseType ? 'Sales/Purchase data' : 'Sales/Purchase data'}
          />
        }
      </>
    );
  }
  return updatedProps;
};
