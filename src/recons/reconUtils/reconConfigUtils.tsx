import { ReconRequestDtoMatchTypeEnum, UseRunReconReturnType } from '@cleartax/clear-recon-ui-core';
import { ConfigState } from '@cleartax/clear-recon-ui-core/dist/framework/components/ReconConfig/config/types';
import React, { useEffect } from 'react';

import { Alert } from '@/components/Alert/Alert';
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

export const getReconConfigUpdatedProps = (props: UseRunReconReturnType): UseRunReconReturnType => {
  const updatedProps = { ...props };
  const postingDate = getValueFromRunReconConfigState(FilterPostingDateKey, 'lhsConfigState', props);
  const voucherDate = getValueFromRunReconConfigState(FilterVoucherDateKey, 'rhsConfigState', props);

  if (!isEqual(postingDate, voucherDate)) {
    const reconType = props.reconProps.reconType;
    updatedProps.reconConfig.header = (
      <>
        {updatedProps.reconConfig.header}
        {<Alert text={getDateMismatchAlertForRecon(reconType)} />}
      </>
    );
  }
  return updatedProps;
};

const getDateMismatchAlertForRecon = (reconType?: ReconRequestDtoMatchTypeEnum) => {
  switch (reconType) {
    case ReconRequestDtoMatchTypeEnum.IndGlVsPr:
      return 'Different date ranges for GL and Purchase register';
    case ReconRequestDtoMatchTypeEnum.IndGlVsSr:
      return 'Different date ranges for GL and Sales register';
    case ReconRequestDtoMatchTypeEnum.IndRevGlVsSr:
      return 'Different date ranges for GL and Sales register';
    case ReconRequestDtoMatchTypeEnum.IndGlVsTdp:
      return 'Different date ranges for GL and TDS deductions';
    case ReconRequestDtoMatchTypeEnum.IndExpGlVsPr:
      return 'Different date ranges for Gl and Purchase register';
    default:
      return 'Different date ranges';
  }
};
