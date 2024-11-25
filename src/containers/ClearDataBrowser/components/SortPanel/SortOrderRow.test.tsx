import React from 'react';
import { render, fireEvent, queryAllByText } from '@testing-library/react';
import SortOrderRow, { SortOrderRowProps } from './SortOrderRow';
import { ColumnSchema } from 'components/Filter/types';
import { FieldConfigDataTypeEnum, FieldDataTypeEnum } from 'clients/data-browser-api';

describe('SortOrderRow', () => {
  const schema: ColumnSchema = {
    column1: {
      displayName: 'Company Code',
      columnType: FieldConfigDataTypeEnum.String,
      columnDataType: FieldDataTypeEnum.String,
    },
    column2: {
      displayName: 'Fiscal Code',
      columnType: FieldConfigDataTypeEnum.String,
      columnDataType: FieldDataTypeEnum.String,
    },
  };

  const defaultProps: SortOrderRowProps = {
    schema,
    onDelete: jest.fn(),
    selectedOptions: [],
    index: 0,
    onOptionChange: jest.fn(),
    sortPairs: [{ id: 'column1', desc: true }],
    setSortPairs: jest.fn(),
    sortBlockedColumns: [],
  };

  it('renders correctly', () => {
    render(<SortOrderRow {...defaultProps} />);
    const { getAllByText } = render(<SortOrderRow {...defaultProps} />);
    expect(getAllByText('Company Code')[0]).toBeInTheDocument();
  });

  it('calls onDelete when delete icon is clicked', () => {
    const props = {
      ...defaultProps,
      onDelete: jest.fn(),
    };
    const { getByTestId } = render(<SortOrderRow {...props} />);
    const deleteIcon = getByTestId('delete-icon');
    expect(deleteIcon).not.toBeNull();
    fireEvent.click(deleteIcon);
    expect(props.onDelete).toHaveBeenCalled();
  });

  it('calls onOptionChange when a new option is selected', () => {
    const { getByText, getAllByText } = render(<SortOrderRow {...defaultProps} />);
    fireEvent.click(getAllByText('Company Code')[0]);
    fireEvent.click(getByText('Fiscal Code'));
    expect(defaultProps.onOptionChange).toHaveBeenCalledWith(0, 'column2');
  });

  it('calls setSortPairs with correct values when sort direction is changed', () => {
    const { getByRole } = render(<SortOrderRow {...defaultProps} />);
    fireEvent.click(getByRole('button', { name: /Descending/i }));
    expect(defaultProps.setSortPairs).toHaveBeenCalledWith([{ id: 'column1', desc: false }]);
  });

  it('filters available options correctly', () => {
    const props = {
      ...defaultProps,
      selectedOptions: ['column1'],
      sortBlockedColumns: ['column2'],
    };
    const { container, queryByText } = render(<SortOrderRow {...props} />);
    expect(queryAllByText(container, 'Company Code').length).toBeGreaterThan(0);
    expect(queryByText('Fiscal Code')).not.toBeInTheDocument();
  });
});
