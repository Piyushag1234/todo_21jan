import { FieldConfigDataTypeEnum, FieldDataTypeEnum, UITableConfigTemplateTypeEnum } from 'clients/data-browser-api';
import { Field } from '../types/Field';
import {
  encapsulateFilters,
  getAggQueryStatement,
  getEncapsulatedEmptyFilter,
  getFields,
  getFilterRhs,
  getFiltersQuery,
  getGroupByClause,
  getHavingClause,
  getOrderByClause,
  getQueryField,
  getQueryFieldsFromTableConfig,
  getQueryStatement,
  getSelectedRowQueryFilter,
  getSelectQueryStatement,
  getWhereClause,
} from './QueryGenerator';
import { Direction } from 'containers/ClearDataBrowser/types/Direction';
import { Clause } from 'containers/ClearDataBrowser/types/Clause';
import { FilterInterface } from 'components/Filter/types';
import { LogicalOp } from '../types/LogicalOp';
import { ComparisonOp } from '../types/ComparisonOp';
import { Expression } from '../types/Expression';
import { SortingState } from '@tanstack/react-table';
import { columnConfigs, mockFilterInterface, mockQueryfilter, baseFilters, filters, filterState } from './mockData';

// Test for getQueryField function
describe('getQueryField', () => {
  it('should return a QueryField object', () => {
    const result = getQueryField('column1');
    expect(result).toEqual({ type: Field.COLUMN, columnName: 'column1' });
  });
});

// Test for getQueryFieldsFromTableConfig function
describe('getQueryFieldsFromTableConfig', () => {
  it('should return an array of column names', () => {
    const result = getQueryFieldsFromTableConfig(columnConfigs);
    expect(result).toEqual([
      { columnName: 'column1', type: FieldConfigDataTypeEnum.String },
      { columnName: 'column2', type: FieldConfigDataTypeEnum.Integer },
    ]);
  });
});

// Test for getOrderByClause function
describe('getOrderByClause', () => {
  it('should return an array of OrderByClause objects', () => {
    const sortOrderList: [string, Direction][] = [
      ['column1', Direction.ASC],
      ['column2', Direction.DESC],
    ];
    const result = getOrderByClause(sortOrderList);
    expect(result).toEqual([
      { clause: Clause.ORDER_BY, field: { type: Field.COLUMN, columnName: 'column1' }, direction: Direction.ASC },
      { clause: Clause.ORDER_BY, field: { type: Field.COLUMN, columnName: 'column2' }, direction: Direction.DESC },
    ]);
  });
});

// Test for getGroupByClause function
describe('getGroupByClause', () => {
  it('should return a GroupByClause object', () => {
    const columnsList = ['column1', 'column2'];
    const result = getGroupByClause(columnsList);
    expect(result).toEqual({
      clause: Clause.GROUP_BY,
      fields: [
        { type: Field.COLUMN, columnName: 'column1' },
        { type: Field.COLUMN, columnName: 'column2' },
      ],
    });
  });

  it('should return null if columnsList is empty', () => {
    const result = getGroupByClause([]);
    expect(result).toBeNull();
  });
});

// Test for getFilterRhs function
describe('getFilterRhs', () => {
  it('should return a FilterRhs object for a single value', () => {
    const result = getFilterRhs('value');
    expect(result).toEqual({ type: Field.CONSTANT, value: 'value' });
  });

  it('should return a FilterRhs object for an array of values', () => {
    const result = getFilterRhs(['value1', 'value2']);
    expect(result).toEqual({ type: Field.CONSTANT_ARRAY, values: ['value1', 'value2'] });
  });
  it('should encapsulate filter with IS_NULL comparison operator', () => {
    const expectedFilter = {
      exp: Expression.ENCAPSULATE,
      logicalOp: LogicalOp.AND,
      filters: [
        {
          exp: Expression.FILTER,
          comparisonOp: ComparisonOp.IS_NULL,
          lhs: { type: Field.COLUMN, columnName: 'column1' },
          logicalOp: LogicalOp.OR,
          rhs: undefined,
        },
        {
          exp: Expression.FILTER,
          comparisonOp: ComparisonOp.I_LIKE,
          lhs: { type: Field.COLUMN, columnName: 'column1' },
          logicalOp: LogicalOp.OR,
          rhs: {
            type: Field.CONSTANT,
            value: '',
            dataType: FieldDataTypeEnum.String,
          },
        },
      ],
    };

    const result = getEncapsulatedEmptyFilter(mockFilterInterface);

    expect(result).toEqual(expectedFilter);
  });

  it('should encapsulate filter with non-IS_NULL comparison operator', () => {
    const mockFilter: FilterInterface = {
      ...mockFilterInterface,
      comparisonOp: ComparisonOp.EQ,
    };
    const expectedFilter = {
      exp: Expression.ENCAPSULATE,
      logicalOp: LogicalOp.AND,
      filters: [
        {
          exp: Expression.FILTER,
          comparisonOp: ComparisonOp.I_LIKE,
          lhs: { type: Field.COLUMN, columnName: 'column1' },
          logicalOp: LogicalOp.AND,
          rhs: {
            type: Field.CONSTANT,
            value: '',
            dataType: FieldDataTypeEnum.String,
          },
        },
        {
          exp: Expression.FILTER,
          comparisonOp: ComparisonOp.NOT_I_LIKE,
          lhs: { type: Field.COLUMN, columnName: 'column1' },
          logicalOp: LogicalOp.AND,
          rhs: {
            type: Field.CONSTANT,
            value: '',
            dataType: FieldDataTypeEnum.String,
          },
        },
      ],
    };

    const result = getEncapsulatedEmptyFilter(mockFilter);

    expect(result).toEqual(expectedFilter);
  });
});

