import { useDataBrowserTableState } from '../state';
import CheckboxColumnConfig from './rowSelectionUtil';
import { FieldColumnConfig } from './tableConfigUtils';
import { RowSelectionConfig } from '../components/tables/TableContainer/types';
import { FieldConfigDataTypeEnum, FieldConfigScopeEnum } from 'clients/data-browser-api';
import { Table } from '@tanstack/react-table';
import { render } from '@testing-library/react';
import React from 'react';

jest.mock('../state', () => ({
  useDataBrowserTableState: jest.fn(),
}));

jest.mock('../components/tables/TableContainer/utils', () => ({
  getUniqueColumnKeyForRowSelection: jest.fn(() => 'uniqueKey'),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('CheckboxColumnConfig', () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useDataBrowserTableState as jest.Mock).mockReturnValue({
      dispatchDataBrowserTableState: mockDispatch,
      tableState: { allRowsSelected: false },
    });
  });
  const rowSelectionConfig: RowSelectionConfig = {
    showRowSelection: true,
    showSelectAll: true,
    checkboxClassName: 'test-class',
    uniqueColumnKey: 'test-key',
  };

  const fieldConfig: { [key: string]: FieldColumnConfig } = {
    uniqueKey: {
      column: { alias: '', columnName: '', type: FieldConfigDataTypeEnum.String },
      scope: FieldConfigScopeEnum.All,
    },
  };

  it('should return an empty array if rowSelectionConfig is undefined', () => {
    const result = CheckboxColumnConfig(undefined, {});
    expect(result).toEqual([]);
  });

  it('should return an empty array if fieldConfig does not contain rowSelectionColumnKey', () => {
    const result = CheckboxColumnConfig({} as RowSelectionConfig, {});
    expect(result).toEqual([]);
  });

  it('should return correct column configuration when showSelectAll and showRowSelection are true', () => {
    const result = CheckboxColumnConfig(rowSelectionConfig, fieldConfig);
    expect(result).toHaveLength(1);
    expect(result[0]).toBeDefined();
    expect(result[0].id).toBe('select');
    expect(result[0].header).toBeDefined();
    expect(result[0].cell).toBeDefined();
    expect(result[0].size).toBe(55);
  });

  it('should return a column definition with HeaderCheckbox and CellCheckbox', () => {
    const result = CheckboxColumnConfig(rowSelectionConfig, fieldConfig);
    expect(result).toHaveLength(1);
    expect(result[0]).toBeDefined();
    expect(result[0].id).toBe('select');
    expect(result[0].header).toBeDefined();
    expect(result[0].cell).toBeDefined();
    expect(result[0].size).toBe(55);
  });

  it('should render HeaderCheckbox correctly', () => {
    const result = CheckboxColumnConfig(rowSelectionConfig, fieldConfig);
    const HeaderCheckbox = result[0].header as React.FC<{ table: Table<any> }>;

    const mockTable = {
      getIsAllRowsSelected: jest.fn().mockReturnValue(false),
      getIsSomeRowsSelected: jest.fn().mockReturnValue(false),
    } as unknown as Table<any>;
    const { container } = render(<HeaderCheckbox table={mockTable} />);
    const checkbox = container.querySelector('input[type="checkbox"]');

    expect(checkbox).toBeInTheDocument();
    expect(checkbox).toHaveAttribute('type', 'checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('should render CellCheckbox correctly', () => {
    const result = CheckboxColumnConfig(rowSelectionConfig, fieldConfig);
    const CellCheckbox = result[0].cell as React.FC<{ row: any }>;

    const mockRow = {
      getIsSelected: jest.fn().mockReturnValue(false),
      getIsSomeSelected: jest.fn().mockReturnValue(false),
      getToggleSelectedHandler: jest.fn().mockReturnValue(jest.fn()),
    };

    const { container } = render(<CellCheckbox row={mockRow} />);
    const checkbox = container.querySelector('input[type="checkbox"]');

    expect(checkbox).toBeInTheDocument();
    expect(checkbox).toHaveAttribute('type', 'checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('should call dispatch when HeaderCheckbox is clicked', () => {
    const result = CheckboxColumnConfig(rowSelectionConfig, fieldConfig);
    const HeaderCheckbox = result[0].header as React.FC<{ table: Table<any> }>;

    const mockTable = {
      getIsAllRowsSelected: jest.fn().mockReturnValue(false),
      getIsSomeRowsSelected: jest.fn().mockReturnValue(false),
      toggleAllRowsSelected: jest.fn(),
    } as unknown as Table<any>;

    const { container } = render(<HeaderCheckbox table={mockTable} />);
    const checkbox = container.querySelector('input[type="checkbox"]');

    (checkbox as HTMLInputElement)?.click();

    expect(mockTable.toggleAllRowsSelected).toHaveBeenCalledWith(true);
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'TOGGLE_ALL_ROWS_SELECTED',
      allRowsSelected: true,
    });
  });
});
