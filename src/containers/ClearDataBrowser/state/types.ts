import { SortingState } from '@tanstack/react-table';
import { FilterInterface } from 'components/Filter/types';
import { FieldColumnConfig } from 'containers/ClearDataBrowser/utils/tableConfigUtils';
import { TableActions } from './actions';
import { RowData } from '../components/tables/VirtualTable/types';

export interface TableStateTypes {
  tableData: any;
  tableColumns: any[];
  tableFilter?: FilterInterface[];
  tableSort: SortingState;
  tableDataSource: string;
  columnConfig: { [key: string]: FieldColumnConfig };
  aggregateTableQuery: any;
  selectedRows: Array<RowData>;
  allRowsSelected: boolean;
}

interface UpdateTableData {
  type: 'UPDATE_TABLE_DATA';
  data: any;
}

interface UpdateTableColumns {
  type: 'UPDATE_TABLE_COLUMNS';
  columns: any[];
}

interface UpdateColumnConfig {
  type: TableActions.UPDATE_COLUMN_CONFIG;
  columnConfig: { [key: string]: FieldColumnConfig };
}

interface UpdateTableFilter {
  tableFilter: FilterInterface[] | undefined;
  type: TableActions.UPDATE_TABLE_FILTER;
}
interface UpdateSortState {
  type: TableActions.UPDATE_SORT_STATE;
  tableSort: SortingState;
}

interface UpdateAggregateTableQuery {
  type: TableActions.UPDATE_AGGREGATE_TABLE_QUERY;
  aggregateTableQuery: any;
}

interface UpdateSelectedRows {
  type: TableActions.UPDATE_SELECTED_ROWS;
  selectedRows: Array<RowData>;
}

interface ToggleAllRowsSelected {
  type: TableActions.TOGGLE_ALL_ROWS_SELECTED;
  allRowsSelected: boolean;
}

export type Actions =
  | UpdateColumnConfig
  | UpdateTableData
  | UpdateTableColumns
  | UpdateTableFilter
  | UpdateSortState
  | UpdateSelectedRows
  | ToggleAllRowsSelected
  | UpdateAggregateTableQuery;
