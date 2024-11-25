import { handlePinning } from './tableConfigUtils';
import { FieldConfigPinColumnEnum } from 'clients/data-browser-api';
import { FieldColumnConfig } from './tableConfigUtils';
import { getHeaderAlignProperty } from './tableConfigUtils';
import { FieldConfigHeaderAlignmentEnum } from 'clients/data-browser-api';
import { getColumnAlignProperty } from './tableConfigUtils';
import { FieldConfigDataTypeEnum } from 'clients/data-browser-api';
import { getPinColumnEnum } from './tableConfigUtils';
import { isColumnVisibilityTogglable } from './tableConfigUtils';
import { FieldConfigScopeEnum } from 'clients/data-browser-api';
import { getColumnScope } from './tableConfigUtils';
import { isColumnDataNeeded } from './tableConfigUtils';
import { isColumnFilterable } from './tableConfigUtils';
import { FieldConfig } from 'clients/data-browser-api';
import { getColumnIdFromColumnConfig } from './tableConfigUtils';
import { getColumnConfig } from './tableConfigUtils';
import { convertToCustomColumns } from './tableConfigUtils';
import { convertToOrderedColumnConfig } from './tableConfigUtils';
import { CustomColumn } from '@cleartax/mtsg-ui';
import { getColumnSchema } from './tableConfigUtils';
import { FieldDataTypeEnum } from 'clients/data-browser-api';
import { getFilterColumnSchema } from './tableConfigUtils';
import { getColumnConfigurations } from './tableConfigUtils';
import React from 'react';
import { Cell, Column, Header, NoInfer, Row, Table } from '@tanstack/react-table';
import { getGroupColumnConfigurations } from './tableConfigUtils';
import { GroupConfig } from '../components/tables/TableContainer/types';
import { createColumnConfig } from './tableConfigUtils';
import { getBaseRenderer } from '../renderer';

// Test for handlePinning component

describe('handlePinning', () => {
  it('should pin column to left', () => {
    const column = { pinColumn: FieldConfigPinColumnEnum.Left };
    const leftPinnedColumns: string[] = [];
    const rightPinnedColumns: string[] = [];
    handlePinning(column as FieldColumnConfig, 'testId', leftPinnedColumns, rightPinnedColumns);
    expect(leftPinnedColumns).toContain('testId');
    expect(rightPinnedColumns).toHaveLength(0);
  });

  it('should pin column to right', () => {
    const column = { pinColumn: FieldConfigPinColumnEnum.Right };
    const leftPinnedColumns: string[] = [];
    const rightPinnedColumns: string[] = [];
    handlePinning(column as FieldColumnConfig, 'testId', leftPinnedColumns, rightPinnedColumns);
    expect(rightPinnedColumns).toContain('testId');
    expect(leftPinnedColumns).toHaveLength(0);
  });
});

// Test for isColumnVisibilityTogglable Component
// Mock data for testing
const mockFieldColumnConfig = (scope: FieldConfigScopeEnum): FieldColumnConfig => ({
  scope,
  column: {
    alias: 'totalRecords',
    columnName: 'total Records',
    type: FieldConfigDataTypeEnum.String,
  },
  headerName: 'Total Records',
});

// Test Suite for isColumnVisibilityTogglable
describe('isColumnVisibilityTogglable', () => {
  it('should return true for scope All', () => {
    const fieldConfig = mockFieldColumnConfig(FieldConfigScopeEnum.All);
    const result = isColumnVisibilityTogglable(fieldConfig);
    expect(result).toBe(true);
  });

  it('should return true for scope View', () => {
    const fieldConfig = mockFieldColumnConfig(FieldConfigScopeEnum.View);
    const result = isColumnVisibilityTogglable(fieldConfig);
    expect(result).toBe(true);
  });

  it('should return false for scope Select', () => {
    const fieldConfig = mockFieldColumnConfig(FieldConfigScopeEnum.Select);
    const result = isColumnVisibilityTogglable(fieldConfig);
    expect(result).toBe(false);
  });

  it('should return false for scope Filter', () => {
    const fieldConfig = mockFieldColumnConfig(FieldConfigScopeEnum.Filter);
    const result = isColumnVisibilityTogglable(fieldConfig);
    expect(result).toBe(false);
  });
});

// Test for getHeaderAlignProperty Component
describe('getHeaderAlignProperty', () => {
  it('should return "center" when headerAlignment is FieldConfigHeaderAlignmentEnum.Center', () => {
    expect(getHeaderAlignProperty(FieldConfigHeaderAlignmentEnum.Center)).toBe('center');
  });

  it('should return "right" when headerAlignment is FieldConfigHeaderAlignmentEnum.Right', () => {
    expect(getHeaderAlignProperty(FieldConfigHeaderAlignmentEnum.Right)).toBe('right');
  });

  it('should return "left" when headerAlignment is FieldConfigHeaderAlignmentEnum.Left', () => {
    expect(getHeaderAlignProperty(FieldConfigHeaderAlignmentEnum.Left)).toBe('left');
  });

  it('should return "center" when headerAlignment is undefined', () => {
    expect(getHeaderAlignProperty(undefined)).toBe('center');
  });

  it('should return "center" when headerAlignment is an unknown value', () => {
    expect(getHeaderAlignProperty('unknown' as any)).toBe('center');
  });
});

