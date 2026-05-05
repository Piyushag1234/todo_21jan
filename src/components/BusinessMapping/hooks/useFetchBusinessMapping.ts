import { useEffect } from 'react';
import { useGetBusinessMapping } from '@/queries/businessMappingController';
import useBusinessMappingStore from '../store';
import { flattenHierarchyData } from '../config/utils';

export const useFetchBusinessMapping = () => {
  const { setLoading, setError, setAllData, setFilteredData } = useBusinessMappingStore();

  const workspaceId = sessionStorage.getItem('workspaceId') ?? '';
  const orgId = sessionStorage.getItem('orgId') ?? '';

  const { data, isLoading, error } = useGetBusinessMapping(workspaceId, orgId);

  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading, setLoading]);

  useEffect(() => {
    if (data?.data) {
      const flattenedData = flattenHierarchyData(data.data);
      setAllData(flattenedData);
      setFilteredData(flattenedData);
    }
  }, [data, setAllData, setFilteredData]);

  useEffect(() => {
    setError(error instanceof Error ? error.message : null);
  }, [error, setError]);
};
