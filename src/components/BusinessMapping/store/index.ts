import { create } from 'zustand';
import { BusinessMappingStore } from './types';
import { filterHierarchyData } from '../config/utils';

const useBusinessMappingStore = create<BusinessMappingStore>((set) => ({
  allData: [],
  searchText: '',
  editState: { isOpen: false, record: null },

  setAllData: (allData) => set({ allData }),
  setSearchText: (searchText) => set({ searchText }),
  setEditState: (editState) => set({ editState }),
}));

export const useFilteredData = () =>
  useBusinessMappingStore((state) => filterHierarchyData(state.allData, state.searchText));

export default useBusinessMappingStore;
