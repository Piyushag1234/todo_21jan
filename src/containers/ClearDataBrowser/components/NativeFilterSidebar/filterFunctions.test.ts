import { FieldDataTypeEnum } from 'clients/data-browser-api';
import { ComparisonOp } from 'containers/ClearDataBrowser/types/ComparisonOp';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';
import {
  getCheckboxFilter,
  getDateFilter,
  getDateRangeFilter,
  getMonthRangeFilter,
  getRadioFilter,
  getRangeFilter,
  getSearchFilter,
} from './filterFunctions';
import { Expression } from 'containers/ClearDataBrowser/types/Expression';

describe('getRadioFilter', () => {
  it('should create a radio filter object', () => {
    const filter = { value: 'test', source: 'testSource' };
    const result = getRadioFilter('Company Code', filter);
    expect(result).toEqual([
      {
        comparisonOp: ComparisonOp.EQ,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.String,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: 'test',
        },
      },
    ]);
  });
});

describe('getCheckboxFilter', () => {
  it('should create a checkbox filter object', () => {
    const filter = { values: ['test1', 'test2'], source: 'testSource' };
    const result = getCheckboxFilter('Company Code', filter);
    expect(result).toEqual([
      {
        comparisonOp: ComparisonOp.IN,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.ArrayString,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: 'test1,test2',
        },
      },
    ]);
  });
});

describe('getSearchFilter', () => {
  it('should create a search filter object', () => {
    const filter = { value: 'search', source: 'testSource' };
    const result = getSearchFilter('Company Code', filter);
    expect(result).toEqual([
      {
        comparisonOp: ComparisonOp.CONTAINS,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.String,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: 'search',
        },
      },
    ]);
  });
});

describe('getDateRangeFilter', () => {
  it('should create a date range filter object', () => {
    const filter = { min: '2021-01-01', max: '2021-12-31', source: 'testSource' };
    const result = getDateRangeFilter('Company Code', filter);
    expect(result).toEqual([
      {
        comparisonOp: ComparisonOp.GTE,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.Date,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: '2021-01-01',
        },
      },
      {
        comparisonOp: ComparisonOp.LTE,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.Date,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: '2021-12-31',
        },
      },
    ]);
  });
});

describe('getRangeFilter', () => {
  it('should create a range filter object', () => {
    const filter = { min: 10, max: 20, source: 'testSource' };
    const result = getRangeFilter('Company Code', filter);
    expect(result).toEqual([
      {
        comparisonOp: ComparisonOp.GTE,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.Decimal,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: 10,
        },
      },
      {
        comparisonOp: ComparisonOp.LTE,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.Decimal,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: 20,
        },
      },
    ]);
  });
});

describe('getMonthRangeFilter', () => {
  it('should create a month range filter object for string type', () => {
    const filter = { min: '2021-01', max: '2021-12', source: 'testSource' };
    const result = getMonthRangeFilter('Company Code', filter, FieldDataTypeEnum.String);
    expect(result).toEqual([
      {
        comparisonOp: ComparisonOp.IN,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.String,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: ['2021-01', '2021-02', '2021-03'],
        },
      },
    ]);
  });

  it('should create a month range filter object for date type', () => {
    const filter = { min: '2021-01', max: '2021-12', source: 'testSource' };
    const result = getMonthRangeFilter('Company Code', filter, FieldDataTypeEnum.Date);
    expect(result).toEqual([
      {
        comparisonOp: ComparisonOp.GTE,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.String,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: '2021-01',
        },
      },
      {
        comparisonOp: ComparisonOp.LTE,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.String,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: '2021-12',
        },
      },
    ]);
  });
});

describe('getDateFilter', () => {
  it('should create a date filter object', () => {
    const filter = { value: '2021-01-01', source: 'testSource' };
    const result = getDateFilter('Company Code', filter);
    expect(result).toEqual([
      {
        comparisonOp: ComparisonOp.EQ,
        exp: Expression.FILTER,
        lhs: {
          columnName: 'Company Code',
          type: FieldDataTypeEnum.Date,
        },
        logicalOp: LogicalOp.AND,
        rhs: {
          value: '2021-01-01',
        },
      },
    ]);
  });
});
