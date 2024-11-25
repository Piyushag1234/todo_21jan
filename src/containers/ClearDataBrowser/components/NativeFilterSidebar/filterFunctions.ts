import { FilterObjectType } from '@cleartax/mint/lib/types/FilterSidebar/types';
import { FieldDataTypeEnum } from 'clients/data-browser-api';
import { FilterInterface } from 'components/Filter/types';
import { ComparisonOp } from 'containers/ClearDataBrowser/types/ComparisonOp';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';
import { createFilterConfig } from 'containers/ClearDataBrowser/utils/filterUtils';
import { generateMonthRange } from '@cleartax/clear-fe-util';

export const getRadioFilter = (columnName: string, filter: FilterObjectType, columnType: FieldDataTypeEnum = FieldDataTypeEnum.String): FilterInterface[] => {
  const filterValue = filter?.value;
  const radioFilterObject = [
    createFilterConfig(columnName, columnType, ComparisonOp.EQ, filterValue, LogicalOp.AND),
  ];

  return radioFilterObject;
};

export const getCheckboxFilter = (columnName: string, filter: FilterObjectType): FilterInterface[] => {
  const filterValue = filter?.values?.toString();
  const checkboxFilterObject = [
    createFilterConfig(columnName, FieldDataTypeEnum.ArrayString, ComparisonOp.IN, filterValue, LogicalOp.AND),
  ];

  return checkboxFilterObject;
};

export const getSearchFilter = (columnName: string, filter: FilterObjectType): FilterInterface[] => {
  const filterValue = filter?.value;
  const filterValueArray = filter?.values;

  const searchFilterObject = filterValue
    ? [
        createFilterConfig(columnName, FieldDataTypeEnum.String, ComparisonOp.CONTAINS, filterValue, LogicalOp.AND),
      ]
    : [
        createFilterConfig(
          columnName,
          FieldDataTypeEnum.String,
          ComparisonOp.IN,
          filterValueArray?.toString(),
          LogicalOp.AND
        ),
      ];

  return searchFilterObject;
};

export const getDateRangeFilter = (columnName: string, filter: FilterObjectType): FilterInterface[] => {
  const minDate = filter?.min;
  const maxDate = filter?.max;
  const dateRangeFilterObject = [
    createFilterConfig(columnName, FieldDataTypeEnum.Date, ComparisonOp.GTE, minDate, LogicalOp.AND),
    createFilterConfig(columnName, FieldDataTypeEnum.Date, ComparisonOp.LTE, maxDate, LogicalOp.AND),
  ];

  return dateRangeFilterObject;
};

export const getRangeFilter = (columnName: string, filter: FilterObjectType): FilterInterface[] => {
  const minRange = filter?.min;
  const maxRange = filter?.max;
  const rangeFilterObject = [
    createFilterConfig(columnName, FieldDataTypeEnum.Decimal, ComparisonOp.GTE, minRange, LogicalOp.AND),
    createFilterConfig(columnName, FieldDataTypeEnum.Decimal, ComparisonOp.LTE, maxRange, LogicalOp.AND),
  ];

  return rangeFilterObject;
};

export const getMonthRangeFilter = (
  columnName: string,
  filter: FilterObjectType,
  columnType: FieldDataTypeEnum = FieldDataTypeEnum.String,
): FilterInterface[] => {
  const minMonth = filter?.min || '';
  const maxMonth = filter?.max || '';
  let monthRangeFilterObject: FilterInterface[] = [];

  switch (columnType) {
    case FieldDataTypeEnum.Timestamp:
    case FieldDataTypeEnum.Date:
      monthRangeFilterObject = [
        createFilterConfig(columnName, FieldDataTypeEnum.String, ComparisonOp.GTE, minMonth, LogicalOp.AND),
        createFilterConfig(columnName, FieldDataTypeEnum.String, ComparisonOp.LTE, maxMonth, LogicalOp.AND),
      ];
      break;

    case FieldDataTypeEnum.String:
      const months = generateMonthRange(minMonth, maxMonth);
      monthRangeFilterObject = [
        createFilterConfig(columnName, FieldDataTypeEnum.String, ComparisonOp.IN, months, LogicalOp.AND),
      ];
      break;
  }

  return monthRangeFilterObject;
};

export const getDateFilter = (columnName: string, filter: FilterObjectType): FilterInterface[] => {
  const filterValue = filter?.value;
  const dateFilterObject = [
    createFilterConfig(columnName, FieldDataTypeEnum.Date, ComparisonOp.EQ, filterValue, LogicalOp.AND),
  ];

  return dateFilterObject;
};
