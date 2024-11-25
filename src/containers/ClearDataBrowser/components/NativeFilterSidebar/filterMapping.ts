import { FilterTypes, FitlerStateType } from '@cleartax/mint';
import {
  getCheckboxFilter,
  getDateFilter,
  getDateRangeFilter,
  getMonthRangeFilter,
  getRadioFilter,
  getRangeFilter,
  getSearchFilter,
} from './filterFunctions';
import { ColumnSchema } from './types';
import { FilterInterface } from 'components/Filter/types';
import * as Sentry from '@sentry/react';

export const getFilterMapping = (filter: FitlerStateType, columnSchema?: ColumnSchema): FilterInterface[] => {
  const result: FilterInterface[] = [];

  Object.entries(filter).forEach(([identifier, filterObject]) => {
    const filterType = filterObject.filterType as FilterTypes;
    const columnType = columnSchema?.[identifier]?.columnDataType || undefined;

    let filterResult: FilterInterface[] = [];

    switch (filterType) {
      case FilterTypes.RADIO:
        filterResult = getRadioFilter(identifier, filterObject, columnType);
        break;
      case FilterTypes.CHECKBOX:
        filterResult = getCheckboxFilter(identifier, filterObject);
        break;
      case FilterTypes.SEARCH:
        filterResult = getSearchFilter(identifier, filterObject);
        break;
      case FilterTypes.RANGE:
        filterResult = getRangeFilter(identifier, filterObject);
        break;
      case FilterTypes.DATE_RANGE:
        filterResult = getDateRangeFilter(identifier, filterObject);
        break;
      case FilterTypes.MONTH_RANGE:
        filterResult = getMonthRangeFilter(identifier, filterObject, columnType);
        break;
      case FilterTypes.DATE:
        filterResult = getDateFilter(identifier, filterObject);
        break;
      default:
        Sentry.captureException(`Invalid filter type ${filterType}`);
    }

    result.push(...filterResult);
  });

  return result;
};
