import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { IngestionSheetLevelConfig } from 'clients/ingestion-config-service/models/ingestion-sheet-level-config';
import { ResponseTenantProductResponse } from 'clients/ingestion-config-service/models/response-tenant-product-response';
import { ViewColumnOptions } from 'clients/ingestion-config-service/models/view-column-options';
import get from 'lodash/get';

export const getSheetLevelConfigs = (
  tenantConfig: ResponseTenantProductResponse,
  templateType: DocumentFilterDTOTemplateTypeEnum,
  sheetName?: string,
): IngestionSheetLevelConfig | undefined => {
  const ingestionSheetConfigs = tenantConfig?.payload?.templateConfigMap?.[templateType]?.ingestionSheetLevelConfigs;
  const firstSheetName = Object.keys(ingestionSheetConfigs || {})?.[0];

  return ingestionSheetConfigs?.[sheetName || firstSheetName];
};

export const getIngestionSheetConfigs = (
  templateType: DocumentFilterDTOTemplateTypeEnum,
  tenantConfig?: ResponseTenantProductResponse,
): { [key: string]: IngestionSheetLevelConfig } | undefined => {
  return tenantConfig?.payload?.templateConfigMap?.[templateType]?.ingestionSheetLevelConfigs;
};

export const getViewSummaryOptions = (ingestionSheetLevelConfig?: IngestionSheetLevelConfig): ViewColumnOptions[] => {
  return get(ingestionSheetLevelConfig, 'viewSummaryOptions', []) || [];
};
