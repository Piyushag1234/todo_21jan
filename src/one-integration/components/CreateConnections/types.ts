import { CreateConnectionStepEnum } from './constants';

export interface CreateConnectionStepsProps {
  stepName: CreateConnectionStepEnum;
}

export interface GetConnectionConfigProps {
  vpnName?: string;
}

export interface GetMandatoryFieldsConfigProps {
  isUpdateMode?: boolean;
}
