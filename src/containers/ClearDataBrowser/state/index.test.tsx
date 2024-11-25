import { DataBrowserTableProvider, useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import { initialTableState } from 'containers/ClearDataBrowser/state/reducer';
import { renderHook, act } from '@testing-library/react-hooks';
import { FilterInterface } from 'components/Filter/types';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';
import React from 'react';
import { Expression } from '../types/Expression';
import { ComparisonOp } from '../types/ComparisonOp';
import { FieldDataTypeEnum } from 'clients/data-browser-api';
import { LogicalOp } from '../types/LogicalOp';

describe('DataBrowserTableContext', () => {
  it('should provide the correct initial context value', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <DataBrowserTableProvider>{children}</DataBrowserTableProvider>
    );
    const mockInitialTableState = {
      ...initialTableState,
      tableFilter: undefined,
    };
    const { result } = renderHook(() => useDataBrowserTableState(), { wrapper });

    expect(result.current.tableState).toEqual(mockInitialTableState);
    expect(result.current.dispatchDataBrowserTableState).toBeInstanceOf(Function);
  });

  it('should update context value correctly when actions are dispatched', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <DataBrowserTableProvider>{children}</DataBrowserTableProvider>
    );

    const { result } = renderHook(() => useDataBrowserTableState(), { wrapper });

    const newFilter: FilterInterface[] = [
      {
        exp: Expression.FILTER,
        logicalOp: LogicalOp.AND,
        lhs: { columnName: 'col1', type: FieldDataTypeEnum.String },
        comparisonOp: ComparisonOp.EQ,
        rhs: { value: 'value1' },
      },
    ];
    act(() => {
      result.current.dispatchDataBrowserTableState({
        type: TableActions.UPDATE_TABLE_FILTER,
        tableFilter: newFilter,
      });
    });

    expect(result.current.tableState.tableFilter).toEqual(newFilter);
  });
});
