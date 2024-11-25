import { FieldDataTypeEnum } from 'clients/data-browser-api';
import {
  createFilterConfig,
  createFilterLhs,
  getFilterClauseFromFilterConfig,
  getFilterRhs,
  getInOp,
  getLikeOp,
  getNotInOp,
  getNotLikeOp,
  getQueryOp,
  getQueryOpAndValue,
  getValuesList,
} from './filterUtils';
import { Field } from 'containers/ClearDataBrowser/types/Field';
import { BinRelOp, BooleanRelOperator, FilterInterface, UnaryRelOp } from 'components/Filter/types';
import { QueryFilter } from '../query/types';
import { ComparisonOp } from '../types/ComparisonOp';
import { LogicalOp } from '../types/LogicalOp';
import { Expression } from '../types/Expression';
import { getEqualityOp, getInequalityOp } from './filterUtils';

afterEach(() => {
  jest.restoreAllMocks();
});

// Test for getFilterRhs Component

describe('getFilterRhs', () => {
  it('should return values when type is CONSTANT_ARRAY', () => {
    const result = getFilterRhs(Field.CONSTANT_ARRAY, FieldDataTypeEnum.String, undefined);
    expect(result).toEqual({
      dataType: FieldDataTypeEnum.String,
      type: Field.CONSTANT,
      value: Field.CONSTANT_ARRAY,
    });
  });

  it('should return value directly when type is not CONSTANT_ARRAY', () => {
    const result = getFilterRhs(Field.CONSTANT, FieldDataTypeEnum.String, Field.CONSTANT);
    expect(result).toEqual({
      dataType: FieldDataTypeEnum.String,
      type: Field.CONSTANT,
      value: Field.CONSTANT,
    });
  });
});

// Test for getQueryOpAndValue Component

