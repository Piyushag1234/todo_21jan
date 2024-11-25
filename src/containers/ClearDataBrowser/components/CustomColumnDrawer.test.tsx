import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { CustomColumn } from '@cleartax/mtsg-ui';
import {
  convertToCustomColumns,
  convertToOrderedColumnConfig,
  FieldColumnConfig,
} from 'containers/ClearDataBrowser/utils/tableConfigUtils';
import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';
import CustomColumnDrawer, { ColumnReorderProps } from './CustomColumnDrawer';
import { FieldConfigDataTypeEnum, FieldConfigScopeEnum } from 'clients/data-browser-api';

// Mock dependencies
jest.mock('containers/ClearDataBrowser/state', () => ({
  useDataBrowserTableState: jest.fn(),
}));
jest.mock('containers/ClearDataBrowser/utils/tableConfigUtils', () => ({
  convertToCustomColumns: jest.fn(),
  convertToOrderedColumnConfig: jest.fn(),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('CustomColumnDrawer', () => {
  const mockDispatch = jest.fn();
  const mockOnClose = jest.fn();
  const mockSetConfig = jest.fn();
  const mockColumnConfig: { [key: string]: FieldColumnConfig } = {
    col1: { column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String }, scope: FieldConfigScopeEnum.All },
  };
  const mockConfig: CustomColumn[] = [
    { column: 'col1', isActive: true, displayName: 'Column 1', isCustomizable: true },
  ];

  beforeEach(() => {
    (useDataBrowserTableState as jest.Mock).mockReturnValue({ dispatchDataBrowserTableState: mockDispatch });
    (convertToCustomColumns as jest.Mock).mockReturnValue(mockConfig);
    (convertToOrderedColumnConfig as jest.Mock).mockReturnValue(mockColumnConfig);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const renderComponent = (props: Partial<ColumnReorderProps> = {}) => {
    const defaultProps: ColumnReorderProps = {
      onClose: mockOnClose,
      columnConfig: mockColumnConfig,
      setConfig: mockSetConfig,
      config: [],
      groupConfigs: [],
    };
    return render(<CustomColumnDrawer {...defaultProps} {...props} />);
  };

  it('should render correctly', () => {
    const { getByText } = renderComponent();
    expect(getByText('Re-order or pin columns')).toBeInTheDocument();
  });

  it('should call onClickSaveConfig and update state', () => {
    const { getByText } = renderComponent();
    const saveButton = getByText('Save');
    fireEvent.click(saveButton);

    expect(convertToOrderedColumnConfig).toHaveBeenCalledWith(mockConfig, mockColumnConfig);
    expect(mockDispatch).toHaveBeenCalledWith({
      type: TableActions.UPDATE_COLUMN_CONFIG,
      columnConfig: mockColumnConfig,
    });
    expect(mockSetConfig).toHaveBeenCalledWith(mockConfig);
    expect(mockOnClose).toHaveBeenCalled();
  });
});
