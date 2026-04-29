import { useCallback, useState } from 'react';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { useBusinessMappingContext } from '../states';
import { BusinessMappingActionNames } from '../states/actions';
import { API_BASE_URL, COMMON_HEADERS } from '../config/in/constants';
import { flattenHierarchyData, filterHierarchyData } from '../config/in/utils';

export const useFetchBusinessMapping = () => {
  const { dispatchBusinessMappingState } = useBusinessMappingContext();
  const [loading, setLoading] = useState(false);

  const fetchBusinessMapping = useCallback(async () => {
    try {
      setLoading(true);
      dispatchBusinessMappingState({
        type: BusinessMappingActionNames.UPDATE_LOADING,
        loading: true,
      });
      dispatchBusinessMappingState({
        type: BusinessMappingActionNames.UPDATE_ERROR,
        error: null,
      });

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

      dispatchBusinessMappingState({
        type: BusinessMappingActionNames.UPDATE_ALL_DATA,
        allData: flattenedData,
      });

      dispatchBusinessMappingState({
        type: BusinessMappingActionNames.UPDATE_FILTERED_DATA,
        filteredData,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch business hierarchy data';
      dispatchBusinessMappingState({
        type: BusinessMappingActionNames.UPDATE_ERROR,
        error: errorMessage,
      });
      console.error('Error fetching business hierarchy:', err);
    } finally {
      setLoading(false);
      dispatchBusinessMappingState({
        type: BusinessMappingActionNames.UPDATE_LOADING,
        loading: false,
      });
    }
  }, [dispatchBusinessMappingState]);

  return { fetchBusinessMapping, loading };
};
