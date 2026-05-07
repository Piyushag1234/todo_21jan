import { useMemo } from 'react';
import { useGetMappingOptions } from '@/queries/businessMappingController';

export interface FieldOption {
  label: string;
  value: string;
}

export const useFieldOptions = () => {
  const { data, isLoading, error } = useGetMappingOptions('GL');

  const { fields, labelMap } = useMemo(() => {
    const opts = data ?? [];
    const fieldList: FieldOption[] = opts
      .filter((o) => o.columnName)
      .map((o) => ({ label: o.headerName || o.columnName!, value: o.columnName! }));
    const map: Record<string, string> = {};
    fieldList.forEach((f) => {
      map[f.value] = f.label;
    });
    return { fields: fieldList, labelMap: map };
  }, [data]);

  return { fields, labelMap, isLoading, error };
};
