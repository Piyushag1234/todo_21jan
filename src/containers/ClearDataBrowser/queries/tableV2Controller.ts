import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TableV2ControllerApi, UITableConfigDataTypeEnum } from 'clients/data-browser-api';

import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { apiMetricsTrackerAxiosInstance } from 'utils/apiMetrics/apiMetricsAxiosInstance';
import { FILTER_QUERY_KEY, TABLE_CONFIG_QUERY_KEY } from './queryKeys';
const BASE_CLEAR_DATA_BROWSER_URL = `/api/clear/data-browser`;

const tableV2Api = new TableV2ControllerApi(undefined, BASE_CLEAR_DATA_BROWSER_URL, apiMetricsTrackerAxiosInstance);

export function useTableConfig(
  xOrganisationId: string,
  xWorkspaceId: string,
  xTenantName: Tenant,
  componentType: 'SUMMARY' | 'VIEW',
  dataType?: UITableConfigDataTypeEnum,
  idempotentKey?: string,
) {
  return useQuery({
    queryKey: [
      TABLE_CONFIG_QUERY_KEY,
      xOrganisationId,
      xWorkspaceId,
      xTenantName,
      dataType,
      componentType,
      idempotentKey,
    ],
    queryFn: () =>
      tableV2Api.getConfig(xOrganisationId, xWorkspaceId, xTenantName, componentType, dataType, idempotentKey),
    refetchOnWindowFocus: false,
    enabled: true,
  });
}

interface UseFilterConfigParams {
  xOrganisationId: string;
  xWorkspaceId: string;
  xTenantName: Tenant;
  dataType: UITableConfigDataTypeEnum;
  idempotentKey?: string;
}

export const useFilterConfig = ({
  xOrganisationId,
  xWorkspaceId,
  xTenantName,
  dataType,
  idempotentKey,
}: UseFilterConfigParams): UseQueryResult<any, unknown> => {
  return useQuery({
    queryKey: [FILTER_QUERY_KEY, xOrganisationId, xWorkspaceId, xTenantName, dataType, idempotentKey],
    queryFn: () => tableV2Api.getFilterConfig(xOrganisationId, xWorkspaceId, xTenantName, dataType, idempotentKey),
    refetchOnWindowFocus: false,
    enabled: true,
  });
};

export const useChartMetaData = (
  xOrganisationId: string,
  xWorkspaceId: string,
  xTenantName: Tenant,
  dataType?: UITableConfigDataTypeEnum,
  idempotentKey?: string,
): UseQueryResult<any, unknown> => {
  return useQuery({
    queryKey: ['tableV2Api', 'getChartConfig', xOrganisationId, xWorkspaceId, xTenantName, dataType, idempotentKey],
    queryFn: () => tableV2Api.getChartConfig(xOrganisationId, xWorkspaceId, xTenantName, dataType, idempotentKey),
    refetchOnWindowFocus: false,
    enabled: true,
  });
};