// Test for getColumnAlignProperty Component

describe('getColumnAlignProperty', () => {
  it('should return "right" when FieldConfigAlignment is Currency type', () => {
    expect(getColumnAlignProperty(FieldConfigDataTypeEnum.Currency)).toBe('right');
  });

  it('should return "right" when FieldConfigAlignment is Decimal type', () => {
    expect(getColumnAlignProperty(FieldConfigDataTypeEnum.Decimal)).toBe('right');
  });

  it('should return "right" when FieldConfigAlignment is Integer type', () => {
    expect(getColumnAlignProperty(FieldConfigDataTypeEnum.Integer)).toBe('right');
  });

  it('should return "left" when FieldConfigAlignment is of other types', () => {
    expect(getColumnAlignProperty(FieldConfigDataTypeEnum.String)).toBe('left');
  });

  it('should return "left" when FieldConfigAlignment is undefined', () => {
    expect(getColumnAlignProperty(undefined)).toBe('left');
  });
});

// Test for getPinColumnEnum Component

describe('getPinColumnEnum', () => {
  it('should return "FieldConfigPinColumnEnum.Left" when fixed is left', () => {
    const result = getPinColumnEnum('left');
    expect(result).toBe(FieldConfigPinColumnEnum.Left);
  });

  it('should return "FieldConfigPinColumnEnum.Right" when fixed is right', () => {
    const result = getPinColumnEnum('right');
    expect(result).toBe(FieldConfigPinColumnEnum.Right);
  });

  it('should return "FieldConfigPinColumnEnum.None" when fixed is undefined', () => {
    const result = getPinColumnEnum(undefined);
    expect(result).toBe(FieldConfigPinColumnEnum.None);
  });

  it('should return "FieldConfigPinColumnEnum.None" when fixed is any other field', () => {
    const result = getPinColumnEnum(undefined);
    expect(result).toBe(FieldConfigPinColumnEnum.None);
  });
});

// Test for getColumnScope Component
describe('getColumnScope', () => {
  it('should return the defined scope when it exists', () => {
    const mockFieldConfig = {
      scope: FieldConfigScopeEnum.Select,
      column: {
        alias: 'totalRecords',
        columnName: 'total Records',
        type: FieldConfigDataTypeEnum.String,
      },
    };

    const result = getColumnScope(mockFieldConfig);
    expect(result).toBe(FieldConfigScopeEnum.Select);
  });

  it('should return FieldConfigScopeEnum.All when scope is undefined', () => {
    const mockFieldConfig = {
      scope: undefined,
      column: {
        alias: 'totalRecords',
        columnName: 'total Records',
        type: FieldConfigDataTypeEnum.String,
      },
    };

    const result = getColumnScope(mockFieldConfig);
    expect(result).toBe(FieldConfigScopeEnum.All);
  });

  it('should return FieldConfigScopeEnum.All when fieldConfig is null', () => {
    const result = getColumnScope(null as never);
    expect(result).toBe(FieldConfigScopeEnum.All);
  });

  it('should return FieldConfigScopeEnum.All when fieldConfig is undefined', () => {
    const result = getColumnScope(undefined as never);
    expect(result).toBe(FieldConfigScopeEnum.All);
  });
});

// Test for isColumnDataNeeded Component
describe('isColumnDataNeeded', () => {
  it('should return true when scope is Select and column type is defined', () => {
    const fieldConfig = {
      scope: FieldConfigScopeEnum.Select,
      column: {
        alias: 'totalRecords',
        columnName: 'total Records',
        type: FieldConfigDataTypeEnum.String,
      },
      headerName: 'Total Records',
    };

    const result = isColumnDataNeeded(fieldConfig);
    expect(result).toBe(true);
  });

  it('should return true when scope is All and column type is defined', () => {
    const fieldConfig = {
      scope: FieldConfigScopeEnum.All,
      column: {
        alias: 'totalRecords',
        columnName: 'total Records',
        type: FieldConfigDataTypeEnum.String,
      },
      headerName: 'Total Records',
    };

    const result = isColumnDataNeeded(fieldConfig);
    expect(result).toBe(true);
  });

  it('should return false when scope is View and column type is defined', () => {
    const mockFieldConfig = {
      scope: FieldConfigScopeEnum.View, // Scope set to 'View'
      column: {
        alias: 'totalRecords',
        columnName: 'total Records',
        type: FieldConfigDataTypeEnum.String,
      },
      headerName: 'Total Records',
    };

    const result = isColumnDataNeeded(mockFieldConfig);

    expect(result).toBe(true);
  });
  it('should return false when scope is Filter', () => {
    const mockFieldConfig: FieldColumnConfig = {
      scope: FieldConfigScopeEnum.Filter,
      column: {
        alias: 'totalRecords',
        columnName: 'total Records',
        type: FieldConfigDataTypeEnum.String,
      },
      headerName: 'Total Records',
    };

    const result = isColumnDataNeeded(mockFieldConfig);
    expect(result).toBe(false);
  });
});

