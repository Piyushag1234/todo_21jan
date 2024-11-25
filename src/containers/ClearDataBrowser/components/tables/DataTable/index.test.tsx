import React from 'react';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DataTable from '../DataTable';
import { VirtualTableProps } from '../VirtualTable/types';
import { UITableConfigTemplateTypeEnum } from 'clients/data-browser-api';
import { Tenant } from '../TableContainer/types';
import { fetchTableData } from 'containers/ClearDataBrowser/clients/api-wrapper';

jest.mock('utils/common', () => ({
  getOrgIdFromStorage: jest.fn(() => 'org-id'),
  getWorkspaceIdFromStorage: jest.fn(() => 'workspace-id'),
}));

jest.mock('containers/ClearDataBrowser/clients/api-wrapper', () => ({
  fetchTableData: jest.fn().mockResolvedValue({ data: [] }),
}));

jest.mock('@tanstack/react-table', () => ({
  ...jest.requireActual('@tanstack/react-table'),
  useReactTable: jest.fn(() => ({
    getHeaderGroups: jest.fn(() => []),
    getRowModel: jest.fn(() => ({ rows: [] })),
  })),
}));

jest.mock('containers/ClearDataBrowser/views/Loading/LoadingState', () => () => <div>Loading...</div>);
jest.mock('containers/ClearDataBrowser/views/NoResultsView', () => () => <div>No Results</div>);

afterEach(() => {
  jest.clearAllMocks();
});

const queryClient = new QueryClient();

const renderWithClient = (ui: React.ReactElement) => {
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
};

describe('DataTable', () => {
  const defaultProps: VirtualTableProps = {
    columns: [],
    pinnedColumns: { left: [], right: [] },
    hiddenColumns: {},
    tableId: 'table-id',
    filterState: [],
    containerClassname: '',
    tenant: Tenant.DEFAULT,
    templateType: UITableConfigTemplateTypeEnum.View,
    baseFilters: [],
    rlsToken: 'rls-token',
    columnFields: undefined,
    loading: { loadingText: 'Loading...', loadingSubtext: 'Please wait' },
    tableHeight: '600px',
    tableClassName: '',
    sortState: [],
    reloadData: false,
    groupConfigs: [],
    dispatch: function (action: any): void {
      throw new Error('Function not implemented.');
    },
  };

  it('renders loading state', () => {
    renderWithClient(<DataTable {...defaultProps} />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders no results view when there are no rows', () => {
    renderWithClient(<DataTable {...defaultProps} />);
    expect(screen.getByText('No Results')).toBeInTheDocument();
  });

  it('fetches data on mount', () => {
    renderWithClient(<DataTable {...defaultProps} />);
    expect(fetchTableData).toHaveBeenCalledWith(
      expect.objectContaining({
        xOrganisationId: 'org-id',
        xWorkspaceId: 'workspace-id',
        xTenantName: Tenant.DEFAULT,
        rlsToken: 'rls-token',
        selectQueryRequest: expect.any(Object),
      }),
    );
  });

  it('refetches data when reloadData changes', () => {
    const { rerender } = renderWithClient(<DataTable {...defaultProps} reloadData={false} />);
    rerender(
      <QueryClientProvider client={queryClient}>
        <DataTable {...defaultProps} reloadData={true} />
      </QueryClientProvider>,
    );
    expect(fetchTableData).toHaveBeenCalledTimes(2);
  });
});
