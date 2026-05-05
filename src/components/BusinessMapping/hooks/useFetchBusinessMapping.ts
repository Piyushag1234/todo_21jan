import { useEffect } from 'react';
import { useGetBusinessMapping } from '@/queries/businessMappingController';
import useBusinessMappingStore from '../store';
import { flattenHierarchyData } from '../config/utils';

export const useFetchBusinessMapping = () => {
  const { setAllData } = useBusinessMappingStore();

  const workspaceId = sessionStorage.getItem('workspaceId') ?? '';
  const orgId = sessionStorage.getItem('orgId') ?? '';

  const { data, isLoading, error } = useGetBusinessMapping(workspaceId, orgId);

  useEffect(() => {
    if (data?.data) {
      setAllData(flattenHierarchyData(data.data));
    }
  }, [data, setAllData]);

  return { isLoading, error };
};
