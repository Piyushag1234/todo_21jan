import { GenerateRlsTokenResponse } from '@/clients/one-integration-api';

// types
import { ConnectionsRowData } from '@/one-integration/ui-components/ConnectionSettings/types';

export interface ActivityLogsStore {
  rlsTokenData: GenerateRlsTokenResponse | null;
  isFetchingRlsToken: boolean;
  remountActivityLogsTable: number;
  isCreateActivityModalOpen: boolean;
  ingestionTemplates: string[];
  integrationConnectionTableData: ConnectionsRowData[] | [];

  // state setters
  setRlsTokenData: (updatedRlsTokenData: GenerateRlsTokenResponse) => void;
  setRemountActivityLogsTable: () => void;
  setIsCreateActivityModalOpen: (isOpen: boolean) => void;
  setIngestionTemplates: (templates: string[]) => void;
  setIntegrationConnectionTableData: (data: ConnectionsRowData[] | []) => void;
}
