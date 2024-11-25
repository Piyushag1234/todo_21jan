import { PublicRlsControllerApi } from '@/clients/ingestion-iceberg-api';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
const BASE_URL = `${process.env.INGESTION_GL_ICEBERG_API}`;
export const PublicRlsControllerApiService = new PublicRlsControllerApi(undefined, BASE_URL, AxiosInstance);

import { Tenant } from '@/containers/ClearDataBrowser/components/tables/TableContainer/types';
import { useQuery } from '@tanstack/react-query';
import { TableType } from './types';

export const useGetPublicRlsToken = (
  xOrganisationId: string,
  xWorkspaceId: string,
  xTenantName: Tenant,
  tableType: Set<TableType>,
  enabled: boolean,
) => {
  return useQuery({
    queryKey: ['PublicRlsControllerApi', 'fetchRlsToken'],
    queryFn: () =>
      PublicRlsControllerApiService.fetchRlsToken('gl-iceberg', xWorkspaceId, xOrganisationId, xTenantName, tableType),
    refetchOnWindowFocus: false,
    enabled,
  });
};
