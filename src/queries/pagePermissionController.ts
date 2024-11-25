import { PagePermissionsControllerApi, PagePermissionsRequest } from 'clients/ct-orchestrator-api';
import { useQuery } from '@tanstack/react-query';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
const BASE_URL = `${process.env.ENTERPRISE_ORCHESTRATOR_API}`;
const pagePermissionsControllerApi = new PagePermissionsControllerApi(undefined, BASE_URL, AxiosInstance);

export const useGetPagePermissionConfigs = (
  workspaceId: string,
  organisationId: string,
  pageId: string,
  userExternalId: string,
  pagePermissionsRequest?: PagePermissionsRequest,
) => {
  return useQuery({
    queryKey: [
      'PagePermissionsControllerApi',
      'getPagePermissionConfigs',
      workspaceId,
      organisationId,
      pageId,
      userExternalId,
    ],
    queryFn: () =>
      pagePermissionsControllerApi.getPagePermissionConfigs(
        workspaceId,
        organisationId,
        pageId,
        userExternalId,
        undefined,
        undefined,
        pagePermissionsRequest,
      ),
    enabled: Boolean(pagePermissionsRequest?.scopeIds?.length),
  });
};
