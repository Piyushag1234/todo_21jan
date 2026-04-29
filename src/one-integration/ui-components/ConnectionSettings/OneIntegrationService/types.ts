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

interface ApiResponse {
  status: number;
  success: boolean;
  message: string;
  result: unknown;
  error: unknown;
}
