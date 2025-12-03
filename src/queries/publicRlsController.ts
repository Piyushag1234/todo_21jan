import { PublicRlsControllerApi } from '@/clients/ingestion-iceberg-api';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
const BASE_URL = `${process.env.INGESTION_GL_ICEBERG_API}`;
export const PublicRlsControllerApiService = new PublicRlsControllerApi(undefined, BASE_URL, AxiosInstance);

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
    queryKey: ['PublicRlsControllerApi', 'fetchRlsToken', tableType, xClearNodeType, xClearNodeId, xCleartaxProduct],
    queryFn: () => {
      const options = xCleartaxProduct
        ? {
            headers: {
              'x-cleartax-product': xCleartaxProduct,
            },
          }
        : {};
      return PublicRlsControllerApiService.fetchRlsToken(
        'gl-iceberg',
        xWorkspaceId,
        xOrganisationId,
        xTenantName,
        '',
        tableType,
        xClearNodeType,
        xClearNodeId,
        options,
      );
    },
    refetchOnWindowFocus: false,
    enabled,
  });
};