// Test for getEncapsulatedEmptyFilter function
describe('getEncapsulatedEmptyFilter', () => {
  it('should return an encapsulated filter for IS_NULL comparisonOp', () => {
    const result = getEncapsulatedEmptyFilter(mockFilterInterface);
    expect(result).toBeDefined();
  });
});

// Test for encapsulateFilters function
describe('encapsulateFilters', () => {
  it('should return an encapsulated filter', () => {
    const result = encapsulateFilters(mockQueryfilter);
    expect(result).toEqual([{ exp: Expression.ENCAPSULATE, logicalOp: LogicalOp.AND, filters: mockQueryfilter }]);
  });

  it('should return an empty array if filters is empty', () => {
    const result = encapsulateFilters([]);
    expect(result).toEqual([]);
  });
});

// Test for getFilterQuery function
describe('getFiltersQuery', () => {
  it('should return an array of filters', () => {
    const mockFilterInterface: FilterInterface[] = [
      {
        lhs: { type: FieldDataTypeEnum.String, columnName: 'column1' },
        comparisonOp: ComparisonOp.EQ,
        rhs: { value: 'value1' },
        exp: Expression.FILTER,
        logicalOp: LogicalOp.AND,
      },
    ];
    const result = getFiltersQuery(mockFilterInterface);
    expect(result).toBeDefined();
  });
});

// Test for getSelectedRowQueryFilter function
describe('getSelectedRowQueryFilter', () => {
  it('should return an array of QueryFilter objects', () => {
    const result = getSelectedRowQueryFilter(['id1', 'id2'], 'uniqueKey');
    expect(result).toEqual([
      {
        exp: Expression.FILTER,
        logicalOp: LogicalOp.AND,
        lhs: { type: Field.COLUMN, columnName: 'uniqueKey' },
        comparisonOp: ComparisonOp.IN,
        rhs: { dataType: FieldDataTypeEnum.String, type: Field.CONSTANT_ARRAY, values: ['id1', 'id2'] },
      },
    ]);
  });

  it('should return an empty array if selectedRowIds is empty', () => {
    const result = getSelectedRowQueryFilter([]);
    expect(result).toEqual([]);
  });
});

// Test for encapsulateFilters function
describe('encapsulateFilters', () => {
  it('should return an encapsulated filter', () => {
    const result = encapsulateFilters(mockQueryfilter);
    expect(result).toEqual([{ exp: Expression.ENCAPSULATE, logicalOp: LogicalOp.AND, filters: mockQueryfilter }]);
  });

  it('should return an empty array if filters is empty', () => {
    const result = encapsulateFilters([]);
    expect(result).toEqual([]);
  });
});