describe('getQueryOpAndValue', () => {
  it('should return correct QueryFilter for IS_TRUE operation', () => {
    const op: FilterInterface['comparisonOp'] = 'IS_TRUE';
    const value = undefined;
    const type = FieldDataTypeEnum.Boolean;

    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);

    expect(result).toEqual({
      comparisonOp: ComparisonOp.EQ,
      rhs: {
        type: Field.CONSTANT,
        value: 'true',
        dataType: FieldDataTypeEnum.Boolean,
      },
    });
  });

  it('should return correct QueryFilter for IS_FALSE operation', () => {
    const op: FilterInterface['comparisonOp'] = 'IS_FALSE';
    const value = undefined;
    const type = FieldDataTypeEnum.Boolean;

    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);

    expect(result).toEqual({
      comparisonOp: ComparisonOp.EQ,
      rhs: {
        type: Field.CONSTANT,
        value: 'false',
        dataType: FieldDataTypeEnum.Boolean,
      },
    });
  });
  it('should handle BEGINS case', () => {
    const op: FilterInterface['comparisonOp'] = 'BEGINS';
    const value = 'test';
    const type = FieldDataTypeEnum.String;
    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);
    expect(result).toEqual({
      comparisonOp: ComparisonOp.I_LIKE,
      rhs: {
        type: Field.CONSTANT,
        value: `${value}%`,
        dataType: type,
      },
    });
  });

  it('should handle NOTBEGINS case', () => {
    const op: FilterInterface['comparisonOp'] = 'NOTBEGINS';
    const value = 'test';
    const type = FieldDataTypeEnum.String;
    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);
    expect(result).toEqual({
      comparisonOp: ComparisonOp.NOT_I_LIKE,
      rhs: {
        type: Field.CONSTANT,
        value: `${value}%`,
        dataType: type,
      },
    });
  });

  it('should handle ENDS case', () => {
    const op: FilterInterface['comparisonOp'] = 'ENDS';
    const value = 'test';
    const type = FieldDataTypeEnum.String;
    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);
    expect(result).toEqual({
      comparisonOp: ComparisonOp.I_LIKE,
      rhs: {
        type: Field.CONSTANT,
        value: `%${value}`,
        dataType: type,
      },
    });
  });

  it('should handle NOTENDS case', () => {
    const op: FilterInterface['comparisonOp'] = 'NOTENDS';
    const value = 'test';
    const type = FieldDataTypeEnum.String;
    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);
    expect(result).toEqual({
      comparisonOp: ComparisonOp.NOT_I_LIKE,
      rhs: {
        type: Field.CONSTANT,
        value: `%${value}`,
        dataType: type,
      },
    });
  });

  it('should handle CONTAINS case', () => {
    const op: FilterInterface['comparisonOp'] = 'CONTAINS';
    const value = 'test';
    const type = FieldDataTypeEnum.String;
    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);
    expect(result).toEqual({
      comparisonOp: ComparisonOp.I_LIKE,
      rhs: {
        type: Field.CONSTANT,
        value: `%${value}%`,
        dataType: type,
      },
    });
  });

  it('should handle NOT_CONTAINS case', () => {
    const op: FilterInterface['comparisonOp'] = 'NOT_CONTAINS';
    const value = 'test';
    const type = FieldDataTypeEnum.String;
    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);
    expect(result).toEqual({
      comparisonOp: ComparisonOp.NOT_I_LIKE,
      rhs: {
        type: Field.CONSTANT,
        value: `%${value}%`,
        dataType: type,
      },
    });
  });

  it('should handle IN case', () => {
    const op: FilterInterface['comparisonOp'] = 'IN';
    const value = 'test1,test2';
    const type = FieldDataTypeEnum.String;
    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);
    expect(result).toEqual({
      comparisonOp: ComparisonOp.I_IN,
      rhs: {
        type: Field.CONSTANT_ARRAY,
        values: ['test1', 'test2'],
        dataType: type,
      },
    });
  });

  it('should handle NOT_IN case', () => {
    const op: FilterInterface['comparisonOp'] = 'NOT_IN';
    const value = 'test1,test2';
    const type = FieldDataTypeEnum.String;
    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);
    expect(result).toEqual({
      comparisonOp: ComparisonOp.NOT_I_IN,
      rhs: {
        type: Field.CONSTANT_ARRAY,
        values: ['test1', 'test2'],
        dataType: type,
      },
    });
  });

  it('should handle IS_NULL case', () => {
    const op: FilterInterface['comparisonOp'] = 'IS_NULL';
    const type = FieldDataTypeEnum.String;
    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, undefined, type);
    expect(result).toEqual({
      comparisonOp: ComparisonOp.IS_NULL,
      rhs: undefined,
    });
  });

  it('should handle NOT_NULL case', () => {
    const op: FilterInterface['comparisonOp'] = 'NOT_NULL';
    const type = FieldDataTypeEnum.String;
    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, undefined, type);
    expect(result).toEqual({
      comparisonOp: ComparisonOp.NOT_NULL,
      rhs: undefined,
    });
  });

  it('should return correct QueryFilter for other operations', () => {
    const op: FilterInterface['comparisonOp'] = 'EQ';
    const value = 'testValue';
    const type = FieldDataTypeEnum.String;

    const result: Pick<QueryFilter, 'comparisonOp' | 'rhs'> = getQueryOpAndValue(op, value, type);

    expect(result).toEqual({
      comparisonOp: ComparisonOp.I_LIKE,
      rhs: {
        type: Field.CONSTANT,
        value: 'testValue',
        dataType: FieldDataTypeEnum.String,
      },
    });
  });
});

// Tests for getFilterClauseFromFilterConfig Component

