import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import Header from './index';
import Actions from 'containers/ClearDataBrowser/components/Actions/Actions';
import { FieldConfigDataTypeEnum, FieldDataTypeEnum, UITableConfigTemplateTypeEnum } from 'clients/data-browser-api';
import { Tenant } from '../tables/TableContainer/types';

// Mock dependencies
jest.mock('@cleartax/mint', () => ({
  Button: jest.fn(({ onClick, text }) => <button onClick={onClick}>{text}</button>),
  If: jest.fn(({ condition, children }) => (condition ? children : null)),
  Stack: jest.fn(({ children }) => <div>{children}</div>),
}));
jest.mock('@cleartax/icons', () => ({
  FunnelIcon: jest.fn(() => <div>FunnelIcon</div>),
}));
jest.mock('containers/ClearDataBrowser/components/Actions/Actions', () => jest.fn(() => <div>Actions</div>));
afterEach(() => {
  jest.clearAllMocks();
});

describe('Header', () => {
  const mockOnFilterClick = jest.fn();
  const defaultProps = {
    filterProps: {
      showTableFilter: true,
      showAppliedFilters: true,
      onFilterClick: jest.fn(),
    },
    actionProps: {
      showTableActions: true,
      columnSchema: {
        column1: {
          displayName: 'Company Code',
          columnType: FieldConfigDataTypeEnum.String,
          columnDataType: FieldDataTypeEnum.String,
        },
      },
      tableId: 'testTableId',
      tenant: Tenant.DEFAULT,
      rlsToken: 'testRlsToken',
      templateType: UITableConfigTemplateTypeEnum.Query,
    },
    tableDataLoaded: true,
    customTimeComponent: null,
    baseFilters: [],
  };

  const renderComponent = (props = {}) => render(<Header {...defaultProps} {...props} />);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', () => {
    const { container } = renderComponent();
    expect(container).toBeInTheDocument();
  });

  it('should render Filter button when showTableFilter and tableDataLoaded are true', () => {
    const { getByText } = renderComponent({
      filterProps: { ...defaultProps.filterProps, onFilterClick: mockOnFilterClick },
    });
    expect(getByText('Filter')).toBeInTheDocument();
  });

  it('should not render Filter button when showTableFilter is false', () => {
    const { queryByText } = renderComponent({
      filterProps: { showTableFilter: false, onFilterClick: mockOnFilterClick },
    });
    expect(queryByText('Filter')).not.toBeInTheDocument();
  });

  it('should call onFilterClick when Filter button is clicked', () => {
    const { getByText } = renderComponent({
      filterProps: { ...defaultProps.filterProps, onFilterClick: mockOnFilterClick },
    });
    fireEvent.click(getByText('Filter'));
    expect(mockOnFilterClick).toHaveBeenCalled();
  });

  it('should render Actions component with correct props', () => {
    renderComponent();
    expect(Actions).toHaveBeenCalledWith(
      expect.objectContaining({
        ...defaultProps.actionProps,
        baseFilters: defaultProps.baseFilters,
      }),
      {},
    );
  });
});
