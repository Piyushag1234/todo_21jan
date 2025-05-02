// constants
import { CreateConnectionActionName } from './actions';
// types
import { CreateConnectionStateType, CreateConnectionsAction } from './types';

export const initialCreateConnectionState: CreateConnectionStateType = {
  defaultInputConnectionFormState: {
    fieldData: [
      {
        id: 'name',
        value: '',
      },
    ],
  },
  createdERPConnectionDetails: {},
  erpContent: {},
};

export const reducerCreateConnection = (
  state: CreateConnectionStateType,
  action: CreateConnectionsAction,
): CreateConnectionStateType => {
  switch (action.type) {
    case CreateConnectionActionName.UPDATE_ERP_CONTENT:
      return {
        ...state,
        erpContent: action.erpContent,
      };
    case CreateConnectionActionName.UPDATE_ERP_CONNECTION_DETAILS:
      return {
        ...state,
        defaultInputConnectionFormState: action.defaultInputConnectionFormState,
      };
    case CreateConnectionActionName.UPDATE_CREATED_ERP_CONNECTION_DETAILS:
      return {
        ...state,
        createdERPConnectionDetails: action.createdERPConnectionDetails,
      };
    default:
      return {
        ...state,
      };
  }
};
