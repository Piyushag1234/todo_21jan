// utils
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
import { FieldConfigScopeEnum } from './types';

export const getDataViewPreFilters = (
  filters: {
    key: string;
    type: string;
    op: string;
    value: string;
    logicalOp: string;
  }[],
): unknown[] => {
  const tableFilters = filters
    .filter((filter) => !!filter?.value)
    .map((filter) => {
      return ClearDataBrowserUtils?.createFilterConfig(
        filter.key,
        filter.type,
        filter.op,
        filter.value,
        filter.logicalOp,
      );
    });
  return tableFilters;
};

export const getColumnScope = (fieldConfig: any): FieldConfigScopeEnum => {
  return fieldConfig?.scope ?? FieldConfigScopeEnum.All;
};

export const isColumnDataNeeded = (fieldConfig: any): boolean => {
  const FilterableColumnScopes = [FieldConfigScopeEnum.All, FieldConfigScopeEnum.View, FieldConfigScopeEnum.Select];
  return FilterableColumnScopes.includes(getColumnScope(fieldConfig));
};

export const getQueryFieldsFromTableConfig = (columnConfigs: any[]) => {
  return columnConfigs
    .filter((fieldConfig) => isColumnDataNeeded(fieldConfig))
    .map((fieldConfig) => fieldConfig.column);
};
