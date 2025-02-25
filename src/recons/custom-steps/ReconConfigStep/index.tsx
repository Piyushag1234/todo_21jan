import React, { memo } from 'react';
import { isEmpty, isEqual } from 'lodash';

// components
import { If } from '@cleartax/mint';
import {
  ConfigState,
  ReconConfig,
  ReconConfigProps,
  ReconRequestDtoMatchTypeEnum,
  UseRunReconReturnType,
} from '@cleartax/clear-recon-ui-core';
import { Alert } from '@/components/Alert/Alert';

// styles
import * as Style from './Style.module.scss';
import { FilterPostingDateKey, FilterVoucherDateKey } from '@/recons/config/commonConfig/constants';
import { usePostingDateChangeEffect } from '@/recons/reconUtils/reconConfigUtils';

type ConfigStateKey = 'commonConfigState' | 'lhsConfigState' | 'rhsConfigState';
export const getValueFromRunReconConfigState = (
  key: string,
  configStateKey: ConfigStateKey,
  runRecon: UseRunReconReturnType,
): ConfigState[keyof ConfigState] => {
  const value = runRecon.configState?.[configStateKey]?.[key];
  return value;
};

export const getHeader = (props: UseRunReconReturnType): string | undefined => {
  const postingDate = getValueFromRunReconConfigState(FilterPostingDateKey, 'lhsConfigState', props);
  const voucherDate = getValueFromRunReconConfigState(FilterVoucherDateKey, 'rhsConfigState', props);

  return !isEqual(postingDate, voucherDate) ? getDateMismatchAlertForRecon(props.reconProps.reconType) : undefined;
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

export const ReconConfigStep: React.FC<UseRunReconReturnType> = memo((props) => {
  const {
    reconConfig: { lhs, rhs, common, header },
    configState: {
      lhsConfigState,
      rhsConfigState,
      setLhsConfigState,
      setCommonConfigState,
      setRhsConfigState,
      configValue,
      commonConfigState,
    },
    reconProps: { matchType, reconType },
  } = props;

  const headerOverride = getHeader(props);

  usePostingDateChangeEffect(props);

  return (
    <>
      <div className={Style['config-header']}>
        {header}
        {headerOverride && <Alert text={getDateMismatchAlertForRecon(reconType)} />}
      </div>
      <div style={{ position: 'relative' }}>
        <If condition={!isEmpty(rhs)}>
          <ReconConfig
            headerText={`Part A: ${lhs?.headerText || ''}`}
            configState={lhsConfigState}
            setConfigState={setLhsConfigState}
            config={(configValue.lhs.documentFilter?.filters || []) as ReconConfigProps[]}
            hidAdvancedConfig={true}
            reconType={matchType}
          />
        </If>
        <If condition={!isEmpty(lhs)}>
          <ReconConfig
            headerText={`Part B: ${rhs?.headerText || ''}`}
            configState={rhsConfigState}
            setConfigState={setRhsConfigState}
            config={(configValue.rhs.documentFilter?.filters || []) as ReconConfigProps[]}
            hidAdvancedConfig={true}
            reconType={matchType}
          />
        </If>
        <If condition={!isEmpty(common)}>
          <ReconConfig
            headerText={`${common?.headerText || ''}`}
            configState={commonConfigState}
            setConfigState={setCommonConfigState}
            config={(configValue.common?.documentFilter?.filters || []) as ReconConfigProps[]}
            hidAdvancedConfig={true}
            reconType={matchType}
          />
        </If>
      </div>
    </>
  );
});
