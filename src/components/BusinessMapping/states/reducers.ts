import { BusinessMappingActionNames } from './actions';
import { BusinessMappingActionType, BusinessMappingStateType } from './types';

export const initialBusinessMappingState: BusinessMappingStateType = {
  allData: [],
  filteredData: [],
  searchText: '',
  loading: false,
  submitting: false,
  error: null,
  editState: {
    isOpen: false,
    record: null,
  },
};

export const businessMappingReducer = (
  state: BusinessMappingStateType,
  action: BusinessMappingActionType
): BusinessMappingStateType => {
  switch (action.type) {
    case BusinessMappingActionNames.UPDATE_ALL_DATA:
      return {
        ...state,
        allData: action.allData,
      };
    case BusinessMappingActionNames.UPDATE_FILTERED_DATA:
      return {
        ...state,
        filteredData: action.filteredData,
      };
    case BusinessMappingActionNames.UPDATE_SEARCH_TEXT:
      return {
        ...state,
        searchText: action.searchText,
      };
    case BusinessMappingActionNames.UPDATE_LOADING:
      return {
        ...state,
        loading: action.loading,
      };
    case BusinessMappingActionNames.UPDATE_EDIT_STATE:
      return {
        ...state,
        editState: action.editState,
      };
    case BusinessMappingActionNames.UPDATE_SUBMITTING:
      return {
        ...state,
        submitting: action.submitting,
      };
    case BusinessMappingActionNames.UPDATE_ERROR:
      return {
        ...state,
        error: action.error,
      };
    default:
      return state;
  }
};
