import { SortingState } from '@tanstack/react-table';
import {
  Custom,
  FieldConfig,
  FieldConfigScopeEnum,
  FieldDataTypeEnum,
  UITableConfigTemplateTypeEnum,
} from 'clients/data-browser-api';
import { FilterInterface } from 'components/Filter/types';
import { createOrderByRequest } from 'containers/ClearDataBrowser/query/orderBy';
import { FilterRhs, OrderByClause, QueryField, QueryFilter } from 'containers/ClearDataBrowser/query/types';
import { Clause } from 'containers/ClearDataBrowser/types/Clause';
import { Direction } from 'containers/ClearDataBrowser/types/Direction';
import { Expression } from 'containers/ClearDataBrowser/types/Expression';
import { Field } from 'containers/ClearDataBrowser/types/Field';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';
import { getFilterClauseFromFilterConfig } from 'containers/ClearDataBrowser/utils/filterUtils';
import { ComparisonOp } from '../types/ComparisonOp';
import { FieldColumnConfig, isColumnDataNeeded } from '../utils/tableConfigUtils';

export const getQueryField = (
  columnName: string,
  columnConfigMap?: { [key: string]: FieldColumnConfig },
): QueryField => {
  const customSql = (columnConfigMap?.[columnName]?.column as Custom)?.sql;

  return {
    type: (columnConfigMap?.[columnName]?.column?.type as Field) || Field.COLUMN,
    columnName,
    ...(customSql ? { sql: customSql } : {}), //only add key when sql exists
  };
};

export const getQueryFieldsFromTableConfig = (columnConfigs: FieldConfig[]) => {
  return columnConfigs
    .filter((fieldConfig) => isColumnDataNeeded(fieldConfig))
    .map((fieldConfig) => fieldConfig.column);
};

export const getOrderByClause = (sortOrderList: [string, Direction][]): OrderByClause[] => {
  return sortOrderList.map(([columnName, direction]) => {
    return {
      clause: Clause.ORDER_BY,
      field: getQueryField(columnName),
      direction,
    };
  });
};

export const getGroupByClause = (columnsList: string[]) => {
  if (columnsList.length === 0) return null;
  return {
    clause: Clause.GROUP_BY,
    fields: columnsList.map((colName) => getQueryField(colName)),
  };
};

export const getFilterRhs = (rhsVal: number | string | (string | number)[]): FilterRhs => {
  if (Array.isArray(rhsVal)) {
    return {
      type: Field.CONSTANT_ARRAY,
      values: rhsVal,
    };
  }
  return {
    type: Field.CONSTANT,
    value: rhsVal,
  };
};

export const getEncapsulatedEmptyFilter = (filter: FilterInterface) => {
  const isEmptyFilter = filter.comparisonOp === 'IS_NULL';
  const logicalOperator = isEmptyFilter ? LogicalOp.OR : LogicalOp.AND;

  const nullOrNotNullFilterQuery = getFilterClauseFromFilterConfig({ ...filter, logicalOp: logicalOperator });

  const comparisonOperator = isEmptyFilter ? ComparisonOp.EQ : ComparisonOp.NE;
  const emptyStringFilter = getFilterClauseFromFilterConfig({
    ...filter,
    logicalOp: logicalOperator,
    comparisonOp: comparisonOperator,
    rhs: { value: '' },
  });

  const encapsulatedNullAndEmptyStringFilter = encapsulateFilters([nullOrNotNullFilterQuery, emptyStringFilter]); // empty means null or ''
  return encapsulatedNullAndEmptyStringFilter[0];
};

// generates the Filters array based on filters
export const getFiltersQuery = (filters: FilterInterface[], columnConfigMap?: { [key: string]: FieldColumnConfig }) => {
  const item = filters.map((filter) => {
    // convert filter obJ to Suit queries based on operators
    const filterType = filter?.lhs?.type;
    if (
      [FieldDataTypeEnum.String, FieldDataTypeEnum.ArrayString].includes(filterType) &&
      (filter.comparisonOp == 'IS_NULL' || filter.comparisonOp == 'NOT_NULL')
    ) {
      return getEncapsulatedEmptyFilter(filter);
    } else {
      const updatedFilter = getFilterClauseFromFilterConfig(filter as any, columnConfigMap);
      return updatedFilter;
    }
  });

  return item;
};

export const getSelectedRowQueryFilter = (selectedRowIds: string[], uniqueColumnKey?: string) => {
  if (selectedRowIds.length === 0) return [];
  return [
    {
      exp: Expression.FILTER,
      logicalOp: LogicalOp.AND,
      lhs: {
        type: Field.COLUMN,
        columnName: uniqueColumnKey || '_id',
      },
      comparisonOp: ComparisonOp.IN,
      rhs: {
        dataType: FieldDataTypeEnum.String,
        type: Field.CONSTANT_ARRAY,
        values: selectedRowIds,
      },
    },
  ];
};

export const encapsulateFilters = (filters: QueryFilter[], op: LogicalOp = LogicalOp.AND) => {
  if (filters.length == 0) return [];
  return [
    {
      exp: Expression.ENCAPSULATE,
      logicalOp: op,
      filters: filters,
    },
  ];
};

// WHERE CLause

