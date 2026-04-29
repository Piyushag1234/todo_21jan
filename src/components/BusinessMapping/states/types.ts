import { EditState, TableRowData } from '../types';
import { BusinessMappingActionNames } from './actions';
import { ColumnType } from 'antd/es/table';

export interface BusinessMappingStateType {
  allData: TableRowData[];
  filteredData: TableRowData[];
  searchText: string;
  loading: boolean;
  submitting: boolean;
  error: string | null;
  editState: EditState;
}

export interface UpdateAllDataAction {
  type: BusinessMappingActionNames.UPDATE_ALL_DATA;
  allData: TableRowData[];
}

export interface UpdateFilteredDataAction {
  type: BusinessMappingActionNames.UPDATE_FILTERED_DATA;
  filteredData: TableRowData[];
}

export interface UpdateSearchTextAction {
  type: BusinessMappingActionNames.UPDATE_SEARCH_TEXT;
  searchText: string;
}

export interface UpdateLoadingAction {
  type: BusinessMappingActionNames.UPDATE_LOADING;
  loading: boolean;
}

export interface UpdateEditStateAction {
  type: BusinessMappingActionNames.UPDATE_EDIT_STATE;
  editState: EditState;
}

export interface UpdateSubmittingAction {
  type: BusinessMappingActionNames.UPDATE_SUBMITTING;
  submitting: boolean;
}

export interface UpdateErrorAction {
  type: BusinessMappingActionNames.UPDATE_ERROR;
  error: string | null;
}

export type BusinessMappingActionType =
  | UpdateAllDataAction
  | UpdateFilteredDataAction
  | UpdateSearchTextAction
  | UpdateLoadingAction
  | UpdateEditStateAction
  | UpdateSubmittingAction
  | UpdateErrorAction;

export interface BusinessMappingContextValue {
  businessMappingState: BusinessMappingStateType;
  dispatchBusinessMappingState: React.Dispatch<BusinessMappingActionType>;
  columnConfig: ColumnType<TableRowData>[];
}
