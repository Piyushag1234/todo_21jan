import { FilterConfigTenantEnum } from '@/clients/data-browser-api';
import { AxiosInstance } from 'axios';

export enum RlsTokenHeaderKeys {
  xReconMode = 'x-recon-mode',
  xCleartaxProduct = 'x-cleartax-product',
}

export const createGenerateRlsTokenWrapperInput = (
  tableType:
    | 'GL'
    | 'SALES_LINE'
    | 'PURCHASE_LINE'
    | 'GL_VS_SR_MATCHING'
    | 'GL_VS_PR_MATCHING'
    | 'REV_GL_VS_SR_MATCHING'
    | 'EXP_GL_VS_PR_MATCHING'
    | 'GL_VS_TDP_MATCHING'
    | 'TABLE_4_GLOBAL'
    | 'TABLE_4_SNAPSHOT'
    | 'TDS_26AS'
    | 'TDS_TRL'
    | 'GOVT_GSTR1_DOCS'
    | 'GOVT_GSTR3B_SUMMARY'
    | 'TDS_26AS_VS_TRL_MATCHING_SUMMARY'
    | 'TDS_26AS_VS_TRL_MATCHING_DOCUMENT'
    | 'TDS_26AS_VS_TRL_DEDUCTOR'
    | 'MY_SALES'
    | 'MY_EINV_VS_SR'
    | 'MY_PURCHASE'
    | 'MY_EINV_VS_PR'
    | 'IMS_DOCUMENT',
  currentMatchingTaskId: string,
  orgId: string,
  axiosInstance: AxiosInstance,
) => {
  return {
    params: {
      tableType: new Set([tableType]),
      xCleartaxTenant: FilterConfigTenantEnum.GlStream,
      xMatchingTaskId: currentMatchingTaskId,
      xOrganisationId: orgId,
    },
    axiosInstance: axiosInstance,
    options: {
      headers: {
        'x-recon-mode': FilterConfigTenantEnum.GlStream,
        'x-cleartax-product': FilterConfigTenantEnum.GlStream,
      },
    },
  };
};

export enum IngestionProduct {
  GL_STREAM = 'GL_STREAM',
}

export const IngestionErrorTooltip =
  'Ingestion errors consists of all the failures while ingestion for maximum time period of last 3 months';