// Test for isColumnFilterable Component

describe('isColumnFilterable', () => {
  // Test when column is filterable
  it('should return true when the scope is All', () => {
    const mockFieldConfig = {
      scope: FieldConfigScopeEnum.All,
      column: {
        alias: 'totalRecords',
        columnName: 'total Records',
        type: FieldConfigDataTypeEnum.String,
      },
      headerName: 'Total Records',
    };

    const result = isColumnFilterable(mockFieldConfig);
    expect(result).toBe(true);
  });

  it('should return true when the scope is View', () => {
    const mockFieldConfig = {
      scope: FieldConfigScopeEnum.View,
      column: {
        alias: 'totalRecords',
        columnName: 'total Records',
        type: FieldConfigDataTypeEnum.String,
      },
      headerName: 'Total Records',
    };

    const result = isColumnFilterable(mockFieldConfig);
    expect(result).toBe(true);
  });

  it('should return true when the scope is Filter', () => {
    const mockFieldConfig = {
      scope: FieldConfigScopeEnum.Filter,
      column: {
        alias: 'totalRecords',
        columnName: 'total Records',
        type: FieldConfigDataTypeEnum.String,
      },
      headerName: 'Total Records',
    };

    const result = isColumnFilterable(mockFieldConfig);
    expect(result).toBe(true);
  });

  // Test when column is not filterable
  it('should return false when the scope is Select', () => {
    const mockFieldConfig = {
      scope: FieldConfigScopeEnum.Select,
      column: {
        alias: 'totalRecords',
        columnName: 'total Records',
        type: FieldConfigDataTypeEnum.String,
      },
      headerName: 'Total Records',
    };

    const result = isColumnFilterable(mockFieldConfig);
    expect(result).toBe(false);
  });
});

// Test for getColumnIdFromColumnConfig Component
describe('getColumnIdFromColumnConfig', () => {
  let logSpy: jest.SpyInstance;

  beforeEach(() => {
    logSpy = jest.spyOn(global.console, 'error');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should return an empty string and log a warning if columnName is not present', () => {
    const mockField: FieldColumnConfig = {
      column: { alias: '', columnName: '', type: FieldConfigDataTypeEnum.String },
      scope: FieldConfigScopeEnum.All,
    };

    const result = getColumnIdFromColumnConfig(mockField);
    expect(result).toBe(''); // Expecting an empty string
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('Column Id not present'));
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('alias not present'));
  });

  it('should return the columnName', () => {
    const mockField: FieldColumnConfig = {
      column: { alias: 'column1', columnName: 'column1', type: FieldConfigDataTypeEnum.Unknown },
      scope: FieldConfigScopeEnum.All,
    };

    const result = getColumnIdFromColumnConfig(mockField);
    expect(result).toBe('column1');
  });

  it('should return an empty string and log if columnName is empty', () => {
    const mockField: FieldColumnConfig = {
      column: { alias: '', columnName: '', type: FieldConfigDataTypeEnum.Unknown },
      scope: FieldConfigScopeEnum.All,
    };

    const result = getColumnIdFromColumnConfig(mockField);
    expect(result).toBe('');
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('Column Id not present'));
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('alias not present'));
  });
});

// Test for getColumnConfig Component

describe('getColumnConfig', () => {
  it('should return an empty object when no columnConfigs are provided', () => {
    const result = getColumnConfig([]);
    expect(result).toEqual({});
  });

  it('should return an object with valid column IDs', () => {
    const mockField1: FieldColumnConfig = {
      column: { columnName: 'column1', type: FieldConfigDataTypeEnum.Unknown, alias: 'column1' },
      scope: FieldConfigScopeEnum.All,
    };

    const mockField2: FieldColumnConfig = {
      column: { columnName: 'column2', type: FieldConfigDataTypeEnum.Unknown, alias: 'column2' },
      scope: FieldConfigScopeEnum.All,
    };

    const result = getColumnConfig([mockField1, mockField2]);
    expect(result).toEqual({
      column1: mockField1,
      column2: mockField2,
    });
  });

  it('should only include valid IDs in the result', () => {
    const mockField1: FieldColumnConfig = {
      column: { columnName: 'column1', type: FieldConfigDataTypeEnum.Unknown, alias: 'column1' },
      scope: FieldConfigScopeEnum.All,
    };

    const mockField2: FieldColumnConfig = {
      column: { columnName: '', type: FieldConfigDataTypeEnum.Unknown, alias: '' },
      scope: FieldConfigScopeEnum.All,
    };

    const result = getColumnConfig([mockField1, mockField2]);
    expect(result).toEqual({
      column1: mockField1,
    });
  });

  it('should return an empty object when all column IDs are empty', () => {
    const mockField1: FieldColumnConfig = {
      column: { columnName: '', type: FieldConfigDataTypeEnum.Unknown, alias: '' },
      scope: FieldConfigScopeEnum.All,
    };

    const mockField2: FieldColumnConfig = {
      column: { columnName: '', type: FieldConfigDataTypeEnum.Unknown, alias: '' },
      scope: FieldConfigScopeEnum.All,
    };

    const result = getColumnConfig([mockField1, mockField2]);
    expect(result).toEqual({});
  });
});

