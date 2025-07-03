import { create } from 'zustand';

// types
import { ActivityLogsStore } from '@/components/ActivityLogs/store/types';
import { GenerateRlsTokenResponse } from '@/clients/one-integration-api';
import { ConnectionsRowData } from '@/one-integration/ui-components/ConnectionSettings/types';

const useActivityLogsStore = create<ActivityLogsStore>((set) => ({
  // Initial state
  rlsTokenData: null,
  isFetchingRlsToken: false,
  remountActivityLogsTable: 0,
  isCreateActivityModalOpen: false,
  ingestionTemplates: [],
  integrationConnectionTableData: [],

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
  setIntegrationConnectionTableData: (data: ConnectionsRowData[] | []) => {
    set({
      integrationConnectionTableData: data,
    });
  },
}));

export default useActivityLogsStore;
