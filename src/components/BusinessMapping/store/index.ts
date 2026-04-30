import { create } from 'zustand';
import { BusinessMappingStore } from './types';
import { getBusinessMappingTableColumnConfig } from '../config/columnConfig';

const useBusinessMappingStore = create<BusinessMappingStore>((set) => ({
  allData: [],
  filteredData: [],
  searchText: '',
  loading: false,
  submitting: false,
  error: null,
  editState: { isOpen: false, record: null },
  columnConfig: getBusinessMappingTableColumnConfig(),

  setAllData: (allData) => set({ allData }),
  setFilteredData: (filteredData) => set({ filteredData }),
  setSearchText: (searchText) => set({ searchText }),
  setLoading: (loading) => set({ loading }),
  setSubmitting: (submitting) => set({ submitting }),
  setError: (error) => set({ error }),
  setEditState: (editState) => set({ editState }),
  setColumnConfig: (columnConfig) => set({ columnConfig }),
}));

export default useBusinessMappingStore;
