import { DataQualityActionName } from './actions';
import { DataQualityActionType, DataQualityStateType, DataQualityStepENum } from './types';

export const initialDataQualityState: DataQualityStateType = {
  stepName: DataQualityStepENum.CHECK_DATA_QUALITY,
  postingPeriod: [],
  enqueueStatusRequestId: '',
};

export const dataQualityReducer = (
  state: DataQualityStateType,
  action: DataQualityActionType,
): DataQualityStateType => {
  switch (action.type) {
    case DataQualityActionName.UPDATE_POSTING_PERIOD:
      return {
        ...state,
        postingPeriod: action.postingPeriod,
      };
    case DataQualityActionName.UPDATE_REQUEST_ID:
      return {
        ...state,
        enqueueStatusRequestId: action.enqueueStatusRequestId,
      };
    case DataQualityActionName.UPDATE_OFFSET_LIST:
      return {
        ...state,
        offsetList: action.offsetList,
      };
    default:
      return state;
  }
};
