import { GenerateRlsTokenResponse } from '@/clients/one-integration-api';

export interface GLReconConfigStore {
  rlsTokenData: GenerateRlsTokenResponse | null;
  isFetchingRlsToken: boolean;
  isIngestionEnabled: boolean;
  isBulkUpdateDrawerOpen: boolean;
  selectedRows: any[];
  activityId: string | null;
  activityStatus: any;
  initialFilters: any[];
  remountDataBrowserKey: number;

  // state setters
  setRlsTokenData: (updatedRlsTokenData: GenerateRlsTokenResponse) => void;
  setIsIngestionEnabled: (updatedIsIngestionEnabled: boolean) => void;
  setIsBulkUpdateDrawerOpen: (updatedIsBulkUpdateModalOpen: boolean) => void;
  setSelectedRows: (updatedSelectedRows: any[]) => void;
  setActivityId: (updatedActivityId: string | null) => void;
  setActivityStatus: (updatedActivityStatus: any) => void;
  setInitialFilters: (updatedInitialFilters: any[]) => void;
  setRemountDataBrowserKey: (updatedRemountDataBrowserKey: number) => void;
}
