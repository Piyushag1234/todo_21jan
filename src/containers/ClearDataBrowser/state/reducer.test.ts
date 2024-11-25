import { dataBrowserTableReducer, initialTableState } from './reducer';
import { TableActions } from './actions';
import { Actions } from './types';
import { FieldConfigDataTypeEnum, FieldDataTypeEnum } from 'clients/data-browser-api';
import { LogicalOp } from '../types/LogicalOp';
import { ComparisonOp } from '../types/ComparisonOp';

describe('dataBrowserTableReducer', () => {
  it('should return the initial state when action type does not match', () => {
    const action = { type: 'UNKNOWN_ACTION' } as unknown as Actions;
    const newState = dataBrowserTableReducer(initialTableState, action);
    expect(newState).toEqual(initialTableState);
  });

  it('should handle UPDATE_TABLE_DATA', () => {
    const action = { type: TableActions.UPDATE_TABLE_DATA, data: { key: 'value' } } as Actions;
    const expectedState = { ...initialTableState, tableData: { key: 'value' } };
    const newState = dataBrowserTableReducer(initialTableState, action);
    expect(newState).toEqual(expectedState);
  });

  it('should handle UPDATE_TABLE_COLUMNS', () => {
    const action = { type: TableActions.UPDATE_TABLE_COLUMNS, columns: ['column1', 'column2'] } as Actions;
    const expectedState = { ...initialTableState, tableColumns: ['column1', 'column2'] };
    const newState = dataBrowserTableReducer(initialTableState, action);
    expect(newState).toEqual(expectedState);
  });

  it('should handle UPDATE_COLUMN_CONFIG', () => {
    const action = {
      type: TableActions.UPDATE_COLUMN_CONFIG,
      columnConfig: { configKey: { column: { name: 'configValue', type: FieldConfigDataTypeEnum.String } } },
    } as Actions;
    const expectedState = {
      ...initialTableState,
      columnConfig: {
        configKey: {
          column: {
            name: 'configValue',
            type: FieldConfigDataTypeEnum.String,
          },
        },
      },
    };
    const newState = dataBrowserTableReducer(initialTableState, action);
    expect(newState).toEqual(expectedState);
  });

  it('should handle UPDATE_TABLE_FILTER', () => {
    const action = {
      type: TableActions.UPDATE_TABLE_FILTER,
      tableFilter: [
        {
          exp: 'exp1',
          logicalOp: LogicalOp.AND,
          lhs: { type: FieldDataTypeEnum.String, columnName: 'column1' },
          comparisonOp: ComparisonOp.EQ,
          rhs: { value: 'value1' },
        },
        {
          exp: 'exp2',
          logicalOp: LogicalOp.OR,
          lhs: { type: FieldDataTypeEnum.String, columnName: 'column2' },
          comparisonOp: ComparisonOp.NE,
        },
      ],
    } as Actions;
    const expectedState = {
      ...initialTableState,
      tableFilter: [
        {
          exp: 'exp1',
          logicalOp: LogicalOp.AND,
          lhs: { type: FieldDataTypeEnum.String, columnName: 'column1' },
          comparisonOp: ComparisonOp.EQ,
          rhs: { value: 'value1' },
        },
        {
          exp: 'exp2',
          logicalOp: LogicalOp.OR,
          lhs: { type: FieldDataTypeEnum.String, columnName: 'column2' },
          comparisonOp: ComparisonOp.NE,
        },
      ],
    };
    const newState = dataBrowserTableReducer(initialTableState, action);
    expect(newState).toEqual(expectedState);
  });

  it('should handle UPDATE_SORT_STATE', () => {
    const action = {
      type: TableActions.UPDATE_SORT_STATE,
      tableSort: [
        { id: 'id1', desc: false },
        { id: 'id2', desc: true },
      ],
    } as Actions;
    const expectedState = {
      ...initialTableState,
      tableSort: [
        { id: 'id1', desc: false },
        { id: 'id2', desc: true },
      ],
    };
    const newState = dataBrowserTableReducer(initialTableState, action);
    expect(newState).toEqual(expectedState);
  });

  it('should handle UPDATE_SELECTED_ROWS', () => {
    const action = {
      type: TableActions.UPDATE_SELECTED_ROWS,
      selectedRows: [{ id: 'row1' }, { id: 'row2' }],
    } as Actions;
    const expectedState = { ...initialTableState, selectedRows: [{ id: 'row1' }, { id: 'row2' }] };
    const newState = dataBrowserTableReducer(initialTableState, action);
    expect(newState).toEqual(expectedState);
  });

  it('should handle TOGGLE_ALL_ROWS_SELECTED', () => {
    const action = { type: TableActions.TOGGLE_ALL_ROWS_SELECTED, allRowsSelected: true } as Actions;
    const expectedState = { ...initialTableState, allRowsSelected: true };
    const newState = dataBrowserTableReducer(initialTableState, action);
    expect(newState).toEqual(expectedState);
  });
});