// Test for getWhereClause function
describe('getWhereClause', () => {
  it('should return an array of filters', () => {
    const selectedRowIds = ['id1', 'id2'];
    const uniqueColumnKey = 'uniqueKey';
    const result = getWhereClause(baseFilters, filters, selectedRowIds, uniqueColumnKey);
    expect(result).toBeDefined();
  });

  it('should return an array of filters when columnName is not defined', () => {
    const selectedRowIds = ['id1', 'id2'];
    const uniqueColumnKey = '';
    const result = getWhereClause(baseFilters, filters, selectedRowIds, uniqueColumnKey);
    expect(result).toBeDefined();
  });

  it('should return a WHERE clause with base filters only', () => {
    const result = getWhereClause(baseFilters, []);
    expect(result).toEqual({
      clause: Clause.WHERE,
      filter: [
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              lhs: { columnName: 'column1', type: Field.COLUMN },
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              comparisonOp: ComparisonOp.I_LIKE,
              rhs: { dataType: 'STRING', type: Field.CONSTANT, value: 'value1' },
            },
          ],
        },
      ],
    });
  });

  it('should return a WHERE clause with filters only', () => {
    const result = getWhereClause([], filters);
    expect(result).toEqual({
      clause: Clause.WHERE,
      filter: [
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              lhs: { columnName: 'column2', type: '$COLUMN' },
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              comparisonOp: ComparisonOp.I_LIKE,
              rhs: { dataType: 'STRING', type: Field.CONSTANT, value: 'value2' },
            },
          ],
        },
      ],
    });
  });

  it('should return a WHERE clause with selected row IDs only', () => {
    const selectedRowIds = ['id1', 'id2'];
    const uniqueColumnKey = 'uniqueKey';
    const result = getWhereClause([], [], selectedRowIds, uniqueColumnKey);
    expect(result).toEqual({
      clause: Clause.WHERE,
      filter: [
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              lhs: { type: Field.COLUMN, columnName: 'uniqueKey' },
              comparisonOp: ComparisonOp.IN,
              rhs: { dataType: FieldDataTypeEnum.String, type: Field.CONSTANT_ARRAY, values: ['id1', 'id2'] },
            },
          ],
        },
      ],
    });
  });
});

it('should return null if all inputs are empty', () => {
  const result = getWhereClause([], [], []);
  expect(result).toBeNull();
});

// Test for getHavingClause function
describe('getHavingClause', () => {
  it('should return a HavingClause object', () => {
    const result = getHavingClause(filters, LogicalOp.AND);
    expect(result).toEqual({
      clause: Clause.HAVING,
      fields: expect.any(Array),
    });
  });
});

// Test for getFields function
describe('getFields', () => {
  it('should return an array of QueryField objects', () => {
    const result = getFields(['column1', 'column2']);
    expect(result).toEqual([
      { type: Field.COLUMN, columnName: 'column1' },
      { type: Field.COLUMN, columnName: 'column2' },
    ]);
  });

  it('should return a wildcard QueryField if no columns are provided', () => {
    const result = getFields();
    expect(result).toEqual([{ type: Field.COLUMN, columnName: '*' }]);
  });
});

// Test for getQueryStatement function
describe('getQueryStatement', () => {
  it('should return a query statement object', () => {
    const result = getQueryStatement('table1', UITableConfigTemplateTypeEnum.Query, 10, 0, [], ['column1'], [], [], []);
    expect(result).toBeDefined();
  });

  it('should generate a query statement with where clause', () => {
    const tableId = 'test_table';
    const templateType = UITableConfigTemplateTypeEnum.Query;
    const expectedWhereClause = {
      clause: Clause.WHERE,
      filter: [
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              lhs: { type: Field.COLUMN, columnName: 'column1' },
              comparisonOp: ComparisonOp.I_LIKE,
              rhs: { type: Field.CONSTANT, dataType: FieldDataTypeEnum.String, value: 'value1' },
            },
          ],
        },
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              lhs: { type: Field.COLUMN, columnName: 'column2' },
              comparisonOp: ComparisonOp.I_LIKE,
              rhs: { type: Field.CONSTANT, dataType: FieldDataTypeEnum.String, value: 'value2' },
            },
          ],
        },
      ],
    };

    const queryStatement = getQueryStatement(
      tableId,
      templateType,
      undefined, // size
      undefined, // offset
      undefined, // sorting
      undefined, // selectedColumns
      filterState, // filterState
      baseFilters, // baseFilters
    );

    expect(queryStatement.statement.where).toEqual(expectedWhereClause);
  });

  it('should generate a query statement with order by clause', () => {
    const tableId = 'test_table';
    const sorting: SortingState = [{ id: 'column1', desc: true }];
    const expectedOrderByClause = [
      {
        clause: Clause.ORDER_BY,
        field: {
          type: Field.COLUMN,
          columnName: 'column1',
        },
        direction: Direction.DESC,
      },
    ];

    const queryStatement = getQueryStatement(
      tableId,
      UITableConfigTemplateTypeEnum.Query,
      undefined, // size
      undefined, // offset
      sorting,
    );

    expect(queryStatement.statement.orderBy).toEqual(expectedOrderByClause);
  });

  it('should return null for order by clause when sorting is empty', () => {
    const tableId = 'test_table';
    const sorting: SortingState = [];

    const queryStatement = getQueryStatement(
      tableId,
      UITableConfigTemplateTypeEnum.Query,
      undefined, // size
      undefined, // offset
      sorting,
    );

    expect(queryStatement.statement.orderBy).toBeNull();
  });

  it('should generate a query statement with GroupByClause object', () => {
    const columnsList = ['column1', 'column2'];
    const result = getGroupByClause(columnsList);
    expect(result).toEqual({
      clause: Clause.GROUP_BY,
      fields: [
        { type: Field.COLUMN, columnName: 'column1' },
        { type: Field.COLUMN, columnName: 'column2' },
      ],
    });
  });
});

