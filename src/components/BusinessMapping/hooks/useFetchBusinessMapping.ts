import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from '@/utils/common';
import { useGetBusinessMapping } from '@/queries/businessMappingController';
import useBusinessMappingStore from '../store';
import { flattenHierarchyData } from '../config/utils';

export const useFetchBusinessMapping = () => {
  const { setAllData } = useBusinessMappingStore();

  const workspaceId = getWorkspaceIdFromStorage();
  const orgId = getOrgIdFromStorage();

  const { isLoading, error } = useGetBusinessMapping(workspaceId, orgId, {
    onSuccess: (data) => setAllData(flattenHierarchyData(data)),
  });

  return { isLoading, error };
};
