import { create } from 'zustand';

// types
import { GLReconConfigStore } from '@/components/GLReconConfig/store/types';
import { GenerateRlsTokenResponse } from '@/clients/one-integration-api';

const useGLReconConfigStore = create<GLReconConfigStore>((set) => ({
  // Initial state
  rlsTokenData: null,
  isFetchingRlsToken: false,
  isIngestionEnabled: false,
  isBulkUpdateDrawerOpen: false,
  selectedRows: [],
  activityId: null,
  activityStatus: null,
  initialFilters: [],
  remountDataBrowserKey: 0,

  // Actions
  setRlsTokenData: (updatedRlsTokenData: GenerateRlsTokenResponse) => {
    set({
      rlsTokenData: updatedRlsTokenData,
    });
  },
  setIsIngestionEnabled: (updatedIsIngestionEnabled: boolean) => {
    set({
      isIngestionEnabled: updatedIsIngestionEnabled,
    });
  },
  setIsBulkUpdateDrawerOpen: (updatedIsBulkUpdateModalOpen: boolean) => {
    set({
      isBulkUpdateDrawerOpen: updatedIsBulkUpdateModalOpen,
    });
  },
  setSelectedRows: (updatedSelectedRows: any[]) => {
    set({
      selectedRows: updatedSelectedRows,
    });
  },
  setActivityId: (updatedActivityId: string | null) => {
    set({
      activityId: updatedActivityId,
    });
  },
  setActivityStatus: (updatedActivityStatus: any) => {
    set({
      activityStatus: updatedActivityStatus,
    });
  },
  setInitialFilters: (updatedInitialFilters: any[]) => {
    set({
      initialFilters: updatedInitialFilters,
    });
  },
  setRemountDataBrowserKey: (updatedRemountDataBrowserKey: number) => {
    set({
      remountDataBrowserKey: updatedRemountDataBrowserKey,
    });
  },
}));

export default useGLReconConfigStore;
