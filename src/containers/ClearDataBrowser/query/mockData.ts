import { FieldConfigDataTypeEnum, FieldDataTypeEnum } from 'clients/data-browser-api';
import { FilterInterface } from 'components/Filter/types';
import { ComparisonOp } from '../types/ComparisonOp';
import { Expression } from '../types/Expression';
import { LogicalOp } from '../types/LogicalOp';
import { Field } from '../types/Field';
import { QueryFilter } from './types';

export const columnConfigs = [
  {
    column: { columnName: 'column1', type: FieldConfigDataTypeEnum.String },
    dataType: FieldConfigDataTypeEnum.String,
  },
  {
    column: { columnName: 'column2', type: FieldConfigDataTypeEnum.Integer },
    dataType: FieldConfigDataTypeEnum.Integer,
  },
];

export const mockFilterInterface: FilterInterface = {
  lhs: { type: FieldDataTypeEnum.String, columnName: 'column1' },
  comparisonOp: ComparisonOp.IS_NULL,
  rhs: { value: '' },
  exp: Expression.FILTER,
  logicalOp: LogicalOp.AND,
};

export const mockQueryfilter: QueryFilter[] = [
  {
    exp: Expression.FILTER,
    logicalOp: LogicalOp.AND,
    lhs: { type: Field.COLUMN, columnName: 'column1' },
    comparisonOp: ComparisonOp.EQ,
    rhs: { type: Field.CONSTANT, value: 'value1' },
  },
];

export const baseFilters: FilterInterface[] = [
  {
    lhs: { type: FieldDataTypeEnum.String, columnName: 'column1' },
    comparisonOp: ComparisonOp.EQ,
    rhs: { value: 'value1' },
    exp: Expression.FILTER,
    logicalOp: LogicalOp.AND,
  },
];

export const filters: FilterInterface[] = [
  {
    lhs: { type: FieldDataTypeEnum.String, columnName: 'column2' },
    comparisonOp: ComparisonOp.EQ,
    rhs: { value: 'value2' },
    exp: Expression.FILTER,
    logicalOp: LogicalOp.AND,
  },
];

export const filterState: FilterInterface[] = [
  {
    lhs: { type: FieldDataTypeEnum.String, columnName: 'column2' },
    comparisonOp: ComparisonOp.EQ,
    rhs: { value: 'value2' },
    exp: Expression.FILTER,
    logicalOp: LogicalOp.AND,
  },
];