export const getWhereClause = (
  baseFilters: FilterInterface[],
  filters: FilterInterface[],
  selectedRowIds?: string[],
  uniqueColumnKey?: string,
  columnConfigMap?: { [key: string]: FieldColumnConfig },
) => {
  if (filters.length === 0 && baseFilters.length == 0 && selectedRowIds?.length === 0) return null;

  const selectedRowQueryFilter =
    selectedRowIds && selectedRowIds.length > 0
      ? encapsulateFilters(getSelectedRowQueryFilter(selectedRowIds, uniqueColumnKey) as any)
      : [];

  const whereFilters = [
    ...encapsulateFilters(getFiltersQuery(baseFilters) as any),
    ...encapsulateFilters(getFiltersQuery(filters, columnConfigMap) as any),
  ];

  if (selectedRowQueryFilter.length > 0) {
    whereFilters.push(...selectedRowQueryFilter);
  }

  if (whereFilters.length == 0) return null;

  return {
    clause: Clause.WHERE,
    filter: whereFilters,
  };
};

// HAVING Clause

export const getHavingClause = (filters: FilterInterface[], logicalOp: LogicalOp) => {
  return {
    clause: Clause.HAVING,
    fields: getFiltersQuery(filters),
  };
};

// Select Fields
export const getFields = (selectedColumns?: string[]): QueryField[] => {
  if (!selectedColumns) return [getQueryField('*')];
  return selectedColumns.map((col) => getQueryField(col));
};

// TO DO: From and JOIN Clause;

/* This will generate DSL statement based on selected table,applied filters, page, sort ,groups and also Sub queries

TODO: FROM  and JOIN
as these might be needed for the aggregates.
*/
export const getQueryStatement = (
  tableId: string, // table from which to select
  templateType: UITableConfigTemplateTypeEnum, // template type
  size?: number,
  offset?: number,
  sorting?: SortingState, // Sorting to be applied
  selectedColumns?: string[], // Columns to be selected
  filterState?: FilterInterface[], // Filters to be applied
  baseFilters?: FilterInterface[], // Base query Filter , i.e. filters are applied on data returned from the result of this filters
  groupByColumnList?: string[], // goupby to be applied by which columns
) => {
  const statement = {
    statement: {
      type: 'SELECT', // this should also be typed
      fields: getFields(selectedColumns),
      from: {
        source: '$TEMPLATE',
        id: tableId,
        templateType: templateType,
      },

      where: getWhereClause(baseFilters ?? [], filterState ?? []),
      orderBy: createOrderByRequest(sorting ?? []),
      groupBy: getGroupByClause(groupByColumnList ?? []),
      limit: size,
      offset,
    },
  };

  return statement;
};

export const getAggQueryStatement = (
  tableId: string, // table from which to select
  templateType: UITableConfigTemplateTypeEnum, // template type
  columnConfigs: FieldConfig[], // Column configurations
  sorting?: SortingState, // Sorting to be applied
  filterState?: FilterInterface[], // Filters to be applied
  baseFilters?: FilterInterface[],
  selectedColumns?: string[], // Columns to be selected
  groupByColumnList?: string[], // groupby to be applied by which columns
) => {
  const fields = columnConfigs.map((config) => config.column);

  const statement = {
    statement: {
      type: 'SELECT', // this should also be typed
      fields: fields,
      from: {
        source: '$TEMPLATE',
        id: tableId,
        templateType: templateType,
      },
      // where: selectedFilters?.filters ? getWhereClause(selectedFilters?.filters, selectedFilters.op) : null,
      where: getWhereClause(baseFilters ?? [], filterState ?? []),
      orderBy: createOrderByRequest([]),
      groupBy: getGroupByClause(groupByColumnList ?? []),
    },
  };
  return statement;
};

/*
Function to generate query for Request
*/
type StatementReq = {
  tableId: string;
  templateType: UITableConfigTemplateTypeEnum;
  fields?: FieldConfig['column'][];
  size?: number;
  offset?: number;
  sorting?: SortingState; // Sorting to be applied
  selectedColumns?: string[]; // Columns to be selected
  filterState?: FilterInterface[]; // Filters to be applied
  baseFilters?: FilterInterface[]; // Base query Filter , i.e. filters are applied on data returned from the result of this filters
  groupByColumnList?: string[];
  selectedRowIds?: string[];
  uniqueColumnKey?: string;
  columnConfigMap?: { [key: string]: FieldColumnConfig };
};

export const getSelectQueryStatement = ({
  tableId,
  templateType,
  fields,
  size,
  offset,
  sorting,
  selectedColumns,
  filterState,
  baseFilters,
  groupByColumnList,
  selectedRowIds,
  uniqueColumnKey,
  columnConfigMap,
}: StatementReq): any => {
  const statementFields = fields || getFields(selectedColumns);
  const statement = {
    statement: {
      type: 'SELECT',
      fields: statementFields,
      from: {
        source: Field.TEMPLATE,
        id: tableId,
        templateType: templateType,
      },

      where: getWhereClause(baseFilters ?? [], filterState ?? [], selectedRowIds, uniqueColumnKey, columnConfigMap),
      orderBy: createOrderByRequest(sorting ?? []),
      groupBy: getGroupByClause(groupByColumnList ?? []),
      limit: size,
      offset,
    },
  };
  return statement;
};