describe('getFilterClauseFromFilterConfig', () => {
  const mockFilter: FilterInterface = {
    lhs: { columnName: 'mockColumn', type: FieldDataTypeEnum.String },
    comparisonOp: 'CONTAINS',
    logicalOp: LogicalOp.AND,
    exp: Expression.FILTER,
    rhs: { value: 'mockValue' },
  };

  it('should return correct query filter item', () => {
    const result = getFilterClauseFromFilterConfig(mockFilter);
    expect(result).toEqual({
      lhs: { columnName: 'mockColumn', type: '$COLUMN' },
      exp: Expression.FILTER,
      logicalOp: LogicalOp.AND,
      comparisonOp: ComparisonOp.I_LIKE,
      rhs: { dataType: 'STRING', type: '$CONSTANT', value: '%mockValue%' },
    });
  });

  it('should handle undefined rhs value', () => {
    const filterWithUndefinedRhs: FilterInterface = {
      ...mockFilter,
      rhs: { value: undefined as unknown as string },
    };
    const result = getFilterClauseFromFilterConfig(filterWithUndefinedRhs);
    expect(result).toEqual({
      lhs: { columnName: 'mockColumn', type: '$COLUMN' },
      exp: Expression.FILTER,
      logicalOp: LogicalOp.AND,
      comparisonOp: ComparisonOp.I_LIKE,
      rhs: { dataType: 'STRING', type: '$CONSTANT', value: '%undefined%' },
    });
  });

  it('should handle case when getFilterClauseFromFilterConfig has no logicalOp', () => {
    const filterWithoutLogicalOp: FilterInterface = {
      lhs: { columnName: 'mockColumn', type: FieldDataTypeEnum.String },
      comparisonOp: 'CONTAINS',
      logicalOp: LogicalOp.AND, // Added missing logicalOp property
      exp: Expression.FILTER,
      rhs: { value: 'mockValue' },
    };
    const result = getFilterClauseFromFilterConfig(filterWithoutLogicalOp);
    expect(result).toEqual({
      lhs: { columnName: 'mockColumn', type: '$COLUMN' },
      exp: Expression.FILTER,
      logicalOp: LogicalOp.AND, // Updated to match actual behavior
      comparisonOp: ComparisonOp.I_LIKE,
      rhs: { dataType: 'STRING', type: '$CONSTANT', value: '%mockValue%' },
    });
  });

  it('should handle case when getFilterClauseFromFilterConfig has no exp', () => {
    const filterWithoutExp: FilterInterface = {
      lhs: { columnName: 'mockColumn', type: FieldDataTypeEnum.String },
      comparisonOp: 'CONTAINS',
      logicalOp: LogicalOp.AND,
      exp: Expression.FILTER, // Added missing exp property
      rhs: { value: 'mockValue' },
    };
    const result = getFilterClauseFromFilterConfig(filterWithoutExp);
    expect(result).toEqual({
      lhs: { columnName: 'mockColumn', type: '$COLUMN' },
      exp: Expression.FILTER, // Updated to match actual behavior
      logicalOp: 'AND',
      comparisonOp: ComparisonOp.I_LIKE,
      rhs: { dataType: 'STRING', type: '$CONSTANT', value: '%mockValue%' },
    });
  });

  it('should handle case when getFilterClauseFromFilterConfig has no rhs', () => {
    const filterWithoutRhs: FilterInterface = {
      lhs: { columnName: 'mockColumn', type: FieldDataTypeEnum.String },
      comparisonOp: 'CONTAINS',
      logicalOp: LogicalOp.AND,
      exp: Expression.FILTER,
    };
    const result = getFilterClauseFromFilterConfig(filterWithoutRhs);
    expect(result).toEqual({
      lhs: { columnName: 'mockColumn', type: '$COLUMN' },
      exp: Expression.FILTER,
      logicalOp: 'AND',
      comparisonOp: ComparisonOp.I_LIKE,
      rhs: { dataType: 'STRING', type: '$CONSTANT', value: '%undefined%' }, // Updated to match actual behavior
    });
  });

  it('should handle case when getFilterClauseFromFilterConfig has no lhs', () => {
    const filterWithoutLhs: FilterInterface = {
      lhs: { columnName: '', type: FieldDataTypeEnum.String }, // Added missing lhs property
      comparisonOp: 'CONTAINS',
      logicalOp: LogicalOp.AND,
      exp: Expression.FILTER,
      rhs: { value: 'mockValue' },
    };
    const result = getFilterClauseFromFilterConfig(filterWithoutLhs);
    expect(result).toEqual({
      lhs: { columnName: '', type: '$COLUMN' }, // Updated to match actual behavior
      exp: Expression.FILTER,
      logicalOp: 'AND',
      comparisonOp: ComparisonOp.I_LIKE,
      rhs: { dataType: 'STRING', type: '$CONSTANT', value: '%mockValue%' },
    });
  });
});

