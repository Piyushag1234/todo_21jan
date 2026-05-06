import { useEffect } from 'react';
import { useGetBusinessMapping } from '@/queries/businessMappingController';
import useBusinessMappingStore from '../store';
import { flattenHierarchyData } from '../config/utils';

export const useFetchBusinessMapping = () => {
  const { setAllData } = useBusinessMappingStore();

  const { isLoading, error, data } = useGetBusinessMapping();

  useEffect(() => {
    if (data) setAllData(flattenHierarchyData(data));
  }, [data, setAllData]);

  return { isLoading, error };
};
