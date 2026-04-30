import { useCallback } from 'react';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import useBusinessMappingStore from '../store';
import { API_BASE_URL, COMMON_HEADERS } from '../config/constants';
import { flattenHierarchyData, filterHierarchyData } from '../config/utils';

export const useFetchBusinessMapping = () => {
  const { setLoading, setError, setAllData, setFilteredData } = useBusinessMappingStore();

  const fetchBusinessMapping = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const workspaceId = sessionStorage.getItem('workspaceId') ?? '';
      const orgId = sessionStorage.getItem('orgId') ?? '';

      const response = await AxiosInstance.get(API_BASE_URL, {
        headers: {
          ...COMMON_HEADERS,
          'x-clear-node-id': workspaceId,
          'x-cleartax-orgunit': orgId,
          'x-organisation-id': orgId,
          'x-workspace-id': workspaceId,
        },
      });

      const flattenedData = flattenHierarchyData(response.data);
      const filteredData = filterHierarchyData(flattenedData, '');

      setAllData(flattenedData);
      setFilteredData(filteredData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch business hierarchy data';
      setError(errorMessage);
      console.error('Error fetching business hierarchy:', err);
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setAllData, setFilteredData]);

  return { fetchBusinessMapping };
};