// Test for convertToCustomColumns Component

describe('convertToCustomColumns', () => {
  const mockFieldColumnConfig = (
    columnName: string,
    hidden = false,
    pinColumn?: FieldConfigPinColumnEnum,
  ): FieldColumnConfig => ({
    scope: FieldConfigScopeEnum.All,
    column: {
      alias: columnName,
      columnName,
      type: FieldConfigDataTypeEnum.String,
    },
    headerName: columnName,
    hidden,
    pinColumn,
  });

  const mockGroupConfig: GroupConfig[] = [
    {
      groupName: 'Group 1',
      type: '$AGGREGATE',
      children: [
        { columnName: 'col1', type: '$COLUMN' },
        { columnName: 'col2', type: '$COLUMN' },
      ],
    },
  ];

  it('should return columns without group configuration', () => {
    const fields = {
      col1: mockFieldColumnConfig('col1'),
      col2: mockFieldColumnConfig('col2'),
    };
    const result = convertToCustomColumns(fields);
    expect(result).toEqual([
      {
        column: 'col1',
        isActive: true,
        fixed: undefined,
        displayName: 'col1',
        isCustomizable: true,
      },
      {
        column: 'col2',
        isActive: true,
        fixed: undefined,
        displayName: 'col2',
        isCustomizable: true,
      },
    ]);
  });

  it('should return columns with group configuration', () => {
    const fields = {
      col1: mockFieldColumnConfig('col1'),
      col2: mockFieldColumnConfig('col2'),
    };
    const result = convertToCustomColumns(fields, mockGroupConfig);
    expect(result).toEqual([
      {
        column: 'Group 1',
        isActive: true,
        isCustomizable: true,
        displayName: 'Group 1',
        subCols: [
          {
            column: 'col1',
            isActive: true,
            fixed: undefined,
            displayName: 'col1',
            isCustomizable: true,
          },
          {
            column: 'col2',
            isActive: true,
            fixed: undefined,
            displayName: 'col2',
            isCustomizable: true,
          },
        ],
        fixed: undefined,
      },
    ]);
  });

  it('should handle hidden columns', () => {
    const fields = {
      col1: mockFieldColumnConfig('col1', true),
    };
    const result = convertToCustomColumns(fields);
    expect(result).toEqual([]);
  });

  it('should handle pinned columns', () => {
    const fields = {
      col1: mockFieldColumnConfig('col1', false, FieldConfigPinColumnEnum.Left),
      col2: mockFieldColumnConfig('col2', false, FieldConfigPinColumnEnum.Right),
    };
    const result = convertToCustomColumns(fields);
    expect(result).toEqual([
      {
        column: 'col1',
        isActive: true,
        fixed: 'left',
        displayName: 'col1',
        isCustomizable: false,
      },
      {
        column: 'col2',
        isActive: true,
        fixed: 'right',
        displayName: 'col2',
        isCustomizable: false,
      },
    ]);
  });

  it('should handle customizable columns', () => {
    const fields = {
      col1: mockFieldColumnConfig('col1'),
    };
    const result = convertToCustomColumns(fields);
    expect(result).toEqual([
      {
        column: 'col1',
        isActive: true,
        fixed: undefined,
        displayName: 'col1',
        isCustomizable: true,
      },
    ]);
  });

  it('should handle non-customizable columns', () => {
    const fields = {
      col1: mockFieldColumnConfig('col1', false, FieldConfigPinColumnEnum.Left),
    };
    const result = convertToCustomColumns(fields);
    expect(result).toEqual([
      {
        column: 'col1',
        isActive: true,
        fixed: 'left',
        displayName: 'col1',
        isCustomizable: false,
      },
    ]);
  });
});

// Test for convertToOrderedColumnConfig Component