// Test for getAggQueryStatement function
describe('getAggQueryStatement', () => {
  it('should return an aggregate query statement object', () => {
    const result = getAggQueryStatement(
      'table1',
      UITableConfigTemplateTypeEnum.Query,
      columnConfigs,
      [],
      [],
      [],
      [],
      [],
    );
    expect(result).toBeDefined();
  });
  it('should generate a query statement with where clause', () => {
    const tableId = 'test_table';
    const templateType = UITableConfigTemplateTypeEnum.Query;
    const expectedWhereClause = {
      clause: Clause.WHERE,
      filter: [
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              lhs: { type: Field.COLUMN, columnName: 'column1' },
              comparisonOp: ComparisonOp.I_LIKE,
              rhs: { type: Field.CONSTANT, value: 'value1', dataType: FieldDataTypeEnum.String },
            },
          ],
        },
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              lhs: { type: Field.COLUMN, columnName: 'column2' },
              comparisonOp: ComparisonOp.I_LIKE,
              rhs: { type: Field.CONSTANT, value: 'value2', dataType: FieldDataTypeEnum.String },
            },
          ],
        },
      ],
    };

    const queryStatement = getAggQueryStatement(
      tableId,
      templateType,
      columnConfigs,
      undefined, // sorting
      filterState, // filterState
      baseFilters,
    );

    expect(queryStatement.statement.where).toEqual(expectedWhereClause);
  });

  it('should generate a query statement with order by clause', () => {
    const tableId = 'test_table';
    const templateType = UITableConfigTemplateTypeEnum.Query;
    const sorting = [{ id: 'column1', desc: true }];

    const queryStatement = getAggQueryStatement(tableId, templateType, columnConfigs, sorting);

    expect(queryStatement.statement.orderBy).toEqual(null);
  });

  it('should generate a query statement with group by clause', () => {
    const tableId = 'test_table';
    const templateType = UITableConfigTemplateTypeEnum.Query;
    const groupByColumnList = ['groupByColumn'];
    const expectedGroupByClause = {
      clause: Clause.GROUP_BY,
      fields: [
        {
          type: Field.COLUMN,
          columnName: 'groupByColumn',
        },
      ],
    };

    const queryStatement = getAggQueryStatement(
      tableId,
      templateType,
      columnConfigs,
      undefined, // sorting
      undefined, // filterState
      undefined, // baseFilters
      undefined, // selectedColumns
      groupByColumnList,
    );

    expect(queryStatement.statement.groupBy).toEqual(expectedGroupByClause);
  });
  it('should generate a query statement with empty where clause when no filters are provided', () => {
    const tableId = 'test_table';
    const templateType = UITableConfigTemplateTypeEnum.Query;
    const baseFilters: FilterInterface[] = [];
    const filterState: FilterInterface[] = [];
    const queryStatement = getQueryStatement(
      tableId,
      templateType,
      undefined, // size
      undefined, // offset
      undefined, // sorting
      undefined, // selectedColumns
      filterState,
      baseFilters,
    );

    expect(queryStatement.statement.where).toEqual(null);
  });
});

