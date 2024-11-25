import React from 'react';
import { render } from '@testing-library/react';
import { TableBody } from './TableBody';
import { Virtualizer } from '@tanstack/react-virtual';
import { Row } from '@tanstack/react-table';

// Mock the necessary functions and components
jest.mock('containers/ClearDataBrowser/components/tables/TableContainer/utils', () => ({
  getCommonPinningStyles: jest.fn(() => ({})),
}));
afterEach(() => {
  jest.clearAllMocks();
});

const mockRowVirtualizer = {
  getTotalSize: jest.fn(() => 500),
  getVirtualItems: jest.fn(() => [
    { index: 0, start: 0 },
    { index: 1, start: 50 },
  ]),
  measureElement: jest.fn(),
} as unknown as Virtualizer<HTMLDivElement, Element>;

const mockRows = [
  {
    id: 'row1',
    getVisibleCells: jest.fn(() => [
      {
        id: 'cell1',
        column: {
          columnDef: { cell: 'Cell 1', meta: { cellAlign: 'left' } },
          getSize: jest.fn(() => 100),
        },
        getContext: jest.fn(),
      },
    ]),
  } as unknown as Row<{
    id: string;
    getVisibleCells: () => {
      id: string;
      column: { columnDef: { cell: string; meta: { cellAlign: string } }; getSize: () => number };
      getContext: () => void;
    }[];
  }>,
  {
    id: 'row2',
    getVisibleCells: jest.fn(() => [
      {
        id: 'cell2',
        column: {
          columnDef: { cell: 'Cell 2', meta: { cellAlign: 'right' } },
          getSize: jest.fn(() => 100),
        },
        getContext: jest.fn(),
      },
    ]),
  } as unknown as Row<{
    id: string;
    getVisibleCells: () => {
      id: string;
      column: { columnDef: { cell: string; meta: { cellAlign: string } }; getSize: () => number };
      getContext: () => void;
    }[];
  }>,
];

describe('TableBody', () => {
  it('should render without crashing', () => {
    const { container } = render(
      <TableBody rowVirtualizer={mockRowVirtualizer} rows={mockRows} fetchingPage={false} fetchingNewQuery={false} />,
    );
    expect(container).toBeInTheDocument();
  });

  it('should render the correct number of rows', () => {
    const { getAllByRole } = render(
      <TableBody rowVirtualizer={mockRowVirtualizer} rows={mockRows} fetchingPage={false} fetchingNewQuery={false} />,
    );
    expect(getAllByRole('row')).toHaveLength(mockRows.length);
  });

  it('should render the correct number of cells per row', () => {
    const { getAllByRole } = render(
      <TableBody rowVirtualizer={mockRowVirtualizer} rows={mockRows} fetchingPage={false} fetchingNewQuery={false} />,
    );
    const rows = getAllByRole('row');
    rows.forEach((row, index) => {
      expect(row.querySelectorAll('td')).toHaveLength(mockRows[index].getVisibleCells().length);
    });
  });

  it('should apply the correct styles to rows and cells', () => {
    const { getAllByRole } = render(
      <TableBody rowVirtualizer={mockRowVirtualizer} rows={mockRows} fetchingPage={false} fetchingNewQuery={false} />,
    );
    const rows = getAllByRole('row');
    rows.forEach((row, index) => {
      expect(row).toHaveStyle(`transform: translateY(${mockRowVirtualizer.getVirtualItems()[index].start}px)`);
      const cells = row.querySelectorAll('td');
      cells.forEach((cell, cellIndex) => {
        expect(cell).toHaveStyle(`min-width: ${mockRows[index].getVisibleCells()[cellIndex].column.getSize()}px`);
      });
    });
  });
});
