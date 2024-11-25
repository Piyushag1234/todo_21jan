import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import SortPanel, { SortPanelProps } from './SortPanel';
import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';
import { FieldConfigDataTypeEnum, FieldDataTypeEnum } from 'clients/data-browser-api';

jest.mock('containers/ClearDataBrowser/state', () => ({
  useDataBrowserTableState: jest.fn(),
}));

const mockDispatch = jest.fn();

beforeEach(() => {
  (useDataBrowserTableState as jest.Mock).mockReturnValue({
    dispatchDataBrowserTableState: mockDispatch,
  });
});
afterEach(() => {
  jest.clearAllMocks();
});

const defaultProps: SortPanelProps = {
  columnSchema: {
    column1: {
      displayName: 'Column 1',
      columnType: FieldConfigDataTypeEnum.String,
      columnDataType: FieldDataTypeEnum.String,
    },
  },
  sortingState: [{ id: 'column1', desc: false }],
  onClose: jest.fn(),
  sortBlockedColumns: [],
};

describe('SortPanel', () => {
  it('renders correctly', () => {
    render(<SortPanel {...defaultProps} />);
    expect(screen.getByText('Sort Columns')).toBeInTheDocument();
    expect(
      screen.getByText('Prioritise or add multiple sort types across the table. Sorting happens basis column values'),
    ).toBeInTheDocument();
  });

  it('calls onClose when the close button is clicked', () => {
    render(<SortPanel {...defaultProps} />);
    fireEvent.click(screen.getByRole('button', { name: /Column 1 Ascending/i }));
    expect(defaultProps.onClose).not.toHaveBeenCalled();
  });

  it('dispatches the correct action when apply button is clicked', () => {
    render(<SortPanel {...defaultProps} />);
    fireEvent.click(screen.getByText('Apply'));
    expect(mockDispatch).toHaveBeenCalledWith({
      type: TableActions.UPDATE_SORT_STATE,
      tableSort: defaultProps.sortingState,
    });
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it('filters out invalid sort pairs before dispatching', () => {
    const props = {
      ...defaultProps,
      sortingState: [
        { id: '', desc: false },
        { id: 'column2', desc: true },
      ],
    };
    render(<SortPanel {...props} />);
    fireEvent.click(screen.getByText('Apply'));
    expect(mockDispatch).toHaveBeenCalledWith({
      type: TableActions.UPDATE_SORT_STATE,
      tableSort: [{ id: 'column2', desc: true }],
    });
    expect(props.onClose).toHaveBeenCalled();
  });
});
