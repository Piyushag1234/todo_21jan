import React, { useCallback } from 'react';
import get from 'lodash/get';
// components
import OnboardingFlow from 'one-integration/components/commons/OnboardingFlow';
import { Stack, StackDirection } from '@cleartax/mint';
import DataQualityFlowStep from './DataQualityFlowStep';
import CreateConnectionSideBar from 'one-integration/components/CreateConnections/components/CreateConnectionSidebar';
// states
import { useDataQualityContext } from 'one-integration/components/DataQuality/states';
// constants
import { STEP_CONFIGS } from './constants';
// hooks
import { useLocationQuery } from '@cleartax/ui-repo';
// styles
import * as Styles from './DataQualityFlow.module.scss';

const DataQualityFlow: React.FC = () => {
  const { historyPushCb } = useDataQualityContext();
  const { query } = useLocationQuery();

  const currentStep = parseInt(get(query, 'step', STEP_CONFIGS.min) as string);

  const handleFlowNext = useCallback(() => {
    historyPushCb({
      query: { step: `${currentStep + 1}` },
    });
  }, [currentStep, historyPushCb]);

  const handleFlowBack = useCallback(() => {
    historyPushCb({
      query: { step: `${currentStep - 1}` },
    });
  }, [currentStep, historyPushCb]);
  return (
    <Stack className={Styles['full-screen-container']}>
      <CreateConnectionSideBar>
        <Stack direction={StackDirection.TopDown} className={Styles['flow-container']}>
          <OnboardingFlow
            currentStep={currentStep}
            handleFlowNext={handleFlowNext}
            handleFlowBack={handleFlowBack}
            stepConfigs={STEP_CONFIGS}
          />
        </Stack>
      </CreateConnectionSideBar>
      <DataQualityFlowStep />
    </Stack>
  );
};

export default DataQualityFlow;
