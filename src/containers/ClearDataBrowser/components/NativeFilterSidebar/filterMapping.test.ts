import { getFilterMapping } from './filterMapping';
import { FilterTypes, FitlerStateType } from '@cleartax/mint';
import { ComparisonOp } from 'containers/ClearDataBrowser/types/ComparisonOp';
import { FieldConfigDataTypeEnum, FieldDataTypeEnum } from 'clients/data-browser-api';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';
import { Expression } from 'containers/ClearDataBrowser/types/Expression';

describe('getFilterMapping', () => {
  const mockFilterState: FitlerStateType = {
    column1: { filterType: FilterTypes.RADIO, value: 'test', source: 'testsource' },
    column2: { filterType: FilterTypes.CHECKBOX, values: ['test1', 'test2'], source: 'testsource' },
    column3: { filterType: FilterTypes.SEARCH, value: 'searchTerm', source: 'testsource' },
    column4: { filterType: FilterTypes.RANGE, min: 1, max: 10, source: 'testsource' },
    column5: { filterType: FilterTypes.DATE_RANGE, min: '2021-01-01', max: '2021-12-31', source: 'testsource' },
    column6: { filterType: FilterTypes.MONTH_RANGE, min: '2021-01', max: '2021-12', source: 'testsource' },
    column7: { filterType: FilterTypes.DATE, value: '2021-01-01', source: 'testsource' },
  };

  const mockColumnSchema = {
    column6: {
      displayName: 'Column 6',
      columnType: FieldConfigDataTypeEnum.String,
      columnDataType: FieldDataTypeEnum.String,
    },
  };

  it('should map radio filter correctly', () => {
    const result = getFilterMapping(mockFilterState);
    expect(result).toContainEqual({
      comparisonOp: ComparisonOp.EQ,
      exp: Expression.FILTER,
      lhs: { columnName: 'column1', type: FieldDataTypeEnum.String },
      logicalOp: LogicalOp.AND,
      rhs: { value: 'test' },
    });
  });

  it('should map checkbox filter correctly', () => {
    const result = getFilterMapping(mockFilterState);
    expect(result).toContainEqual({
      comparisonOp: ComparisonOp.IN,
      exp: Expression.FILTER,
      lhs: { columnName: 'column2', type: FieldDataTypeEnum.ArrayString },
      logicalOp: LogicalOp.AND,
      rhs: { value: 'test1,test2' },
    });
  });

  it('should map search filter correctly', () => {
    const result = getFilterMapping(mockFilterState);
    expect(result).toContainEqual({
      comparisonOp: ComparisonOp.CONTAINS,
      exp: Expression.FILTER,
      lhs: { columnName: 'column3', type: FieldDataTypeEnum.String },
      logicalOp: LogicalOp.AND,
      rhs: { value: 'searchTerm' },
    });
  });

  it('should map range filter correctly', () => {
    const result = getFilterMapping(mockFilterState);
    expect(result).toContainEqual({
      comparisonOp: ComparisonOp.GTE,
      exp: Expression.FILTER,
      lhs: { columnName: 'column4', type: FieldDataTypeEnum.Decimal },
      logicalOp: LogicalOp.AND,
      rhs: { value: 1 },
    });
    expect(result).toContainEqual({
      comparisonOp: ComparisonOp.LTE,
      exp: Expression.FILTER,
      lhs: { columnName: 'column4', type: FieldDataTypeEnum.Decimal },
      logicalOp: LogicalOp.AND,
      rhs: { value: 10 },
    });
  });

  it('should map date range filter correctly', () => {
    const result = getFilterMapping(mockFilterState);
    expect(result).toContainEqual({
      comparisonOp: ComparisonOp.GTE,
      exp: Expression.FILTER,
      lhs: { columnName: 'column5', type: FieldDataTypeEnum.Date },
      logicalOp: LogicalOp.AND,
      rhs: { value: '2021-01-01' },
    });
  });

  it('should map month range filter correctly', () => {
    const result = getFilterMapping(mockFilterState, mockColumnSchema);
    expect(result).toContainEqual({
      comparisonOp: ComparisonOp.LTE,
      exp: Expression.FILTER,
      lhs: { columnName: 'column5', type: FieldDataTypeEnum.Date },
      logicalOp: LogicalOp.AND,
      rhs: { value: '2021-12-31' },
    });
  });

  it('should map date filter correctly', () => {
    const result = getFilterMapping(mockFilterState);
    expect(result).toContainEqual({
      comparisonOp: ComparisonOp.EQ,
      exp: Expression.FILTER,
      lhs: { columnName: 'column7', type: FieldDataTypeEnum.Date },
      logicalOp: LogicalOp.AND,
      rhs: { value: '2021-01-01' },
    });
  });
});
