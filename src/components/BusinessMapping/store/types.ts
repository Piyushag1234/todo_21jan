import { EditState, TableRowData } from '../types';

export interface BusinessMappingStore {
  allData: TableRowData[];
  filteredData: TableRowData[];
  searchText: string;
  loading: boolean;
  submitting: boolean;
  error: string | null;
  editState: EditState;

  setAllData: (allData: TableRowData[]) => void;
  setFilteredData: (filteredData: TableRowData[]) => void;
  setSearchText: (searchText: string) => void;
  setLoading: (loading: boolean) => void;
  setSubmitting: (submitting: boolean) => void;
  setError: (error: string | null) => void;
  setEditState: (editState: EditState) => void;
}