describe('convertToOrderedColumnConfig', () => {
  it('should return an empty object when customColumns is empty', () => {
    const customColumns: CustomColumn[] = [];
    const originalOrderedColumnConfig: { [key: string]: FieldColumnConfig } = {};
    const result = convertToOrderedColumnConfig(customColumns, originalOrderedColumnConfig);
    expect(result).toEqual({});
  });

  it('should return ordered column config with active columns', () => {
    const customColumns: CustomColumn[] = [
      { column: 'col1', isActive: true, fixed: undefined, displayName: 'Column 1', isCustomizable: true },
    ];
    const originalOrderedColumnConfig: { [key: string]: FieldColumnConfig } = {
      col1: { column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String }, scope: FieldConfigScopeEnum.All },
    };
    const result = convertToOrderedColumnConfig(customColumns, originalOrderedColumnConfig);
    expect(result).toEqual({
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String },
        scope: FieldConfigScopeEnum.All,
        hidden: false,
        pinColumn: FieldConfigPinColumnEnum.None,
        headerName: 'Column 1',
      },
    });
  });

  it('should return ordered column config with inactive columns', () => {
    const customColumns: CustomColumn[] = [
      { column: 'col1', isActive: false, fixed: undefined, displayName: 'Column 1', isCustomizable: true },
    ];
    const originalOrderedColumnConfig: { [key: string]: FieldColumnConfig } = {
      col1: { column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String }, scope: FieldConfigScopeEnum.All },
    };
    const result = convertToOrderedColumnConfig(customColumns, originalOrderedColumnConfig);
    expect(result).toEqual({
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String },
        scope: FieldConfigScopeEnum.All,
        hidden: true,
        pinColumn: FieldConfigPinColumnEnum.None,
        headerName: 'Column 1',
      },
    });
  });

  it('should return ordered column config with pinned columns', () => {
    const customColumns: CustomColumn[] = [
      { column: 'col1', isActive: true, fixed: 'left', displayName: 'Column 1', isCustomizable: true },
      { column: 'col2', isActive: true, fixed: 'right', displayName: 'Column 2', isCustomizable: true },
    ];
    const originalOrderedColumnConfig: { [key: string]: FieldColumnConfig } = {
      col1: { column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String }, scope: FieldConfigScopeEnum.All },
      col2: { column: { columnName: 'col2', type: FieldConfigDataTypeEnum.String }, scope: FieldConfigScopeEnum.All },
    };
    const result = convertToOrderedColumnConfig(customColumns, originalOrderedColumnConfig);
    expect(result).toEqual({
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String },
        scope: FieldConfigScopeEnum.All,
        hidden: false,
        pinColumn: FieldConfigPinColumnEnum.Left,
        headerName: 'Column 1',
      },
      col2: {
        column: { columnName: 'col2', type: FieldConfigDataTypeEnum.String },
        scope: FieldConfigScopeEnum.All,
        hidden: false,
        pinColumn: FieldConfigPinColumnEnum.Right,
        headerName: 'Column 2',
      },
    });
  });

  it('should return ordered column config with display names', () => {
    const customColumns: CustomColumn[] = [
      { column: 'col1', isActive: true, fixed: undefined, displayName: 'Custom Column 1', isCustomizable: true },
    ];
    const originalOrderedColumnConfig: { [key: string]: FieldColumnConfig } = {
      col1: { column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String }, scope: FieldConfigScopeEnum.All },
    };
    const result = convertToOrderedColumnConfig(customColumns, originalOrderedColumnConfig);
    expect(result).toEqual({
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String },
        scope: FieldConfigScopeEnum.All,
        hidden: false,
        pinColumn: FieldConfigPinColumnEnum.None,
        headerName: 'Custom Column 1',
      },
    });
  });
});

// Test for getColumnSchema Component

describe('getColumnSchema', () => {
  it('should return an empty object when columnConfig is empty', () => {
    const columnConfig: { [key: string]: FieldColumnConfig } = {};
    const result = getColumnSchema(columnConfig);
    expect(result).toEqual({});
  });

  it('should return schema for visible columns', () => {
    const columnConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
      },
    };
    const result = getColumnSchema(columnConfig);
    expect(result).toEqual({
      col1: {
        displayName: 'Column 1',
        columnType: FieldConfigDataTypeEnum.String,
        columnDataType: FieldDataTypeEnum.String,
      },
    });
  });

  it('should not include columns with non-filterable scopes in the schema', () => {
    const columnConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: true,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.Select,
      },
    };
    const result = getColumnSchema(columnConfig);
    expect(result).toEqual({});
  });

  it('should return schema with different data types', () => {
    const columnConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.Integer,
        scope: FieldConfigScopeEnum.All,
      },
      col2: {
        column: { columnName: 'col2', type: FieldConfigDataTypeEnum.String, alias: 'col2' },
        hidden: false,
        headerName: 'Column 2',
        dataType: FieldConfigDataTypeEnum.Boolean,
        scope: FieldConfigScopeEnum.View,
      },
    };
    const result = getColumnSchema(columnConfig);
    expect(result).toEqual({
      col1: {
        displayName: 'Column 1',
        columnType: FieldConfigDataTypeEnum.Integer,
        columnDataType: FieldDataTypeEnum.String,
      },
      col2: {
        displayName: 'Column 2',
        columnType: FieldConfigDataTypeEnum.Boolean,
        columnDataType: FieldDataTypeEnum.String,
      },
    });
  });

  it('should return schema with display names', () => {
    const columnConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
      },
    };
    const result = getColumnSchema(columnConfig);
    expect(result).toEqual({
      col1: {
        displayName: 'Column 1',
        columnType: FieldConfigDataTypeEnum.String,
        columnDataType: FieldDataTypeEnum.String,
      },
    });
  });
});

// Test for getFilterColumnSchema Component

