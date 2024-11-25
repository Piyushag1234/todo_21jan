import React from 'react';
import { render } from '@testing-library/react';
import AggregateTable from './AggregateTable';
import { AggregateTableProps } from './types';

// Mock dependencies
jest.mock('@tanstack/react-table', () => ({
  flexRender: jest.fn(),
  getCoreRowModel: jest.fn(),
  useReactTable: jest.fn(() => ({
    getHeaderGroups: jest.fn(() => [
      {
        id: 'headerGroup1',
        headers: [
          {
            id: 'header1',
            column: { columnDef: { header: 'Header 1', meta: {} }, getSize: jest.fn(() => 100) },
            isPlaceholder: false,
            getContext: jest.fn(),
          },
        ],
      },
    ]),
    getRowModel: jest.fn(() => ({
      rows: [
        {
          id: 'row1',
          getVisibleCells: jest.fn(() => [
            {
              id: 'cell1',
              column: { columnDef: { cell: () => 'Cell 1', meta: {} }, getSize: jest.fn(() => 100) },
              getContext: jest.fn(),
            },
          ]),
        },
      ],
    })),
  })),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('AggregateTable', () => {
  const defaultProps: AggregateTableProps = {
    data: [{ id: 1, name: 'Test' }],
    columns: [{ id: 'name', header: 'Name', accessorKey: 'name' }],
    isLoadingData: false,
    containerClassname: '',
  };

  const renderComponent = (props: Partial<AggregateTableProps> = {}) => {
    return render(<AggregateTable {...defaultProps} {...props} />);
  };

  it('should render correctly', () => {
    const { container } = renderComponent();
    expect(container).toBeInTheDocument();
  });

  it('should display loading spinner when isLoadingData is true', () => {
    const { getByTestId } = renderComponent({ isLoadingData: true });
    const loadingElement = getByTestId('loading-spinner');
    expect(loadingElement).toBeInTheDocument();
  });

  it('should display table rows when isLoadingData is false', () => {
    const { getByTestId } = renderComponent({ isLoadingData: false });
    const rowElement = getByTestId('agg-table-row');
    expect(rowElement).toBeInTheDocument();
  });

  it('should return null when data is not provided', () => {
    const { container } = renderComponent({ data: [] });
    const tdElement = container.querySelector('td');
    expect(tdElement ? tdElement.children : []).toHaveLength(0);
  });
});
