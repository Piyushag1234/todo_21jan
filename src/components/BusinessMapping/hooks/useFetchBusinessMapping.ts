import { useEffect } from 'react';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from '@/utils/common';
import { useGetBusinessMapping } from '@/queries/businessMappingController';
import useBusinessMappingStore from '../store';
import { flattenHierarchyData } from '../config/utils';

export const useFetchBusinessMapping = () => {
  const { setAllData } = useBusinessMappingStore();

  const workspaceId = getWorkspaceIdFromStorage();
  const orgId = getOrgIdFromStorage();

  const { data, isLoading, error } = useGetBusinessMapping(workspaceId, orgId);

  useEffect(() => {
    if (data) {
      setAllData(flattenHierarchyData(data));
    }
  }, [data, setAllData]);

  return { isLoading, error };
};
