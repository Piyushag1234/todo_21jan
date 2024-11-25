import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ExportControllerApi, SelectQueryRequest } from 'clients/data-browser-api';
import { apiMetricsTrackerAxiosInstance } from 'utils/apiMetrics/apiMetricsAxiosInstance';

import { Tenant } from '../components/tables/TableContainer/types';
import { EXPORT_QUERY_KEY } from './queryKeys';
const BASE_CLEAR_DATA_BROWSER_URL = `/api/clear/data-browser`;
export const exportController = new ExportControllerApi(
  undefined,
  BASE_CLEAR_DATA_BROWSER_URL,
  apiMetricsTrackerAxiosInstance,
);

export const useExport = (
  xOrganisationId: string,
  xWorkspaceId: string,
  xTenantName: Tenant,
  queryReq: SelectQueryRequest,
  rlsToken: string,
  isEnabled: boolean,
  // options: { onSuccess: (data: DocSequenceResponse) => void; screenName?: string },
): UseQueryResult<string, unknown> => {
  const headers = rlsToken
    ? {
        headers: {
          'x-rls-token': rlsToken,
        },
      }
    : undefined;
  return useQuery({
    queryKey: [EXPORT_QUERY_KEY, xOrganisationId, xWorkspaceId, xTenantName, rlsToken, JSON.stringify(queryReq)],
    queryFn: () => exportController.exportV3(xOrganisationId, xWorkspaceId, xTenantName, queryReq, headers),
    refetchOnWindowFocus: false,
    enabled: false,
  });
};
