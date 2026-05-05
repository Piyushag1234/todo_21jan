import { AxiosInstance, AxiosRequestConfig } from 'axios';

export interface OneIntegrationServiceProps {
  baseUrl?: string;
  axiosInstance?: AxiosInstance;
  config?: AxiosRequestConfig;
}
export interface GetConnectionsResponse extends ApiResponse {
  result: Array<ConnectionConfigProps>;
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

export interface IntegrationProps {
  id?: string;
  erpInstanceId?: string;
  workspaceId?: string;
  integrationName?: string;
  description?: string;
  priority?: number;
  scheduleType?: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
  failureEmailSent?: boolean;
  active?: boolean;
}

export interface GetIntegrationsResponse extends ApiResponse {
  result: Array<IntegrationProps>;
}

export interface NestedIntegrationProps {
  integrationId?: string;
  integrationName?: string;
  description?: string;
  isActive?: boolean;
  priority?: number;
  scheduleType?: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
  failureEmailSent?: boolean;
  limitEnabled?: boolean;
}

export interface ConnectionWithIntegrationsProps extends ConnectionConfigProps {
  pingConnectionEstablished?: boolean;
  lastConnectionTimestamp?: string;
  erpSubType?: string;
  connectionDetails?: any;
  parallelJobsSupported?: number;
  ingestionTemplates?: string[];
  enabledAlerts?: any;
  integrations?: NestedIntegrationProps[];
}

export interface GetConnectionsWithIntegrationsResponse extends ApiResponse {
  result: Array<ConnectionWithIntegrationsProps>;
}

interface ApiResponse {
  status: number;
  success: boolean;
  message: string;
  result: unknown;
  error: unknown;
}
