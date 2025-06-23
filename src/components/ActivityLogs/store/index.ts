import { create } from 'zustand';

// types
import { ActivityLogsStore } from '@/components/ActivityLogs/store/types';
import { GenerateRlsTokenResponse } from '@/clients/one-integration-api';

const useActivityLogsStore = create<ActivityLogsStore>((set) => ({
  // Initial state
  rlsTokenData: null,
  isFetchingRlsToken: false,
  remountActivityLogsTable: 0,
  isCreateActivityModalOpen: false,
  ingestionTemplates: [],
  
  // Actions
  setRlsTokenData: (updatedRlsTokenData: GenerateRlsTokenResponse) => {
    set({
      rlsTokenData: updatedRlsTokenData,
    });
  },
  setRemountActivityLogsTable: () => {
    set((state) => ({
      remountActivityLogsTable: state.remountActivityLogsTable + 1,
    }));
  },
  setIsCreateActivityModalOpen: (isOpen: boolean) => {
    set({
      isCreateActivityModalOpen: isOpen,
    });
  },
  setIngestionTemplates: (templates: string[]) => {
    set({
      ingestionTemplates: templates,
    });
  },
}));

export default useActivityLogsStore;
