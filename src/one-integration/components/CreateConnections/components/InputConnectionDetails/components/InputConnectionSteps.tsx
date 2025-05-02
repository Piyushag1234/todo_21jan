import React from 'react';
import get from 'lodash/get';
// hooks
import { useQuery } from 'one-integration/hooks/useQuery';
// constants
import { STEP_CONFIGS } from './InputConnectionFlow/constants';
// components
import SetupErp from './SetupErp';
import ConnectionsForm from './ConnectionsForm';
import ValidateConnection from './ValidateConnection';
import { EditFormBuilderProvider } from '@cleartax/mtsg-ui';

export enum InputConnectionStepEnum {
  CONNECTIONS_FORM = 1,
  SETUP_ERP = 2,
  VALIDATE_CONNECTION = 3,
}
const InputConnectionSteps: React.FC = () => {
  const { query } = useQuery();
  const currentStep = parseInt(get(query, 'step', STEP_CONFIGS.min) as string);

  switch (currentStep) {
    case InputConnectionStepEnum.SETUP_ERP:
      return <SetupErp />;
    case InputConnectionStepEnum.VALIDATE_CONNECTION:
      return <ValidateConnection />;
    case InputConnectionStepEnum.CONNECTIONS_FORM:
    default:
      return (
        <EditFormBuilderProvider>
          <ConnectionsForm />
        </EditFormBuilderProvider>
      );
  }
};

export default InputConnectionSteps;
