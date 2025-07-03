import { TFunction } from '@cleartax/mint';

export interface ConnectionSettingsProps {
  isSuperAdmin: boolean;
  onError: (msg: string, errorDetails?: any) => void;
  onSuccess: (msg: string) => void;
  handleViewConnection: (connectionId: string) => void;
  handleViewLogs: (connectionId: string, index: number) => void;
  handleCreateConnection: (type?: string) => void;
  children?: React.ReactNode;
}

export interface ConnectionColumnConfigProps {
  handleSelectAll: () => void;
  isAllSelected: boolean;
  handleChange: (erpInstanceId: string) => void;
  handleViewConnection: (connectionId: string) => void;
  handleViewLogs: (connectionId: string, index: number) => void;
  t: TFunction<'connectionSettings'>;
}

export interface ConnectionConfigProps {
  workspaceId?: string;
  erpInstanceId?: string;
  erpType?: string;
  erpName?: string;
  connectedOn?: string;
  lastActivityDateTime?: string;
  connectionEstablished?: boolean;
}

export interface ConnectionsCardProps {
  title: string;
  subTitle: string;
  handleCreateConnection: () => void;
}

export interface ConnectionsFooterCardProps {
  title: string;
  subTitle?: string;
  children?: React.ReactNode;
}

export interface ConnectionsRowData extends ConnectionConfigProps {
  isChecked: boolean;
  ingestionTemplates: string[];
}
