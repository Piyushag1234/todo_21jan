import React from 'react';
// components
import CreateConnectionIntro from './CreateConnectionIntro';
import GuideJourney from './GuideJourney';
import InputConnectionDetails from './InputConnectionDetails';
// constants
import { CreateConnectionStepEnum } from '../constants';
// types
import { CreateConnectionStepsProps } from '../types';

const CreateConnectionSteps: React.FC<CreateConnectionStepsProps> = ({ stepName }) => {
  switch (stepName) {
    case CreateConnectionStepEnum.GUIDE_JOURNEY:
      return <GuideJourney />;
    case CreateConnectionStepEnum.INPUT_DETAILS:
      return <InputConnectionDetails />;
    case CreateConnectionStepEnum.WELCOME:
    default:
      return <CreateConnectionIntro />;
  }
};

export default CreateConnectionSteps;
