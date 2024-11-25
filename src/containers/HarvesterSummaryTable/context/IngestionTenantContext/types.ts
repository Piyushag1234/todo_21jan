import { ResponseTenantProductResponse } from 'clients/ingestion-config-service/models/response-tenant-product-response';
import { TenantProductResponseTenantTypeEnum } from 'clients/ingestion-config-service/models/tenant-product-response';

export interface IngestionTenantContextProps {
  tenant: TenantProductResponseTenantTypeEnum;
  children: React.ReactElement;
}

export interface IngestionTenantState {
  tenant: TenantProductResponseTenantTypeEnum;
  fetchingTenantConfig: boolean;
  tenantConfig: ResponseTenantProductResponse;
}
