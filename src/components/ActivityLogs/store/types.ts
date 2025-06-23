import { GenerateRlsTokenResponse } from '@/clients/one-integration-api';

export interface ActivityLogsStore {
  rlsTokenData: GenerateRlsTokenResponse | null;
  isFetchingRlsToken: boolean;
  remountActivityLogsTable: number;
  isCreateActivityModalOpen: boolean;
  ingestionTemplates: string[];

  // state setters
  setRlsTokenData: (updatedRlsTokenData: GenerateRlsTokenResponse) => void;
  setRemountActivityLogsTable: () => void;
  setIsCreateActivityModalOpen: (isOpen: boolean) => void;
  setIngestionTemplates: (templates: string[]) => void;
}
