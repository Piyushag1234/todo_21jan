import { DataQualityActionName } from './actions';

export interface HistoryPushCbProps {
  path?: string;
  query?: Record<string, string>;
}
export interface DataQualityContextType {
  dataQualityState: DataQualityStateType;
  dispatchDataQualityState: React.Dispatch<DataQualityActionType>;
  historyPushCb: (prop: HistoryPushCbProps) => void;
  xWorkspaceId: string;
  xErpInstanceId: string;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

export interface DataQualityStateType {
  stepName: DataQualityStepENum;
  postingPeriod: string[];
  enqueueStatusRequestId: string;
  offsetList?: OffsetDropDownOptions[];
}

export interface OffsetDropDownOptions {
  title?: string;
  offsetInMinutes?: number;
}

export enum DataQualityStepENum {
  CHECK_DATA_QUALITY = 'CHECK_DATA_QUALITY',
}

interface UpdatePostingPeriod {
  type: DataQualityActionName.UPDATE_POSTING_PERIOD;
  postingPeriod: DataQualityStateType['postingPeriod'];
}

interface UpdateCommandId {
  type: DataQualityActionName.UPDATE_REQUEST_ID;
  enqueueStatusRequestId: DataQualityStateType['enqueueStatusRequestId'];
}

interface UpdateOffsetList {
  type: DataQualityActionName.UPDATE_OFFSET_LIST;
  offsetList: DataQualityStateType['offsetList'];
}

export type DataQualityActionType = UpdatePostingPeriod | UpdateCommandId | UpdateOffsetList;
