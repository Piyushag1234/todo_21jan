import { create } from 'zustand';
import { BusinessMappingStore } from './types';

const useBusinessMappingStore = create<BusinessMappingStore>((set) => ({
  allData: [],
  filteredData: [],
  searchText: '',
  loading: false,
  submitting: false,
  error: null,
  editState: { isOpen: false, record: null },

  setAllData: (allData) => set({ allData }),
  setFilteredData: (filteredData) => set({ filteredData }),
  setSearchText: (searchText) => set({ searchText }),
  setLoading: (loading) => set({ loading }),
  setSubmitting: (submitting) => set({ submitting }),
  setError: (error) => set({ error }),
  setEditState: (editState) => set({ editState }),
}));

export default useBusinessMappingStore;
