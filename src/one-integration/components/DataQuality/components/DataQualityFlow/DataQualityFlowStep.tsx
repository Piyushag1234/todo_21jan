import React from 'react';
import get from 'lodash/get';
// components
import { useLocationQuery } from '@cleartax/ui-repo';
import CheckDataQuality from '../CheckDataQuality';
import ConfigureParameter from '../ConfigureParameter';
import SetUpScheduler from '../SetUpScheduler';
import ActivateConnection from '../ActivateConnection';
// constants
import { DataQualityStepEnum, STEP_CONFIGS } from './constants';

const DataQualityFlowStep: React.FC = () => {
  const { query } = useLocationQuery();
  const currentStep = parseInt(get(query, 'step', STEP_CONFIGS.min) as string);

  switch (currentStep) {
    case DataQualityStepEnum.CONFIGURE_PARAMETER:
      return <ConfigureParameter />;
    case DataQualityStepEnum.SET_UP_SCHEDULER:
      return <SetUpScheduler />;
    case DataQualityStepEnum.ACTIVATE_CONNECTION:
      return <ActivateConnection />;
    case DataQualityStepEnum.CHECK_DATA_QUALITY:
    default:
      return <CheckDataQuality />;
  }
};

export default DataQualityFlowStep;
