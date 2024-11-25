import { FieldDataTypeEnum, OrderByDirectionEnum } from 'clients/data-browser-api';
import { Field } from 'containers/ClearDataBrowser/types/Field';
import { Expression } from 'containers/ClearDataBrowser/types/Expression';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';
import { ComparisonOp } from 'containers/ClearDataBrowser/types/ComparisonOp';
import { Clause } from 'containers/ClearDataBrowser/types/Clause';
import { Direction } from 'containers/ClearDataBrowser/types/Direction';

export interface OrderByField {
  type: string;
  columnName: string;
}
export interface FilterRhs {
  type: Field;
  alias?: string;
  dataType?: string | null;
  value?: string | number;
  values?: number | string | (string | number)[];
}
export interface QueryFilter {
  exp: Expression.FILTER;
  logicalOp: LogicalOp;
  comparisonOp: ComparisonOp;
  lhs: QueryField;
  rhs?: FilterRhs;
  alias?: string;
  dataType?: string;
}

export interface FilterConfig {
  lhsColName: string;
  comparisonOp: ComparisonOp;
  rhsVal: number | string | (string | number)[]; // this should have a new type, covering more types
}

// Group By Clasue
export interface GroupByClause {
  clause: Clause.GROUP_BY;
  fields: QueryField[];
}

export interface QueryField {
  type: Field;
  columnName: string;
  alias?: string;
  dataType?: FieldDataTypeEnum;
}

// Order By Clause
export interface OrderByClause {
  clause: Clause.ORDER_BY;
  field: QueryField;
  direction: Direction;
}
