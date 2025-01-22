import { GenerateRlsTokenResponse, useGenerateRlsTokenWrapper } from '@cleartax/clear-recon-ui-core';
import { UseQueryResult } from '@tanstack/react-query';
import { AxiosInstance, AxiosResponse } from 'axios';

export const GenerateRlsData = (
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
): UseQueryResult<AxiosResponse<GenerateRlsTokenResponse>, Error> => {
  return useGenerateRlsTokenWrapper(
    {
      tableType: new Set([tableType]),
      xCleartaxTenant: 'GL_STREAM',
      xMatchingTaskId: currentMatchingTaskId,
      xOrganisationId: orgId,
    },
    axiosInstance,
    {
      headers: {
        'x-recon-mode': 'GL_STREAM',
        'x-cleartax-product': 'GL_STREAM',
      },
    },
  );
};
