import { AxiosInstance, AxiosPromise } from 'axios';
import axiosInstance from 'enterprise-shell-remote/AxiosInstance';

import { PublicTenantConfigControllerApi } from 'clients/ingestion-config-service/api/public-tenant-config-controller-api';
import { ResponseListTenantProductResponse } from 'clients/ingestion-config-service/models/response-list-tenant-product-response';
import { ResponseTenantProductResponse } from 'clients/ingestion-config-service/models/response-tenant-product-response';
import { TenantProductResponseTenantTypeEnum } from 'clients/ingestion-config-service/models/tenant-product-response';
import { API_BASE_PATHS } from 'services/constants';

export interface GetTenantsConfigRequestType {
  orgUnitId: string;
  userId: string;
  tenants: TenantProductResponseTenantTypeEnum[];
  workspaceId?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options?: any;
}

export interface GetTenantConfigRequestType {
  orgUnitId: string;
  userId: string;
  tenant: TenantProductResponseTenantTypeEnum;
  nodeType?: string;
  nodeId?: string;
  workspaceId?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options?: any;
}

class PublicTenantConfigApiController {
  public PublicTenantConfigApiServiceController: PublicTenantConfigControllerApi;
  constructor(axiosInstance: AxiosInstance) {
    this.PublicTenantConfigApiServiceController = new PublicTenantConfigControllerApi(
      undefined,
      API_BASE_PATHS['INGESTION_CONFIG'],
      axiosInstance,
    );
  }
}

export class PublicTenantConfigApiService extends PublicTenantConfigApiController {
  constructor(axiosInstance: AxiosInstance) {
    super(axiosInstance);
  }

  public getTenantsConfig = ({
    orgUnitId,
    userId,
    tenants,
    workspaceId,
    options,
  }: GetTenantsConfigRequestType): AxiosPromise<ResponseListTenantProductResponse> => {
    return this.PublicTenantConfigApiServiceController.getTenantsConfigurations(
      orgUnitId,
      userId,
      tenants,
      workspaceId,
      options,
    );
  };

  public getTenantConfig = ({
    orgUnitId,
    userId,
    tenant,
    nodeId,
    nodeType,
    workspaceId,
    options,
  }: GetTenantConfigRequestType): AxiosPromise<ResponseTenantProductResponse> => {
    return this.PublicTenantConfigApiServiceController.getTenantConfigurations(
      orgUnitId,
      userId,
      tenant,
      nodeType,
      nodeId,
      workspaceId,
      options,
    );
  };
}

export const PublicTenantConfigApiServiceInstance = new PublicTenantConfigApiService(axiosInstance);
