import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { AppliedFilters } from './AppliedFilters';
import { SelectedFiltersV2 } from '@cleartax/mint';
import { FieldDataTypeEnum } from 'clients/data-browser-api';
import { FilterInterface } from 'components/Filter/types';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';
import { ComparisonOp } from 'containers/ClearDataBrowser/types/ComparisonOp';
import { Expression } from 'containers/ClearDataBrowser/types/Expression';
import * as Styles from './AppliedFilterStyles.module.scss';

// Mock dependencies
jest.mock('@cleartax/mint', () => ({
  SelectedFiltersV2: jest.fn(({ className }) => <div className={className} />),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('AppliedFilters', () => {
  const mockOnFilterClear = jest.fn();
  const mockColumnSchema = {
    col1: { displayName: 'Column 1' },
  };
  const mockFilters: FilterInterface[] = [
    {
      lhs: { columnName: 'col1', type: FieldDataTypeEnum.String },
      comparisonOp: ComparisonOp.EQ,
      rhs: { value: 'value1' },
      exp: Expression.FILTER,
      logicalOp: LogicalOp.AND,
    },
  ];

  const renderComponent = (props = {}) => {
    const defaultProps = {
      filters: mockFilters,
      columnSchema: mockColumnSchema,
      onFilterClear: mockOnFilterClear,
    };
    return render(<AppliedFilters {...defaultProps} {...props} />);
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', () => {
    const { container } = renderComponent();
    expect(container).toBeInTheDocument();
  });

  it('should display the correct filters', () => {
    renderComponent();
    expect(SelectedFiltersV2).toHaveBeenCalledWith(
      expect.objectContaining({
        className: Styles['applied-filter-container'],
        closable: false,
        filtersApplied: [
          {
            identifier: '0',
            name: 'Column 1',
            value: '= value1',
            closable: false,
          },
        ],
        onClearAllClick: expect.any(Function),
        showClearAll: false,
        size: 'sm',
      }),
      {},
    );
  });

  it('should format delimited values correctly', () => {
    const mockFiltersWithDelimitedValues: FilterInterface[] = [
      {
        lhs: { columnName: 'col1', type: FieldDataTypeEnum.String },
        comparisonOp: ComparisonOp.EQ,
        rhs: { value: 'value1,value2,value3,value4' },
        exp: Expression.FILTER,
        logicalOp: LogicalOp.AND,
      },
    ];
    renderComponent({ filters: mockFiltersWithDelimitedValues });
    expect(SelectedFiltersV2).toHaveBeenCalledWith(
      expect.objectContaining({
        className: Styles['applied-filter-container'],
        closable: false,
        filtersApplied: [
          {
            identifier: '0',
            name: 'Column 1',
            value: '= value1,value2,value3 and 1 More',
            closable: false,
          },
        ],
        onClearAllClick: expect.any(Function),
        showClearAll: false,
        size: 'sm',
      }),
      {},
    );
  });
});
