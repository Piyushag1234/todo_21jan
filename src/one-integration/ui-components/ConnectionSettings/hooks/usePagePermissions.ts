import { useState, useEffect, useCallback } from 'react';
import { PagePermissionsControllerApi } from '@/clients/ct-orchestrator-api/api/page-permissions-controller-api';
import { AxiosInstance } from 'axios';

interface UsePagePermissionsProps {
  axiosInstance: AxiosInstance | undefined;
  workspaceId: string | undefined;
  organisationId: string | undefined;
  pageId: string;
  isSuperAdmin?: boolean;
}

export const usePagePermissions = ({
  axiosInstance,
  workspaceId,
  organisationId,
  pageId,
  isSuperAdmin = false,
}: UsePagePermissionsProps) => {
  const [hasPermission, setHasPermission] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const checkPagePermissions = useCallback(async () => {
    try {
      setIsLoading(true);
      if (!workspaceId || !organisationId || !axiosInstance) {
        setHasPermission(false);
        return;
      }

      const pagePermissionsApi = new PagePermissionsControllerApi(undefined, undefined, axiosInstance);

      const userExternalId = localStorage.getItem('userExternalId') || '';

      const response = await pagePermissionsApi.getPagePermissionConfigs(
        workspaceId,
        organisationId,
        pageId,
        userExternalId,
        undefined,
        document.cookie,
      );

      const pagePermissions = response.data;
      const hasAccess = pagePermissions?.uam?.['page_access']?.some((permission) => permission.allowed) || false;

      setHasPermission(hasAccess || isSuperAdmin);
    } catch (error) {
      setHasPermission(isSuperAdmin);
    } finally {
      setIsLoading(false);
    }
  }, [workspaceId, organisationId, pageId, axiosInstance, isSuperAdmin]);

  useEffect(() => {
    checkPagePermissions();
  }, [checkPagePermissions]);

  return {
    hasPermission,
    isLoading,
    checkPagePermissions,
  };
};
