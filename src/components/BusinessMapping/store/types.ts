import { EditState, TableRowData } from '../types';

export interface BusinessMappingStore {
  allData: TableRowData[];
  searchText: string;
  editState: EditState;

  setAllData: (allData: TableRowData[]) => void;
  setSearchText: (searchText: string) => void;
  setEditState: (editState: EditState) => void;
}
