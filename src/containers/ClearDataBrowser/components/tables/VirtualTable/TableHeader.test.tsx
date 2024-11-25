import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { TableHeader, TableHeaderSortIcon } from './TableHeader';
import { HeaderGroup } from '@tanstack/react-table';

// Mock the necessary functions and components
jest.mock('containers/ClearDataBrowser/components/tables/TableContainer/utils', () => ({
  getColumnRelativeDepth: jest.fn(() => 1),
  getCommonPinningStyles: jest.fn(() => ({})),
  getHeaderRowSpan: jest.fn(() => 1),
}));

jest.mock('containers/ClearDataBrowser/styles/DataBrowserTableStyles.module.scss', () => ({
  'virtual-thead': 'virtual-thead',
  'sorted-state-header-span': 'sorted-state-header-span',
}));

jest.mock('../../SortPanel/constants', () => ({
  SORT_ASCENDING_ICON: () => <span>ASC</span>,
  SORT_DESCENDING_ICON: () => <span>DESC</span>,
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('TableHeaderSortIcon', () => {
  it('should render ascending icon when sortDirection is "asc"', () => {
    const { getByText } = render(<TableHeaderSortIcon sortDirection='asc' />);
    expect(getByText('ASC')).toBeInTheDocument();
  });

  it('should render descending icon when sortDirection is "desc"', () => {
    const { getByText } = render(<TableHeaderSortIcon sortDirection='desc' />);
    expect(getByText('DESC')).toBeInTheDocument();
  });

  it('should render nothing when sortDirection is false', () => {
    const { container } = render(<TableHeaderSortIcon sortDirection={false} />);
    expect(container.firstChild).toBeNull();
  });
});
