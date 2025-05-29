import { PublicRlsControllerApi, PublicRlsControllerV2Api, RlsVariablesRequest } from '@/clients/ingestion-iceberg-api';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
const BASE_URL = `${process.env.INGESTION_GL_ICEBERG_API}`;
export const PublicRlsControllerApiService = new PublicRlsControllerApi(undefined, BASE_URL, AxiosInstance);
export const PublicRlsControllerApiServiceV2 = new PublicRlsControllerV2Api(undefined, BASE_URL, AxiosInstance);

import { useQuery } from '@tanstack/react-query';
import { NodeType, TableType, Tenant } from './types';

export const useGetPublicRlsToken = (
  xOrganisationId: string,
  xWorkspaceId: string,
  xTenantName: Tenant,
  tableType: Set<TableType>,
  enabled: boolean,
  xClearNodeType?: NodeType,
  xClearNodeId?: string,
) => {
  return useQuery({
    queryKey: ['PublicRlsControllerApi', 'fetchRlsToken', tableType, xClearNodeType, xClearNodeId],
    queryFn: () =>
      PublicRlsControllerApiService.fetchRlsToken1(
        'gl-iceberg',
        xWorkspaceId,
        xOrganisationId,
        xTenantName,
        '',
        tableType,
        xClearNodeType,
        xClearNodeId,
      ),
    refetchOnWindowFocus: false,
    enabled,
  });
};

export const useGetPublicRlsTokenV2 = (
  xOrganisationId: string,
  xWorkspaceId: string,
  xTenantName: Tenant,
  tableType: Set<TableType>,
  enabled: boolean,
  returnPeriods: string[],
  xClearNodeType?: NodeType,
  xClearNodeId?: string,
) => {
  const rlsVariablesRequestPayload: RlsVariablesRequest = {
    rlsVariables: { RETURN_PERIOD: returnPeriods },
  };
  return useQuery({
    queryKey: ['PublicRlsControllerApi', 'fetchRlsToken', tableType, xClearNodeType, xClearNodeId, returnPeriods],
    queryFn: () =>
      PublicRlsControllerApiServiceV2.fetchRlsToken(
        'gl-iceberg',
        xWorkspaceId,
        xOrganisationId,
        xTenantName,
        '', // xBusinessId
        tableType,
        xClearNodeType,
        xClearNodeId,
        rlsVariablesRequestPayload,
      ),
    refetchOnWindowFocus: false,
    enabled,
  });
};
