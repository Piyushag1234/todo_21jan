// utils
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';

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