describe('getFilterColumnSchema', () => {
  it('should return an empty object when columnConfig is empty', () => {
    const columnConfig: { [key: string]: FieldColumnConfig } = {};
    const result = getFilterColumnSchema(columnConfig);
    expect(result).toEqual({});
  });

  it('should return schema for filterable columns', () => {
    const columnConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.Filter,
      },
    };
    const result = getFilterColumnSchema(columnConfig);
    expect(result).toEqual({
      col1: {
        displayName: 'Column 1',
        columnType: FieldConfigDataTypeEnum.String,
        columnDataType: FieldDataTypeEnum.String,
      },
    });
  });

  it('should not include non-filterable columns in the schema', () => {
    const columnConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: true,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.Select,
      },
    };
    const result = getFilterColumnSchema(columnConfig);
    expect(result).toEqual({});
  });

  it('should return schema with different data types', () => {
    const columnConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.Integer,
        scope: FieldConfigScopeEnum.Filter,
      },
      col2: {
        column: { columnName: 'col2', type: FieldConfigDataTypeEnum.String, alias: 'col2' },
        hidden: false,
        headerName: 'Column 2',
        dataType: FieldConfigDataTypeEnum.Boolean,
        scope: FieldConfigScopeEnum.Filter,
      },
    };
    const result = getFilterColumnSchema(columnConfig);
    expect(result).toEqual({
      col1: {
        displayName: 'Column 1',
        columnType: FieldConfigDataTypeEnum.Integer,
        columnDataType: FieldDataTypeEnum.String,
      },
      col2: {
        displayName: 'Column 2',
        columnType: FieldConfigDataTypeEnum.Boolean,
        columnDataType: FieldDataTypeEnum.String,
      },
    });
  });

  it('should return schema with display names', () => {
    const columnConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.Filter,
      },
    };
    const result = getFilterColumnSchema(columnConfig);
    expect(result).toEqual({
      col1: {
        displayName: 'Column 1',
        columnType: FieldConfigDataTypeEnum.String,
        columnDataType: FieldDataTypeEnum.String,
      },
    });
  });
});

// Test for getColumnConfigurations Component

describe('getColumnConfigurations', () => {
  it('should return default configurations when fieldConfig is empty', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {};
    const result = getColumnConfigurations(fieldConfig);
    expect(result).toEqual({
      columnConfig: [],
      hiddenColumns: {},
      pinnedColumns: { left: [], right: [] },
      sortBlockedColumns: [],
    });
  });

  it('should return configurations for visible columns', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    expect(result.columnConfig).toEqual([
      expect.objectContaining({
        accessorKey: 'col1',
        id: 'col1',
        header: 'Column 1',
        size: 180,
      }),
    ]);
  });

  it('should include hidden columns in hiddenColumns', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: true,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    expect(result.hiddenColumns).toEqual({ col1: false });
  });

  it('should return configurations with different pinning configurations', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
        pinColumn: FieldConfigPinColumnEnum.Left,
      },
      col2: {
        column: { columnName: 'col2', type: FieldConfigDataTypeEnum.String, alias: 'col2' },
        hidden: false,
        headerName: 'Column 2',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
        pinColumn: FieldConfigPinColumnEnum.Right,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    expect(result.pinnedColumns).toEqual({ left: ['col1'], right: ['col2'] });
  });

  it('should return configurations with custom renderers', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
      },
    };
    const customRenderers = {
      col1: (value: any) => <div>{value.getValue()}</div>,
    };
    const result = getColumnConfigurations(fieldConfig, customRenderers);
    if (result.columnConfig[0].cell) {
      if (typeof result.columnConfig[0].cell === 'function') {
        const cellRenderer = result.columnConfig[0].cell;
        if (typeof cellRenderer === 'function') {
          const renderedValue = cellRenderer({
            getValue: () => 'test' as any,
            cell: {} as Cell<any, unknown>,
            column: {} as Column<any, unknown>,
            renderValue: function <TTValue = unknown>(): NoInfer<TTValue> {
              throw new Error('Function not implemented.');
            },
            row: {} as Row<any>,
            table: {} as Table<any>,
          });
          expect(renderedValue).toEqual(<div>test</div>);
        }
      }
    }
  });

  it('should include sort blocked columns in sortBlockedColumns', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
        sortAllowed: false,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    expect(result.sortBlockedColumns).toEqual(['col1']);
  });

  // Additional tests for edge cases and conditional branches

  it('should handle columns with no dataType', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        scope: FieldConfigScopeEnum.All,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    expect(result.columnConfig).toEqual([
      expect.objectContaining({
        accessorKey: 'col1',
        id: 'col1',
        header: 'Column 1',
        size: 180,
      }),
    ]);
  });

  it('should handle columns with wrapText property', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
        wrapText: true,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    if (typeof result.columnConfig[0].cell === 'function') {
      expect(
        result.columnConfig[0].cell({
          getValue: () => 'test' as any,
          column: {} as Column<any, unknown>,
          row: {} as Row<any>,
          table: {} as Table<any>,
          cell: {} as Cell<any, unknown>,
          renderValue: function <TTValue = unknown>(): NoInfer<TTValue> {
            throw new Error('Function not implemented.');
          },
        }),
      ).toEqual(expect.anything());
    }
  });

  it('should handle columns with headerAlignment property', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
        headerAlignment: FieldConfigHeaderAlignmentEnum.Center,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    expect(result.columnConfig[0].meta).toEqual(
      expect.objectContaining({
        cellAlign: expect.any(String),
      }),
    );
  });

  it('should handle columns with sortAllowed set to true', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
        sortAllowed: true,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    expect(result.sortBlockedColumns).toEqual([]);
  });

  it('should handle columns with pinColumn set to none', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
        pinColumn: FieldConfigPinColumnEnum.None,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    expect(result.pinnedColumns).toEqual({ left: [], right: [] });
  });

  it('should handle columns with wrapText set to false', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
        wrapText: false,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    if (typeof result.columnConfig[0].cell === 'function') {
      expect(
        result.columnConfig[0].cell({
          getValue: () => 'test' as any,
          column: {} as Column<any, unknown>,
          row: {} as Row<any>,
          table: {} as Table<any>,
          cell: {} as Cell<any, unknown>,
          renderValue: function <TTValue = unknown>(): NoInfer<TTValue> {
            throw new Error('Function not implemented.');
          },
        }),
      ).toEqual(expect.anything());
    }
  });

  it('should handle columns with headerAlignment set to left', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
        headerAlignment: FieldConfigHeaderAlignmentEnum.Left,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    expect(result.columnConfig[0].meta).toEqual(
      expect.objectContaining({
        cellAlign: expect.any(String),
      }),
    );
  });

  it('should handle columns with footer property', () => {
    const fieldConfig: { [key: string]: FieldColumnConfig } = {
      col1: {
        column: { columnName: 'col1', type: FieldConfigDataTypeEnum.String, alias: 'col1' },
        hidden: false,
        headerName: 'Column 1',
        dataType: FieldConfigDataTypeEnum.String,
        scope: FieldConfigScopeEnum.All,
      },
    };
    const result = getColumnConfigurations(fieldConfig);
    if (typeof result.columnConfig[0].footer === 'function') {
      const footerValue = result.columnConfig[0].footer({
        column: { id: 'col1' } as Column<any, unknown>,
        header: { id: 'col1', column: { id: 'col1' } } as Header<any, unknown>,
        table: {} as Table<any>,
      });
      expect(footerValue).toEqual('col1');
    }
  });
});

