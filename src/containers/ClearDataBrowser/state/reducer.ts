// types
import { TableActions } from './actions';
import { Actions, TableStateTypes } from './types';

export const initialTableState: TableStateTypes = {
  tableData: {},
  tableColumns: [],
  tableFilter: [],
  tableSort: [],
  tableDataSource: '',
  columnConfig: {},
  aggregateTableQuery: {},
  selectedRows: [],
  allRowsSelected: false,
};

export const dataBrowserTableReducer = (state: TableStateTypes, action: Actions): TableStateTypes => {
  switch (action.type) {
    case TableActions.UPDATE_TABLE_DATA:
      return { ...state, tableData: action.data };
    case TableActions.UPDATE_TABLE_COLUMNS:
      return { ...state, tableColumns: action.columns };
    case TableActions.UPDATE_COLUMN_CONFIG:
      return { ...state, columnConfig: action.columnConfig };
    case TableActions.UPDATE_TABLE_FILTER:
      return { ...state, tableFilter: action.tableFilter };
    case TableActions.UPDATE_SORT_STATE:
      return { ...state, tableSort: action.tableSort };
    case TableActions.UPDATE_AGGREGATE_TABLE_QUERY:
      return { ...state, aggregateTableQuery: action.aggregateTableQuery };
    case TableActions.UPDATE_SELECTED_ROWS:
      return { ...state, selectedRows: action.selectedRows };
    case TableActions.TOGGLE_ALL_ROWS_SELECTED:
      return { ...state, allRowsSelected: action.allRowsSelected };
    default:
      return { ...state };
  }
};
