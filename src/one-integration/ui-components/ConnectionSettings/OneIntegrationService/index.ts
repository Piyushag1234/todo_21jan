import axios, { AxiosInstance, AxiosPromise, AxiosRequestConfig } from 'axios';
import { GetConnectionsResponse, OneIntegrationServiceProps } from './types';

const axiosRequest = axios.create();

export class BaseService {
  protected axiosInstance: AxiosInstance;
  protected config: AxiosRequestConfig;
  constructor(axiosInstance?: AxiosInstance, config?: AxiosRequestConfig) {
    this.axiosInstance = axiosInstance || axiosRequest;
    this.config = config || {};
  }
}

export class OneIntegrationService extends BaseService {
  private baseUrl: string;
  constructor({ baseUrl, axiosInstance, config }: OneIntegrationServiceProps) {
    super(axiosInstance, config);
    this.baseUrl = baseUrl || '';
  }

  getConnections = (): AxiosPromise<GetConnectionsResponse> => {
    if (this.axiosInstance) {
      return this.axiosInstance.get('/api/one-integration/public/erp_connection/list', {
        ...this.config,
        baseURL: this.baseUrl,
      });
    }
    return axiosRequest.get('/api/one-integration/public/erp_connection/list', {
      ...this.config,
      baseURL: this.baseUrl,
    });
  };
}