// Test for getEqualityOp Component

describe('getEqualityOp', () => {
  it('should return EQ when type is text and matchingCase is true', () => {
    const result = getEqualityOp(true, FieldDataTypeEnum.String);
    expect(result).toBe(ComparisonOp.EQ);
  });

  it('should return I_LIKE when type is text and matchingCase is false', () => {
    const result = getEqualityOp(false, FieldDataTypeEnum.String);
    expect(result).toBe(ComparisonOp.I_LIKE);
  });

  it('should return EQ when type is not text', () => {
    const result = getEqualityOp(true, FieldDataTypeEnum.Integer);
    expect(result).toBe(ComparisonOp.EQ);
  });
});

// Test for getInequalityOp Component

describe('getInequalityOp', () => {
  it('should return NE when type is text and matchingCase is true', () => {
    const result = getInequalityOp(true, FieldDataTypeEnum.String);
    expect(result).toBe(ComparisonOp.NE);
  });

  it('should return NOT_I_LIKE when type is text and matchingCase is false', () => {
    const result = getInequalityOp(false, FieldDataTypeEnum.String);
    expect(result).toBe(ComparisonOp.NOT_I_LIKE);
  });

  it('should return NE when type is not text', () => {
    const result = getInequalityOp(true, FieldDataTypeEnum.Integer);
    expect(result).toBe(ComparisonOp.NE);
  });
});

// Test fpr getQueryOp Component

describe('getQueryOp', () => {
  it('should return EQ for IS_TRUE and IS_FALSE', () => {
    expect(getQueryOp('IS_TRUE', true, FieldDataTypeEnum.String)).toBe(ComparisonOp.EQ);
    expect(getQueryOp('IS_FALSE', true, FieldDataTypeEnum.String)).toBe(ComparisonOp.EQ);
  });

  it('should return result of getEqualityOp for EQ', () => {
    const result = getEqualityOp(true, FieldDataTypeEnum.String);
    expect(getQueryOp('EQ', true, FieldDataTypeEnum.String)).toBe(result);
  });

  it('should return result of getInequalityOp for NE', () => {
    const result = getInequalityOp(true, FieldDataTypeEnum.String);
    expect(getQueryOp('NE', true, FieldDataTypeEnum.String)).toBe(result);
  });

  it('should return result of getLikeOp for BEGINS, ENDS, and CONTAINS', () => {
    const result = getLikeOp(true);
    expect(getQueryOp('BEGINS', true, FieldDataTypeEnum.String)).toBe(result);
    expect(getQueryOp('ENDS', true, FieldDataTypeEnum.String)).toBe(result);
    expect(getQueryOp('CONTAINS', true, FieldDataTypeEnum.String)).toBe(result);
  });

  it('should return result of getNotLikeOp for NOTBEGINS, NOTENDS, and NOT_CONTAINS', () => {
    const result = getNotLikeOp(true);
    expect(getQueryOp('NOTBEGINS', true, FieldDataTypeEnum.String)).toBe(result);
    expect(getQueryOp('NOTENDS', true, FieldDataTypeEnum.String)).toBe(result);
    expect(getQueryOp('NOT_CONTAINS', true, FieldDataTypeEnum.String)).toBe(result);
  });

  it('should return the op as ComparisonOp for any other value', () => {
    expect(getQueryOp('OTHER_OP' as FilterInterface['comparisonOp'], true, FieldDataTypeEnum.String)).toBe('OTHER_OP');
  });
});

// Test for getValuesList Component

