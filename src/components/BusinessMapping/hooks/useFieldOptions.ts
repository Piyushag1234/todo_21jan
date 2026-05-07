import { useMemo } from 'react';
import { useGetMappingOptions } from '@/queries/businessMappingController';
import { MappingColumnOption } from '@/clients/recon-ultimatum';

export interface FieldOption {
  label: string;
  value: string;
}

export const useFieldOptions = () => {
  const { data, isLoading, error } = useGetMappingOptions('GL');

  const { fields, labelMap } = useMemo(() => {
    const opts = data ?? [];
    const fieldList: FieldOption[] = opts
      .filter((o: MappingColumnOption) => o.columnName)
      .map((o: MappingColumnOption) => ({ label: o.headerName || o.columnName!, value: o.columnName! }));
    const map: Record<string, string> = {};
    fieldList.forEach((f) => {
      map[f.value] = f.label;
    });
    return { fields: fieldList, labelMap: map };
  }, [data]);

  return { fields, labelMap, isLoading, error };
};
