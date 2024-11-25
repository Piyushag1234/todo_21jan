import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useReactTable } from '@tanstack/react-table';
import VirtualTablePinned from './VirtualTablePin';
import { fetchTableData } from 'containers/ClearDataBrowser/clients/api-wrapper';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';
import { Tenant } from '../TableContainer/types';

jest.mock('@tanstack/react-query', () => ({
  useInfiniteQuery: jest.fn(),
}));

jest.mock('@tanstack/react-table', () => ({
  useReactTable: jest.fn(),
  createColumnHelper: jest.fn(),
  getCoreRowModel: jest.fn().mockReturnValue({ rows: [] }),
}));

jest.mock('containers/ClearDataBrowser/clients/api-wrapper', () => ({
  fetchTableData: jest.fn(),
}));

jest.mock('utils/common', () => ({
  getOrgIdFromStorage: jest.fn(),
  getWorkspaceIdFromStorage: jest.fn(),
}));

afterEach(() => {
  jest.clearAllMocks();
});

describe('VirtualTablePinned', () => {
  const defaultProps = {
    columns: [],
    enableManualPinning: false,
    dispatch: jest.fn(),
    tenant: Tenant.DEFAULT,
    rlsToken: 'testToken',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (getOrgIdFromStorage as jest.Mock).mockReturnValue('testOrgId');
    (getWorkspaceIdFromStorage as jest.Mock).mockReturnValue('testWorkspaceId');
    (useInfiniteQuery as jest.Mock).mockImplementation(() => {
      fetchTableData({
        xOrganisationId: 'testOrgId',
        xWorkspaceId: 'testWorkspaceId',
        selectQueryRequest: {},
        xTenantName: Tenant.DEFAULT,
        rlsToken: 'testToken',
      });
      return {
        data: { pages: [{ data: { rows: [], rowCount: 0 } }] },
        fetchNextPage: jest.fn(),
        isFetching: false,
        isLoading: false,
        isFetchingNextPage: false,
        isFetchingPreviousPage: false,
        refetch: jest.fn(),
      };
    });
    (fetchTableData as jest.Mock).mockResolvedValue({ data: { rows: [], rowCount: 0 } });
    (useReactTable as jest.Mock).mockReturnValue({
      getHeaderGroups: jest.fn().mockReturnValue([]),
      getRowModel: jest.fn().mockReturnValue({ rows: [] }),
      getSelectedRowModel: jest.fn().mockReturnValue({ flatRows: [] }),
      onSortingChange: jest.fn((sortingUpdater) => {
        if (typeof sortingUpdater === 'function') {
          return sortingUpdater([]);
        }
        return sortingUpdater;
      }),
      onRowSelectionChange: jest.fn(),
      fetchMoreData: jest.fn(),
    });
  });

  it('should render without crashing', () => {
    render(<VirtualTablePinned {...defaultProps} />);
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('should fetch data on mount', async () => {
    await act(async () => {
      render(<VirtualTablePinned {...defaultProps} />);
    });
    await waitFor(() => {
      expect(fetchTableData).toHaveBeenCalled();
    });
  });

  it('should handle row selection changes', () => {
    render(<VirtualTablePinned {...defaultProps} />);
    const rowSelectionHandler = (useReactTable as jest.Mock).mock.calls[0][0].onRowSelectionChange;
    act(() => {
      rowSelectionHandler({ row1: true });
    });
    expect(defaultProps.dispatch).toHaveBeenCalledWith({
      type: TableActions.UPDATE_SELECTED_ROWS,
      selectedRows: [],
    });
  });
});
