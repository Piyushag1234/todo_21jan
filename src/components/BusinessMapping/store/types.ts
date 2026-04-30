import { ColumnType } from 'antd/es/table';
import { EditState, TableRowData } from '../types';

export interface BusinessMappingStore {
  allData: TableRowData[];
  filteredData: TableRowData[];
  searchText: string;
  loading: boolean;
  submitting: boolean;
  error: string | null;
  editState: EditState;
  columnConfig: ColumnType<TableRowData>[];

  setAllData: (allData: TableRowData[]) => void;
  setFilteredData: (filteredData: TableRowData[]) => void;
  setSearchText: (searchText: string) => void;
  setLoading: (loading: boolean) => void;
  setSubmitting: (submitting: boolean) => void;
  setError: (error: string | null) => void;
  setEditState: (editState: EditState) => void;
  setColumnConfig: (columnConfig: ColumnType<TableRowData>[]) => void;
}