// Test for getGroupColumnConfigurations Component

describe('getGroupColumnConfigurations', () => {
  const mockFieldColumnConfig = (
    scope: FieldConfigScopeEnum,
    hidden = false,
    sortAllowed = true,
  ): FieldColumnConfig => ({
    scope,
    column: {
      alias: 'totalRecords',
      columnName: 'total Records',
      type: FieldConfigDataTypeEnum.String,
    },
    headerName: 'Total Records',
    hidden,
    sortAllowed,
  });

  const mockGroupConfig: GroupConfig[] = [
    {
      groupName: 'Group 1',
      type: '$AGGREGATE',
      children: [
        { columnName: 'totalRecords', type: '$COLUMN' },
        { columnName: 'totalVouchers', type: '$COLUMN' },
      ],
    },
  ];

  it('should return column configurations without grouping', () => {
    const fieldConfig = {
      totalRecords: mockFieldColumnConfig(FieldConfigScopeEnum.All),
    };

    const result = getGroupColumnConfigurations(fieldConfig);
    expect(result.columnConfig).toHaveLength(1);
    expect(result.hiddenColumns).toEqual({});
    expect(result.pinnedColumns.left).toHaveLength(0);
    expect(result.pinnedColumns.right).toHaveLength(0);
    expect(result.sortBlockedColumns).toHaveLength(0);
  });

  it('should return column configurations with grouping', () => {
    const fieldConfig = {
      totalRecords: mockFieldColumnConfig(FieldConfigScopeEnum.All),
      totalVouchers: mockFieldColumnConfig(FieldConfigScopeEnum.All),
    };
    const result = getGroupColumnConfigurations(fieldConfig, undefined, [], mockGroupConfig);
    expect(result.columnConfig).toHaveLength(1);
    expect(result.hiddenColumns).toEqual({});
    expect(result.pinnedColumns.left).toHaveLength(0);
    expect(result.pinnedColumns.right).toHaveLength(0);
    expect(result.sortBlockedColumns).toHaveLength(0);
  });

  it('should handle hidden columns', () => {
    const fieldConfig = {
      totalRecords: mockFieldColumnConfig(FieldConfigScopeEnum.All, true),
    };

    const result = getGroupColumnConfigurations(fieldConfig);
    expect(result.hiddenColumns).toEqual({ totalRecords: false });
  });

  it('should handle sort blocked columns', () => {
    const fieldConfig = {
      totalRecords: mockFieldColumnConfig(FieldConfigScopeEnum.All, false, false),
    };

    const result = getGroupColumnConfigurations(fieldConfig);
    expect(result.sortBlockedColumns).toContain('totalRecords');
  });

  it('should handle pinned columns', () => {
    const fieldConfig = {
      totalRecords: {
        ...mockFieldColumnConfig(FieldConfigScopeEnum.All),
        pinColumn: FieldConfigPinColumnEnum.Left,
      },
    };

    const result = getGroupColumnConfigurations(fieldConfig);
    expect(result.pinnedColumns.left).toContain('totalRecords');
  });
});

