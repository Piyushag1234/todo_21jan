import { useQuery } from '@tanstack/react-query';
import { ExecuteV2ControllerApi, SelectQueryRequest } from 'clients/data-browser-api';
import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { apiMetricsTrackerAxiosInstance } from 'utils/apiMetrics/apiMetricsAxiosInstance';

const BASE_CLEAR_DATA_BROWSER_URL = `/api/clear/data-browser`;
export const executeV2Api = new ExecuteV2ControllerApi(
  undefined,
  BASE_CLEAR_DATA_BROWSER_URL,
  apiMetricsTrackerAxiosInstance,
);

export function useFetchData(
  xOrganisationId: string,
  xWorkspaceId: string,
  xTenantName: Tenant,
  queryReq: SelectQueryRequest,
  rlsToken: string,
  isEnabled: boolean,
  // options: { onSuccess: (data: DocSequenceResponse) => void; screenName?: string },
) {
  const headers = rlsToken
    ? {
        headers: {
          'x-rls-token': rlsToken,
        },
      }
    : undefined;
  return useQuery(
    ['getSummary', xOrganisationId, xWorkspaceId, xTenantName, rlsToken, JSON.stringify(queryReq)],
    () => executeV2Api.fetch(xOrganisationId, xWorkspaceId, xTenantName, queryReq,undefined ,headers),
    {
      refetchOnWindowFocus: false,
      enabled: isEnabled,
    },
  );
}