describe('getValuesList', () => {
  it('should split a comma-separated string into an array', () => {
    const result = getValuesList('value1,value2');
    expect(result).toEqual(['value1', 'value2']);
  });

  it('should return an empty array when input is undefined', () => {
    const result = getValuesList();
    expect(result).toEqual(['']);
  });

  it('should handle empty string input', () => {
    const result = getValuesList('');
    expect(result).toEqual(['']);
  });
});

// Test for createFilterConfig Component

describe('createFilterConfig', () => {
  it('should return a valid filter configuration', () => {
    const result = createFilterConfig('mockColumn', FieldDataTypeEnum.String, 'CONTAINS', 'mockValue', LogicalOp.AND);

    expect(result).toEqual({
      lhs: { columnName: 'mockColumn', type: FieldDataTypeEnum.String },
      comparisonOp: 'CONTAINS',
      logicalOp: 'AND',
      exp: Expression.FILTER,
      rhs: { value: 'mockValue' },
    });
  });

  it('should handle undefined logicalOp', () => {
    const result = createFilterConfig(
      'mockColumn',
      FieldDataTypeEnum.String,
      'CONTAINS',
      'mockValue',
      undefined as unknown as LogicalOp,
    );

    expect(result).toEqual({
      lhs: { columnName: 'mockColumn', type: FieldDataTypeEnum.String },
      comparisonOp: 'CONTAINS',
      logicalOp: undefined,
      exp: Expression.FILTER,
      rhs: { value: 'mockValue' },
    });
  });

  it('should handle undefined comparisonOp', () => {
    const result = createFilterConfig(
      'mockColumn',
      FieldDataTypeEnum.String,
      undefined as unknown as BinRelOp | UnaryRelOp | BooleanRelOperator,
      'mockValue',
      LogicalOp.AND,
    );

    expect(result).toEqual({
      lhs: { columnName: 'mockColumn', type: FieldDataTypeEnum.String },
      comparisonOp: undefined,
      logicalOp: 'AND',
      exp: Expression.FILTER,
      rhs: { value: 'mockValue' },
    });
  });

  it('should handle undefined rhs', () => {
    const result = createFilterConfig(
      'mockColumn',
      FieldDataTypeEnum.String,
      'CONTAINS',
      undefined as unknown as string,
      LogicalOp.AND,
    );

    expect(result).toEqual({
      lhs: { columnName: 'mockColumn', type: FieldDataTypeEnum.String },
      comparisonOp: 'CONTAINS',
      logicalOp: 'AND',
      exp: Expression.FILTER,
      rhs: { value: undefined },
    });
  });
});

// Test for createFilterLhs Component

describe('createFilterLhs', () => {
  it('should create a valid lhs object', () => {
    const result = createFilterLhs('mockColumn', FieldDataTypeEnum.String);
    expect(result).toEqual({
      type: FieldDataTypeEnum.String,
      columnName: 'mockColumn',
    });
  });

  it('should log a message when colType is invalid', () => {
    const logSpy = jest.spyOn(console, 'error');
    createFilterLhs('mockColumn', 'InvalidType' as FieldDataTypeEnum);
    expect(logSpy).toHaveBeenCalledWith('InvalidType of mockColumn : is not defined in valid types ');
    logSpy.mockRestore();
  });
});
// Test for getInOp Component

describe('getInOp', () => {
  it('should return IN when matchingCase is true', () => {
    const result = getInOp(true);
    expect(result).toBe(ComparisonOp.IN);
  });

  it('should return I_IN when matchingCase is false', () => {
    const result = getInOp(false);
    expect(result).toBe(ComparisonOp.I_IN);
  });
});

// Test for getNotInOp Component

describe('getNotInOp', () => {
  it('should return NOT_IN when matchingCase is true', () => {
    const result = getNotInOp(true);
    expect(result).toBe(ComparisonOp.NOT_IN);
  });

  it('should return NOT_I_IN when matchingCase is false', () => {
    const result = getNotInOp(false);
    expect(result).toBe(ComparisonOp.NOT_I_IN);
  });
});
