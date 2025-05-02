import React from 'react';
import get from 'lodash/get';
// hooks
import { useQuery } from 'one-integration/hooks/useQuery';
import { useHistory } from 'react-router-dom';
// constants
import { STEP_CONFIGS } from './constants';
// styles
import OnboardingFlow from 'one-integration/components/commons/OnboardingFlow';

const InputConnectionFlow: React.FC = () => {
  const { query, newQuery } = useQuery();
  const history = useHistory();

  const currentStep = parseInt(get(query, 'step', STEP_CONFIGS.min) as string);

  const handleFlowNext = () => {
    history.push({
      search: newQuery({ step: `${currentStep + 1}` }),
    });
  };

  const handleFlowBack = () => {
    history.push({
      search: newQuery({ step: `${currentStep - 1}` }),
    });
  };

  return (
    <OnboardingFlow
      currentStep={currentStep}
      handleFlowBack={handleFlowBack}
      handleFlowNext={handleFlowNext}
      stepConfigs={STEP_CONFIGS}
    />
  );
};

export default InputConnectionFlow;
