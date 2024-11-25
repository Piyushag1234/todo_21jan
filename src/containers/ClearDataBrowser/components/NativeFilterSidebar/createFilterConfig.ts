import { FilterConfigListType, DATE_FORMATS, FilterTypes } from '@cleartax/mint';
import { UIFilterConfig, CheckBoxConfig, RadioButtonConfig } from 'clients/data-browser-api';
import {
  DataBrowserFilterObjectType,
  DataBrowserFilterTypes,
  MultiColumnFilterObjectType,
  ColumnFilterObjectType,
} from './types';

import * as Sentry from '@sentry/react';

export const createFilterSidebarConfig = (data: UIFilterConfig): FilterConfigListType => {
  return (
    data?.filterConfig?.map((filter) => {
      const { filterType, header, order, toolTip } = filter;

      return {
        type: getFilterType(filterType),
        label: header || '',
        defaultIdentifier: getColumnId(filter),
        subCategories: [],
        filterConfig: getFilterConfig(filter),
        order: order,
        tooltip: toolTip,
        multiSearch: true,
      };
    }) ?? []
  );
};

export const getColumnId = (filter: DataBrowserFilterObjectType): string => {
  if (
    filter?.filterType === DataBrowserFilterTypes.AutoFillSearch ||
    filter?.filterType === DataBrowserFilterTypes.Search
  ) {
    const alias = (filter as MultiColumnFilterObjectType)?.columns?.[0]?.field?.alias;
    if (!alias) {
      Sentry.captureException('Alias is missing for MultiColumnFilterObjectType');
    }
    return alias || '';
  }

  const alias = (filter as ColumnFilterObjectType)?.column?.field?.alias;
  if (!alias) {
    Sentry.captureException('Alias is missing for ColumnFilterObjectType');
  }
  return alias || '';
};

export const getFilterConfig = (filter: DataBrowserFilterObjectType) => {
  switch (filter.filterType) {
    case DataBrowserFilterTypes.CheckBox:
      return {
        options: (filter as CheckBoxConfig).values?.map((option) => ({
          label: option.displayName,
          value: option.value,
          checked: false,
        })),
      };
    case DataBrowserFilterTypes.DateRange:
      return {
        disabled: false,
        format: DATE_FORMATS.DDMMYY,
      };
    case DataBrowserFilterTypes.Search:
      return {
        disabled: false,
        defaultValue: '',
      };
    case DataBrowserFilterTypes.RadioButton:
      return {
        options: (filter as RadioButtonConfig).values?.map((option) => ({
          label: option.displayName,
          value: option.value,
          checked: false,
        })),
      };
    case DataBrowserFilterTypes.Slider:
      return {
        disabled: false,
      };
    case DataBrowserFilterTypes.MonthRange:
      return {
        disabled: false,
        format: DATE_FORMATS.MMYYYY,
      };
    case DataBrowserFilterTypes.DatePicker:
      return {
        disabled: false,
        format: DATE_FORMATS.DDMMYY,
      };
    default:
      Sentry.captureException(`Invalid filter type ${filter.filterType}`);
      return {};
  }
};

export const getFilterType = (filterType: string): FilterTypes => {
  switch (filterType) {
    case DataBrowserFilterTypes.CheckBox:
      return FilterTypes.CHECKBOX;
    case DataBrowserFilterTypes.DateRange:
      return FilterTypes.DATE_RANGE;
    case DataBrowserFilterTypes.Search:
      return FilterTypes.SEARCH;
    case DataBrowserFilterTypes.RadioButton:
      return FilterTypes.RADIO;
    case DataBrowserFilterTypes.Slider:
      return FilterTypes.RANGE;
    case DataBrowserFilterTypes.MonthRange:
      return FilterTypes.MONTH_RANGE;
    case DataBrowserFilterTypes.DatePicker:
      return FilterTypes.DATE;
    default:
      Sentry.captureException(`Invalid filter type ${filterType}`);
      return FilterTypes.CHECKBOX;
  }
};
