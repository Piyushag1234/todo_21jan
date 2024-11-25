import { FieldDataTypeEnum } from 'clients/data-browser-api';
import { FilterInputConfig, FilterInterface } from 'components/Filter/types';

import { getQueryField } from 'containers/ClearDataBrowser/query/QueryGenerator';
import { Expression } from 'containers/ClearDataBrowser/types/Expression';
import { Field } from 'containers/ClearDataBrowser/types/Field';
import { log } from './logUtils';

import { FilterRhs, QueryFilter } from 'containers/ClearDataBrowser/query/types';
import { ComparisonOp } from 'containers/ClearDataBrowser/types/ComparisonOp';
import { isColumnTypeText } from 'components/Filter/filter';
import { FieldColumnConfig } from './tableConfigUtils';

export const getFilterRhs = (
  value: string | undefined,
  dataType: FieldDataTypeEnum,
  type: Field = Field.CONSTANT,
): FilterRhs => {
  if (Field.CONSTANT_ARRAY === type) {
    return {
      dataType,
      type,
      values: getValuesList(value as string),
    };
  } else {
    return {
      dataType,
      type,
      value: value,
    };
  }
};

export const getFilterClauseFromFilterConfig = (
  filter: FilterInterface,
  columnConfigMap?: { [key: string]: FieldColumnConfig },
): QueryFilter => {
  const filterValue = filter.rhs?.value ?? undefined;
  const queryFilterItem: QueryFilter = {
    lhs: getQueryField(filter.lhs.columnName, columnConfigMap),
    exp: Expression.FILTER,
    logicalOp: filter.logicalOp,
    ...getQueryOpAndValue(filter.comparisonOp, filterValue, filter.lhs?.type, filter.config),
  };
  return queryFilterItem;
};

// ... existing code ...
// This is needed, As equality operator is different for text and non text data types
export const getEqualityOp = (matchingCase: boolean, type: FieldDataTypeEnum): ComparisonOp => {
  if (isColumnTypeText(type)) {
    return matchingCase ? ComparisonOp.EQ : ComparisonOp.I_LIKE;
  }
  return ComparisonOp.EQ;
};

export const getInequalityOp = (matchingCase: boolean, type: FieldDataTypeEnum): ComparisonOp => {
  if (isColumnTypeText(type)) {
    return matchingCase ? ComparisonOp.NE : ComparisonOp.NOT_I_LIKE;
  }
  return ComparisonOp.NE;
};

export const getLikeOp = (matchingCase: boolean): ComparisonOp => {
  return matchingCase ? ComparisonOp.LIKE : ComparisonOp.I_LIKE;
};
export const getInOp = (matchingCase: boolean): ComparisonOp => {
  return matchingCase ? ComparisonOp.IN : ComparisonOp.I_IN;
};

export const getNotInOp = (matchingCase: boolean): ComparisonOp => {
  return matchingCase ? ComparisonOp.NOT_IN : ComparisonOp.NOT_I_IN;
};
export const getNotLikeOp = (matchingCase: boolean): ComparisonOp => {
  return matchingCase ? ComparisonOp.NOT_LIKE : ComparisonOp.NOT_I_LIKE;
};

export const getQueryOp = (
  op: FilterInterface['comparisonOp'],
  matchingCase = true,
  type: FieldDataTypeEnum,
): ComparisonOp => {
  switch (op) {
    case 'IN':
      return getInOp(matchingCase);
    case 'NOT_IN':
      return getNotInOp(matchingCase);
    case 'IS_TRUE':
    case 'IS_FALSE':
      return ComparisonOp.EQ;
    case 'EQ':
      return getEqualityOp(matchingCase, type);
    case 'NE':
      return getInequalityOp(matchingCase, type);
    case 'BEGINS':
    case 'ENDS':
    case 'CONTAINS':
      return getLikeOp(matchingCase);
    case 'NOTBEGINS':
    case 'NOTENDS':
    case 'NOT_CONTAINS':
      return getNotLikeOp(matchingCase);
    default:
      return op as ComparisonOp;
  }
};

const getBooleanFilterRhs = (value: boolean, type: FieldDataTypeEnum): FilterRhs => {
  return getFilterRhs(value.toString(), type);
};

const getLikeFilterRhs = (
  value: string | undefined,
  prefix: string,
  suffix: string,
  type: FieldDataTypeEnum,
): FilterRhs => {
  return getFilterRhs(`${prefix}${value}${suffix}`, type);
};

const getArrayFilterRhs = (value: string | undefined, type: FieldDataTypeEnum): FilterRhs => {
  return getFilterRhs(value, type, Field.CONSTANT_ARRAY);
};

export const getQueryValue = (
  op: FilterInterface['comparisonOp'],
  value: string | undefined,
  type: FieldDataTypeEnum,
): FilterRhs | undefined => {
  switch (op) {
    case 'IS_TRUE':
      return getBooleanFilterRhs(true, type);
    case 'IS_FALSE':
      return getBooleanFilterRhs(false, type);
    case 'BEGINS':
    case 'NOTBEGINS':
      return getLikeFilterRhs(value, '', '%', type);
    case 'ENDS':
    case 'NOTENDS':
      return getLikeFilterRhs(value, '%', '', type);
    case 'CONTAINS':
    case 'NOT_CONTAINS':
      return getLikeFilterRhs(value, '%', '%', type);
    case 'IN':
    case 'NOT_IN':
      return getArrayFilterRhs(value, type);
    case 'IS_NULL':
    case 'NOT_NULL':
      return undefined;
    default:
      return getFilterRhs(value, type);
  }
};

const isMatchingCase = (config?: FilterInputConfig) => {
  return Boolean(config?.isMatchingCase);
};

export const getQueryOpAndValue = (
  op: FilterInterface['comparisonOp'],
  value: string | undefined,
  type: FieldDataTypeEnum,
  config?: FilterInputConfig,
): Pick<QueryFilter, 'comparisonOp' | 'rhs'> => {
  return {
    comparisonOp: getQueryOp(op, isMatchingCase(config), type),
    rhs: getQueryValue(op, value, type),
  };
};

// ... rest of the existing code ...

export const getValuesList = (val?: string) => {
  return (val ?? '').split(',')?.map((subVal) => subVal.trim()) ?? [''];
};

/**
 * Function to create Filter Config;
 * TO be used by consumers to create Filters.
 */

export const createFilterLhs = (colName: string, colType: FieldDataTypeEnum): FilterInterface['lhs'] => {
  if (!Object.values(FieldDataTypeEnum).includes(colType)) {
    log(`${colType} of ${colName} : is not defined in valid types `);
  }
  return {
    type: colType,
    columnName: colName,
  };
};
export const createFilterConfig = (
  lhsColName: string,
  lhsColType: FieldDataTypeEnum,
  comparisonOp: FilterInterface['comparisonOp'],
  rhsVal: any,
  logicalOp: FilterInterface['logicalOp'],
): FilterInterface => {
  // TO DO: A detailed Validator that validates The filter
  return {
    lhs: createFilterLhs(lhsColName, lhsColType),
    comparisonOp,
    logicalOp,
    exp: Expression.FILTER,
    rhs: {
      value: rhsVal,
    },
  };
};
