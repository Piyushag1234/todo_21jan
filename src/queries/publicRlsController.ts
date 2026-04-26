import { PublicRlsControllerApi } from '@/clients/ingestion-iceberg-api';
import { PublicRlsControllerV2Api } from '@/clients/ingestion-config-service';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { API_BASE_PATHS } from '@/services/constants';

const BASE_URL = `${process.env.INGESTION_GL_ICEBERG_API}`;
export const PublicRlsControllerApiService = new PublicRlsControllerApi(undefined, BASE_URL, AxiosInstance);
export const PublicRlsControllerV2ApiService = new PublicRlsControllerV2Api(
  undefined,
  API_BASE_PATHS.INGESTION_CONFIG,
  AxiosInstance,
);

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
  xCleartaxProduct?: string,
) => {
  return useQuery({
    queryKey: ['PublicRlsControllerApi', 'fetchRlsToken', tableType, xClearNodeType, xClearNodeId],
    queryFn: () =>
      PublicRlsControllerApiService.fetchRlsToken(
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
  xCleartaxTenant: string,
  xCleartaxProduct: string,
  tableDataTypes: Set<TableType>,
  enabled: boolean,
  xClearNodeType?: NodeType,
  xClearNodeId?: string,
) => {
  return useQuery({
    queryKey: ['PublicRlsControllerV2Api', 'fetchRlsTokenV2', tableDataTypes, xClearNodeType, xClearNodeId],
    queryFn: () =>
      PublicRlsControllerV2ApiService.fetchRlsTokenV2(
        xWorkspaceId,
        xOrganisationId,
        xCleartaxTenant,
        xCleartaxProduct,
        { tableDataTypes: tableDataTypes as any },
        xClearNodeType,
        xClearNodeId,
      ),
    refetchOnWindowFocus: false,
    enabled,
  });
};
