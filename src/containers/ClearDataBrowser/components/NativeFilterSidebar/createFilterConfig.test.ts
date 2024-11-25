import { DATE_FORMATS, FilterTypes } from '@cleartax/mint';
import { createFilterSidebarConfig, getColumnId, getFilterConfig, getFilterType } from './createFilterConfig';
import {
  ColumnFilterObjectType,
  DataBrowserFilterObjectType,
  DataBrowserFilterTypes,
  MultiColumnFilterObjectType,
} from './types';

import * as Sentry from '@sentry/react';
import { CheckBoxConfig, RadioButtonConfig, UIFilterConfig } from 'clients/data-browser-api';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('getColumnId', () => {
  it('should return alias for AutoFillSearch filter type', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.AutoFillSearch,
      columns: [{ field: { alias: 'testAlias' } }],
    } as MultiColumnFilterObjectType;

    const result = getColumnId(filter);
    expect(result).toBe('testAlias');
  });

  it('should capture exception and return empty string if alias is missing for AutoFillSearch filter type', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.AutoFillSearch,
      columns: [{}],
    } as MultiColumnFilterObjectType;

    const captureExceptionSpy = jest.spyOn(Sentry, 'captureException');

    const result = getColumnId(filter);
    expect(result).toBe('');
    expect(captureExceptionSpy).toHaveBeenCalledWith('Alias is missing for MultiColumnFilterObjectType');
  });

  it('should return alias for Search filter type', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.Search,
      columns: [{ field: { alias: 'searchAlias' } }],
    } as MultiColumnFilterObjectType;

    const result = getColumnId(filter);
    expect(result).toBe('searchAlias');
  });

  it('should capture exception and return empty string if alias is missing for Search filter type', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.Search,
      columns: [{}],
    } as MultiColumnFilterObjectType;

    const captureExceptionSpy = jest.spyOn(Sentry, 'captureException');

    const result = getColumnId(filter);
    expect(result).toBe('');
    expect(captureExceptionSpy).toHaveBeenCalledWith('Alias is missing for MultiColumnFilterObjectType');
  });

  it('should return alias for other filter types', () => {
    const filter = {
      filterType: 'OtherType',
      column: { field: { alias: 'otherAlias' } },
    } as ColumnFilterObjectType;

    const result = getColumnId(filter);
    expect(result).toBe('otherAlias');
  });

  it('should capture exception and return empty string if alias is missing for other filter types', () => {
    const filter = {
      filterType: 'OtherType',
      column: {},
    } as ColumnFilterObjectType;

    const captureExceptionSpy = jest.spyOn(Sentry, 'captureException');

    const result = getColumnId(filter);
    expect(result).toBe('');
    expect(captureExceptionSpy).toHaveBeenCalledWith('Alias is missing for ColumnFilterObjectType');
  });
});
describe('getFilterType', () => {
  it('should return CHECKBOX for DataBrowserFilterTypes.CheckBox', () => {
    const result = getFilterType(DataBrowserFilterTypes.CheckBox);
    expect(result).toBe(FilterTypes.CHECKBOX);
  });

  it('should return DATE_RANGE for DataBrowserFilterTypes.DateRange', () => {
    const result = getFilterType(DataBrowserFilterTypes.DateRange);
    expect(result).toBe(FilterTypes.DATE_RANGE);
  });

  it('should return SEARCH for DataBrowserFilterTypes.Search', () => {
    const result = getFilterType(DataBrowserFilterTypes.Search);
    expect(result).toBe(FilterTypes.SEARCH);
  });

  it('should return RADIO for DataBrowserFilterTypes.RadioButton', () => {
    const result = getFilterType(DataBrowserFilterTypes.RadioButton);
    expect(result).toBe(FilterTypes.RADIO);
  });

  it('should return RANGE for DataBrowserFilterTypes.Slider', () => {
    const result = getFilterType(DataBrowserFilterTypes.Slider);
    expect(result).toBe(FilterTypes.RANGE);
  });

  it('should return MONTH_RANGE for DataBrowserFilterTypes.MonthRange', () => {
    const result = getFilterType(DataBrowserFilterTypes.MonthRange);
    expect(result).toBe(FilterTypes.MONTH_RANGE);
  });

  it('should return DATE for DataBrowserFilterTypes.DatePicker', () => {
    const result = getFilterType(DataBrowserFilterTypes.DatePicker);
    expect(result).toBe(FilterTypes.DATE);
  });

  it('should capture exception and return CHECKBOX for invalid filter type', () => {
    const captureExceptionSpy = jest.spyOn(Sentry, 'captureException');
    const result = getFilterType('InvalidType');
    expect(result).toBe(FilterTypes.CHECKBOX);
    expect(captureExceptionSpy).toHaveBeenCalledWith('Invalid filter type InvalidType');
  });
});
describe('getFilterConfig', () => {
  it('should return correct config for DataBrowserFilterTypes.CheckBox', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.CheckBox,
      values: [{ displayName: 'Option1', value: '1' }],
    } as CheckBoxConfig;

    const result = getFilterConfig(filter);
    expect(result).toEqual({
      options: [{ label: 'Option1', value: '1', checked: false }],
    });
  });

  it('should return correct config for DataBrowserFilterTypes.DateRange', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.DateRange,
    } as DataBrowserFilterObjectType;

    const result = getFilterConfig(filter);
    expect(result).toEqual({
      disabled: false,
      format: DATE_FORMATS.DDMMYY,
    });
  });

  it('should return correct config for DataBrowserFilterTypes.Search', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.Search,
    } as DataBrowserFilterObjectType;

    const result = getFilterConfig(filter);
    expect(result).toEqual({
      disabled: false,
      defaultValue: '',
    });
  });

  it('should return correct config for DataBrowserFilterTypes.RadioButton', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.RadioButton,
      values: [{ displayName: 'Option1', value: '1' }],
    } as RadioButtonConfig;

    const result = getFilterConfig(filter);
    expect(result).toEqual({
      options: [{ label: 'Option1', value: '1', checked: false }],
    });
  });

  it('should return correct config for DataBrowserFilterTypes.Slider', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.Slider,
    } as DataBrowserFilterObjectType;

    const result = getFilterConfig(filter);
    expect(result).toEqual({
      disabled: false,
    });
  });

  it('should return correct config for DataBrowserFilterTypes.MonthRange', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.MonthRange,
    } as DataBrowserFilterObjectType;

    const result = getFilterConfig(filter);
    expect(result).toEqual({
      disabled: false,
      format: DATE_FORMATS.MMYYYY,
    });
  });

  it('should return correct config for DataBrowserFilterTypes.DatePicker', () => {
    const filter = {
      filterType: DataBrowserFilterTypes.DatePicker,
    } as DataBrowserFilterObjectType;

    const result = getFilterConfig(filter);
    expect(result).toEqual({
      disabled: false,
      format: DATE_FORMATS.DDMMYY,
    });
  });

  it('should capture exception and return empty object for invalid filter type', () => {
    const filter = {
      filterType: 'InvalidType',
    } as DataBrowserFilterObjectType;

    const captureExceptionSpy = jest.spyOn(Sentry, 'captureException');

    const result = getFilterConfig(filter);
    expect(result).toEqual({});
    expect(captureExceptionSpy).toHaveBeenCalledWith('Invalid filter type InvalidType');
  });
});
describe('createFilterSidebarConfig', () => {
  it('should return correct sidebar config for valid CheckBox filter', () => {
    const data = {
      filterConfig: [
        {
          filterType: DataBrowserFilterTypes.CheckBox,
          header: 'CheckBox Header',
          order: 1,
          toolTip: 'CheckBox Tooltip',
          values: [{ displayName: 'Option1', value: '1' }],
        },
      ],
    } as UIFilterConfig;

    const result = createFilterSidebarConfig(data);
    expect(result).toEqual([
      {
        type: FilterTypes.CHECKBOX,
        label: 'CheckBox Header',
        defaultIdentifier: '',
        multiSearch: true,
        subCategories: [],
        filterConfig: {
          options: [{ label: 'Option1', value: '1', checked: false }],
        },
        order: 1,
        tooltip: 'CheckBox Tooltip',
      },
    ]);
  });

  it('should return correct sidebar config for valid DateRange filter', () => {
    const data = {
      filterConfig: [
        {
          filterType: DataBrowserFilterTypes.DateRange,
          header: 'DateRange Header',
          order: 2,
          toolTip: 'DateRange Tooltip',
        },
      ],
    } as UIFilterConfig;

    const result = createFilterSidebarConfig(data);
    expect(result).toEqual([
      {
        type: FilterTypes.DATE_RANGE,
        label: 'DateRange Header',
        multiSearch: true,
        defaultIdentifier: '',
        subCategories: [],
        filterConfig: {
          disabled: false,
          format: DATE_FORMATS.DDMMYY,
        },
        order: 2,
        tooltip: 'DateRange Tooltip',
      },
    ]);
  });

  it('should return correct sidebar config for valid Search filter', () => {
    const data = {
      filterConfig: [
        {
          filterType: DataBrowserFilterTypes.Search,
          header: 'Search Header',
          order: 3,
          toolTip: 'Search Tooltip',
        },
      ],
    } as UIFilterConfig;

    const result = createFilterSidebarConfig(data);
    expect(result).toEqual([
      {
        type: FilterTypes.SEARCH,
        label: 'Search Header',
        multiSearch: true,
        defaultIdentifier: '',
        subCategories: [],
        filterConfig: {
          disabled: false,
          defaultValue: '',
        },
        order: 3,
        tooltip: 'Search Tooltip',
      },
    ]);
  });

  it('should return empty array for empty filter config', () => {
    const data = {} as UIFilterConfig;

    const result = createFilterSidebarConfig(data);
    expect(result).toEqual([]);
  });

  it('should capture exception and return empty object for invalid filter type', () => {
    const data = {
      filterConfig: [
        {
          filterType: 'InvalidType',
          header: 'Invalid Header',
          order: 4,
          toolTip: 'Invalid Tooltip',
        },
      ],
    } as UIFilterConfig;

    const captureExceptionSpy = jest.spyOn(Sentry, 'captureException');

    const result = createFilterSidebarConfig(data);
    expect(result).toEqual([
      {
        type: FilterTypes.CHECKBOX,
        label: 'Invalid Header',
        multiSearch: true,
        defaultIdentifier: '',
        subCategories: [],
        filterConfig: {},
        order: 4,
        tooltip: 'Invalid Tooltip',
      },
    ]);
    expect(captureExceptionSpy).toHaveBeenCalledWith('Invalid filter type InvalidType');
  });
});
