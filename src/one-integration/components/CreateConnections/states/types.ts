import { FormBuilderFieldDataType } from '@cleartax/mtsg-ui';
import { CreateConnectionActionName } from './actions';

export interface CreateConnectionContextType {
  createConnectionState: CreateConnectionStateType;
  dispatchCreateConnectionState: React.Dispatch<CreateConnectionsAction>;
}

export interface CreateConnectionStateType {
  defaultInputConnectionFormState: InputConnectionFormFieldStateType;
  createdERPConnectionDetails: CreatedERPConnectionDetailsProp;
  erpContent: {
    [key: string]: string;
  };
}

export interface CreatedERPConnectionDetailsProp {
  workspaceId?: string;
  erpInstanceId?: string;
  erpType?: string;
  erpSubType?: string;
  erpName?: string;
}

export interface InputConnectionFormFieldStateType {
  fieldData: FormBuilderFieldDataType[];
}

interface UpdateInputConnectionMandatoryForm {
  type: CreateConnectionActionName.UPDATE_INPUT_DETAILS_MANDATORY_FORM;
  payload: {
    [key: string]: string | Map<string, boolean>;
  };
}

interface UpdateERPContent {
  type: CreateConnectionActionName.UPDATE_ERP_CONTENT;
  erpContent: CreateConnectionStateType['erpContent'];
}

interface UpdateERPConnectionDetails {
  type: CreateConnectionActionName.UPDATE_ERP_CONNECTION_DETAILS;
  defaultInputConnectionFormState: CreateConnectionStateType['defaultInputConnectionFormState'];
}

interface UpdateCreatedERPConnectionDetails {
  type: CreateConnectionActionName.UPDATE_CREATED_ERP_CONNECTION_DETAILS;
  createdERPConnectionDetails: CreateConnectionStateType['createdERPConnectionDetails'];
}

export type CreateConnectionsAction =
  | UpdateInputConnectionMandatoryForm
  | UpdateERPContent
  | UpdateERPConnectionDetails
  | UpdateCreatedERPConnectionDetails;
