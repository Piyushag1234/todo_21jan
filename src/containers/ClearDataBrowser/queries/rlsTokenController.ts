import { useQuery } from '@tanstack/react-query';
import {
  GenerateRLSTokenV2Request,
  GenerateRLSTokenV2RequestTableDataTypesEnum,
  PublicRlsTokenV2ControllerApi,
  RlsTokenV2ControllerApi,
} from 'clients/data-browser-api';
import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
const BASE_CLEAR_DATA_BROWSER_URL = `/api/clear/data-browser`;

export const rlsTokenControllerService = new PublicRlsTokenV2ControllerApi(
  undefined,
  BASE_CLEAR_DATA_BROWSER_URL,
  AxiosInstance,
);

export const useRlsToken = (
  xOrganisationId: string,
  xWorkspaceId: string,
  xTenantName: Tenant,
  dataType: GenerateRLSTokenV2RequestTableDataTypesEnum,
  enabled: boolean,
) => {
  const generateRLSTokenV2Request: GenerateRLSTokenV2Request = {
    tableDataTypes: [dataType] as any,
  };

  return useQuery({
    queryKey: ['getRlsToken', xOrganisationId, xWorkspaceId, xTenantName, dataType],
    queryFn: () =>
    rlsTokenControllerService.getPublicRlsToken(xOrganisationId, xWorkspaceId, xTenantName, generateRLSTokenV2Request),
    refetchOnWindowFocus: false,
    enabled: enabled,
  });
};