// Test for getSelectQueryStatement function
describe('getSelectQueryStatement', () => {
  it('should return a select query statement object', () => {
    const result = getSelectQueryStatement({
      tableId: 'table1',
      templateType: UITableConfigTemplateTypeEnum.Query,
      fields: [{ type: Field.COLUMN }, { type: Field.COLUMN }],
      size: 10,
      offset: 0,
      sorting: [],
      selectedColumns: ['column1'],
      filterState: [],
      baseFilters: [],
      groupByColumnList: [],
      selectedRowIds: [],
      uniqueColumnKey: 'id',
    });
    expect(result).toBeDefined();
  });
  it('should generate a query statement with where clause', () => {
    const tableId = 'test_table';
    const templateType = UITableConfigTemplateTypeEnum.Query;
    const expectedWhereClause = {
      clause: Clause.WHERE,
      filter: [
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              lhs: { type: Field.COLUMN, columnName: 'column1' },
              comparisonOp: ComparisonOp.I_LIKE,
              rhs: { type: Field.CONSTANT, value: 'value1', dataType: FieldDataTypeEnum.String },
            },
          ],
        },
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              lhs: { type: Field.COLUMN, columnName: 'column2' },
              comparisonOp: ComparisonOp.I_LIKE,
              rhs: { type: Field.CONSTANT, value: 'value2', dataType: FieldDataTypeEnum.String },
            },
          ],
        },
      ],
    };

    const queryStatement = getSelectQueryStatement({
      tableId,
      templateType,
      baseFilters,
      filterState,
    });

    expect(queryStatement.statement.where).toEqual(expectedWhereClause);
  });

  it('should generate a query statement with order by clause', () => {
    const tableId = 'test_table';
    const templateType = UITableConfigTemplateTypeEnum.Query;
    const sorting = [{ id: 'column1', desc: true }];
    const expectedOrderByClause = [
      {
        clause: Clause.ORDER_BY,
        field: {
          type: Field.COLUMN,
          columnName: 'column1',
        },
        direction: Direction.DESC,
      },
    ];

    const queryStatement = getSelectQueryStatement({
      tableId,
      templateType,
      sorting,
    });

    expect(queryStatement.statement.orderBy).toEqual(expectedOrderByClause);
  });

  it('should generate a query statement with group by clause', () => {
    const tableId = 'test_table';
    const templateType = UITableConfigTemplateTypeEnum.Query;
    const groupByColumnList = ['groupByColumn'];
    const expectedGroupByClause = {
      clause: Clause.GROUP_BY,
      fields: [
        {
          type: Field.COLUMN,
          columnName: 'groupByColumn',
        },
      ],
    };

    const queryStatement = getSelectQueryStatement({
      tableId,
      templateType,
      groupByColumnList,
    });

    expect(queryStatement.statement.groupBy).toEqual(expectedGroupByClause);
  });

  it('should generate a query statement with all clauses', () => {
    const tableId = 'test_table';
    const templateType = UITableConfigTemplateTypeEnum.Query;
    const sorting = [{ id: 'column1', desc: true }];
    const groupByColumnList = ['groupByColumn'];
    const expectedWhereClause = {
      clause: Clause.WHERE,
      filter: [
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              lhs: { type: Field.COLUMN, columnName: 'column1' },
              comparisonOp: ComparisonOp.I_LIKE,
              rhs: { type: Field.CONSTANT, value: 'value1', dataType: FieldDataTypeEnum.String },
            },
          ],
        },
        {
          exp: Expression.ENCAPSULATE,
          logicalOp: LogicalOp.AND,
          filters: [
            {
              exp: Expression.FILTER,
              logicalOp: LogicalOp.AND,
              lhs: { type: Field.COLUMN, columnName: 'column2' },
              comparisonOp: ComparisonOp.I_LIKE,
              rhs: { type: Field.CONSTANT, value: 'value2', dataType: FieldDataTypeEnum.String },
            },
          ],
        },
      ],
    };
    const expectedOrderByClause = [
      {
        clause: Clause.ORDER_BY,
        field: {
          type: Field.COLUMN,
          columnName: 'column1',
        },
        direction: Direction.DESC,
      },
    ];
    const expectedGroupByClause = {
      clause: Clause.GROUP_BY,
      fields: [
        {
          type: Field.COLUMN,
          columnName: 'groupByColumn',
        },
      ],
    };

    const queryStatement = getSelectQueryStatement({
      tableId,
      templateType,
      baseFilters,
      filterState,
      sorting,
      groupByColumnList,
    });

    expect(queryStatement.statement.where).toEqual(expectedWhereClause);
    expect(queryStatement.statement.orderBy).toEqual(expectedOrderByClause);
    expect(queryStatement.statement.groupBy).toEqual(expectedGroupByClause);
  });
});
