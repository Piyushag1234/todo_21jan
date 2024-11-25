import React from 'react';
import { render } from '@testing-library/react';
import NativeFilterSidebarWrapper from './index';
import { FilterSidebar } from '@cleartax/mint';
import { useFilterConfig } from 'containers/ClearDataBrowser/queries/tableV2Controller';
import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';
import { FieldConfigDataTypeEnum, FieldDataTypeEnum, UITableConfigDataTypeEnum } from 'clients/data-browser-api';
import { Tenant } from '../tables/TableContainer/types';

// Mock dependencies
jest.mock('@cleartax/mint', () => ({
  FilterSidebar: jest.fn(() => <div />),
}));
jest.mock('containers/ClearDataBrowser/queries/tableV2Controller', () => ({
  useFilterConfig: jest.fn(),
}));
jest.mock('containers/ClearDataBrowser/state', () => ({
  useDataBrowserTableState: jest.fn(),
}));
jest.mock('utils/common', () => ({
  getOrgIdFromStorage: jest.fn(() => 'org-id'),
  getWorkspaceIdFromStorage: jest.fn(() => 'workspace-id'),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('NativeFilterSidebarWrapper', () => {
  const mockDispatch = jest.fn();
  const mockOnClose = jest.fn();
  const mockColumnSchema = {
    col1: {
      displayName: 'Column 1',
      columnType: FieldConfigDataTypeEnum.String,
      columnDataType: FieldDataTypeEnum.String,
    },
  };
  const mockFilterConfigData = { data: {} };

  beforeEach(() => {
    jest.clearAllMocks();
    (useDataBrowserTableState as jest.Mock).mockReturnValue({ dispatchDataBrowserTableState: mockDispatch });
    (useFilterConfig as jest.Mock).mockReturnValue({ data: mockFilterConfigData, isFetching: false, isError: false });
  });

  const renderComponent = (props = {}) => {
    const defaultProps = {
      isOpen: true,
      columnSchema: mockColumnSchema,
      tenant: Tenant.DEFAULT,
      dataType: UITableConfigDataTypeEnum.Gl,
      idempotentKey: 'idempotentKey',
      onClose: mockOnClose,
    };
    return render(<NativeFilterSidebarWrapper {...defaultProps} {...props} />);
  };

  it('should render correctly', () => {
    const { container } = renderComponent();
    expect(container).toBeInTheDocument();
  });

  it('should render FilterSidebar with correct props', () => {
    renderComponent();
    expect(FilterSidebar).toHaveBeenCalledWith(
      expect.objectContaining({
        config: expect.any(Object),
        filterTextConfig: expect.any(Object),
        onApplyClick: expect.any(Function),
        visibility: 'OPEN',
        alwaysEnableApplyButton: true,
        variant: 'APPLY_BUTTON',
        onDrawerClose: mockOnClose,
      }),
      {},
    );
  });

  it('should dispatch correct action and call onClose on apply click', () => {
    renderComponent();
    const onApplyClick = (FilterSidebar as unknown as jest.Mock).mock.calls[0][0].onApplyClick;
    const mockFilterState = {};
    onApplyClick(mockFilterState);
    expect(mockDispatch).toHaveBeenCalledWith({
      type: TableActions.UPDATE_TABLE_FILTER,
      tableFilter: expect.any(Object),
    });
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('should call onClose on drawer close', () => {
    renderComponent();
    const onDrawerClose = (FilterSidebar as unknown as jest.Mock).mock.calls[0][0].onDrawerClose;
    onDrawerClose();
    expect(mockOnClose).toHaveBeenCalled();
  });
});