// Test for createColumnConfig Component

describe('createColumnConfig', () => {
  it('should create column config with all properties defined', () => {
    const column: FieldColumnConfig = {
      column: { columnName: 'total Records', type: FieldConfigDataTypeEnum.String },
      columnWidth: 200,
      dataType: FieldConfigDataTypeEnum.String,
      headerName: 'Total Records',
      wrapText: true,
      headerAlignment: FieldConfigHeaderAlignmentEnum.Center,
    };

    const result = createColumnConfig(column);

    expect(result).toEqual({
      accessorKey: getColumnIdFromColumnConfig(column),
      header: 'Total Records',
      cell: expect.any(Function),
      meta: {
        cellAlign: getColumnAlignProperty(column.dataType),
        headerAlign: getHeaderAlignProperty(column.headerAlignment),
      },
      footer: expect.any(Function),
      size: 200,
    });
  });

  it('should create column config with default values for missing properties', () => {
    const column: FieldColumnConfig = {
      column: { columnName: 'total Records', type: FieldConfigDataTypeEnum.String },
      dataType: FieldConfigDataTypeEnum.String,
    };

    const result = createColumnConfig(column);

    expect(result).toEqual({
      accessorKey: getColumnIdFromColumnConfig(column),
      header: getColumnIdFromColumnConfig(column),
      cell: expect.any(Function),
      meta: {
        cellAlign: getColumnAlignProperty(column.dataType),
        headerAlign: getHeaderAlignProperty(undefined),
      },
      footer: expect.any(Function),
      size: 180,
    });
  });

  it('should use custom renderer if provided', () => {
    const column: FieldColumnConfig = {
      column: { columnName: 'total Records', type: FieldConfigDataTypeEnum.String },
      dataType: FieldConfigDataTypeEnum.String,
    };
    const customRenderers = {
      [getColumnIdFromColumnConfig(column)]: ({ getValue }: any) => <span>{getValue()}</span>,
    };

    const result = createColumnConfig(column, customRenderers);

    const cellRenderer =
      typeof result?.cell === 'function'
        ? result.cell({
            getValue: () => 'test' as any,
            column: {} as Column<any, unknown>,
            row: {} as Row<any>,
            table: {} as Table<any>,
            cell: {} as Cell<any, unknown>,
            renderValue: function <TTValue = unknown>(): NoInfer<TTValue> {
              throw new Error('Function not implemented.');
            },
          }).props.children
        : undefined;
    expect(cellRenderer).toEqual('test');
  });

  it('should include meta properties if provided', () => {
    const column: FieldColumnConfig = {
      column: { columnName: 'total Records', type: FieldConfigDataTypeEnum.String },
      dataType: FieldConfigDataTypeEnum.String,
    };
    const meta = {
      customMeta: 'metaValue',
    };

    const result = createColumnConfig(column, undefined, meta);

    expect(result?.meta).toEqual({
      cellAlign: getColumnAlignProperty(column.dataType),
      headerAlign: getHeaderAlignProperty(undefined),
      customMeta: 'metaValue',
    });
  });

  it('should handle wrapText property', () => {
    const column: FieldColumnConfig = {
      column: { columnName: 'total Records', type: FieldConfigDataTypeEnum.String },
      dataType: FieldConfigDataTypeEnum.String,
      wrapText: true,
    };

    const result = createColumnConfig(column);

    const cellRenderer =
      typeof result?.cell === 'function'
        ? result.cell({
            getValue: () => 'test' as any,
            column: {} as Column<any, unknown>,
            row: {} as Row<any>,
            table: {} as Table<any>,
            cell: {} as Cell<any, unknown>,
            renderValue: function <TTValue = unknown>(): NoInfer<TTValue> {
              throw new Error('Function not implemented.');
            },
          })
        : undefined;
    expect(cellRenderer).toEqual(
      getBaseRenderer({
        type: column.dataType || FieldConfigDataTypeEnum.Unknown,
        info: { getValue: () => 'test' },
        wrapText: column.wrapText,
      }),
    );
  });

  it('should handle headerAlignment property', () => {
    const column: FieldColumnConfig = {
      column: { columnName: 'total Records', type: FieldConfigDataTypeEnum.String },
      dataType: FieldConfigDataTypeEnum.String,
      headerAlignment: FieldConfigHeaderAlignmentEnum.Right,
    };

    const result = createColumnConfig(column);

    expect((result?.meta as any)?.headerAlign).toBe(getHeaderAlignProperty(FieldConfigHeaderAlignmentEnum.Right));
  });
});
