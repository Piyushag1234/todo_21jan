import { CustomColumn } from '@cleartax/mtsg-ui';
import { ColumnDef, createColumnHelper, Row } from '@tanstack/react-table';
import {
  ChildColumn,
  FieldConfig,
  FieldConfigDataTypeEnum,
  FieldConfigHeaderAlignmentEnum,
  FieldConfigPinColumnEnum,
  FieldConfigScopeEnum,
  FieldDataTypeEnum,
} from 'clients/data-browser-api';
import { ColumnSchema } from 'components/Filter/types';
import { getBaseRenderer } from 'containers/ClearDataBrowser/renderer';
import { log } from './logUtils';
import { RowSelectionConfig } from '../components/tables/TableContainer/types';
import getCheckboxColumnConfig from './rowSelectionUtil';
import CheckboxColumnConfig from './rowSelectionUtil';
import { GroupConfig } from '../components/tables/TableContainer/types';
import { Column } from 'clients/data-browser-api/models/column';

type TempConfig = Omit<FieldConfig, 'column'>;
export type FieldColumnConfig = TempConfig & { column: Column };

interface ColumnConfigurations {
  columnConfig: ColumnDef<any>[];
  hiddenColumns: Record<string, boolean>;
  pinnedColumns: { left: string[]; right: string[] };
  sortBlockedColumns: string[];
}

export const handlePinning = (
  column: FieldColumnConfig,
  id: string,
  leftPinnedColumns: string[],
  rightPinnedColumns: string[],
) => {
  if (column?.pinColumn === FieldConfigPinColumnEnum.Left && id) {
    leftPinnedColumns.push(id);
  } else if (column?.pinColumn === FieldConfigPinColumnEnum.Right && id) {
    rightPinnedColumns.push(id);
  }
};

export const getColumnConfigurations = (
  fieldConfig: { [key: string]: FieldColumnConfig },
  customRenderers?: { [key: string]: (value: any) => JSX.Element | null },
  rowSelectionConfig?: RowSelectionConfig,
  customColumnConfig: ColumnDef<any>[] = [],
  cellCustomRenderer?: (value: any) => JSX.Element | null,
): ColumnConfigurations => {
  const columnDefs: ColumnDef<any>[] = [...CheckboxColumnConfig(rowSelectionConfig, fieldConfig)];

  const hiddenColumns: Record<string, boolean> = {};
  const leftPinnedColumns: string[] = [];
  const rightPinnedColumns: string[] = [];
  const sortBlockedColumns: string[] = [];

  Object.values(fieldConfig).forEach((column) => {
    const originalWidth = column?.columnWidth ? column.columnWidth : 180;

    const columnType = column?.dataType;
    const id = getColumnIdFromColumnConfig(column);
    const cellAlign = getColumnAlignProperty(columnType);
    if (isColumnVisibilityTogglable(column)) {
      columnDefs.push({
        accessorKey: id,
        id: id,
        header: column?.headerName || id,
        cell: (info) => {
          const renderer =
            cellCustomRenderer ??
            customRenderers?.[id] ??
            ((val) =>
              getBaseRenderer({
                type: columnType || FieldConfigDataTypeEnum.Unknown,
                info: val,
                wrapText: column?.wrapText,
              }));
          return renderer(info);
        },
        meta: {
          cellAlign: cellAlign,
          headerAlign: getHeaderAlignProperty(column?.headerAlignment),
        },
        footer: (props) => props.column.id,
        size: originalWidth,
      });
    }

    if (column?.hidden === true && id) {
      hiddenColumns[id] = false;
    }

    if (column?.sortAllowed === false && id) {
      sortBlockedColumns.push(id);
    }

    handlePinning(column, id, leftPinnedColumns, rightPinnedColumns);
  });

  return {
    columnConfig: [...columnDefs, ...customColumnConfig],
    hiddenColumns,
    pinnedColumns: { left: leftPinnedColumns, right: rightPinnedColumns },
    sortBlockedColumns,
  };
};

const columnHelper = createColumnHelper<any>();

export const createColumnConfig = (
  column: FieldColumnConfig,
  customRenderers?: { [key: string]: (value: any) => JSX.Element | null },
  meta?: Record<string, any>,
): ColumnDef<any> | null => {
  const originalWidth = column?.columnWidth ? column.columnWidth : 180;
  const columnType = column?.dataType;
  const id = getColumnIdFromColumnConfig(column);
  const cellAlign = getColumnAlignProperty(columnType);

  return columnHelper.accessor(id, {
    header: column?.headerName || id,
    cell: (info) => {
      const renderer =
        customRenderers?.[id] ??
        ((val) =>
          getBaseRenderer({
            type: columnType || FieldConfigDataTypeEnum.Unknown,
            info: val,
            wrapText: column?.wrapText,
          }));
      return renderer(info);
    },
    meta: {
      cellAlign: cellAlign,
      headerAlign: getHeaderAlignProperty(column?.headerAlignment),
      ...meta,
    },
    footer: (props) => props.column.id,
    size: originalWidth,
  });
};

export const getGroupColumnConfigurations = (
  fieldConfig: { [key: string]: FieldColumnConfig },
  customRenderers?: { [key: string]: (value: any) => JSX.Element | null },
  customColumnConfig: ColumnDef<any>[] = [],
  groupingConfigs?: GroupConfig[],
): ColumnConfigurations => {
  const columnDefs: ColumnDef<any>[] = [];
  const hiddenColumns: Record<string, boolean> = {};
  const leftPinnedColumns: string[] = [];
  const rightPinnedColumns: string[] = [];
  const sortBlockedColumns: string[] = [];

  const groupMap: Record<string, GroupConfig> = {};
  if (groupingConfigs) {
    groupingConfigs.forEach((group) => {
      group.children.forEach((child) => {
        const childColumn = (child as ChildColumn)?.columnName;
        if (childColumn) groupMap[childColumn] = group;
      });
    });
  }

  const addedGroups = new Set<string>();

  Object.entries(fieldConfig)
    .filter(([_, column]) => isColumnVisibilityTogglable(column))
    .forEach(([columnName, column]) => {
      const group = groupMap[columnName];
      if (group && !addedGroups.has(group.groupName || '')) {
        const groupColumns = group.children
          .map((child) => {
            const childColumn = (child as ChildColumn)?.columnName;
            if (childColumn) {
              const fieldColumnConfig = fieldConfig[childColumn];
              return createColumnConfig(fieldColumnConfig, customRenderers);
            }
          })
          .filter(Boolean);

        if (groupColumns.length > 0 && group.groupName) {
          columnDefs.push(
            columnHelper.group({
              header: group.groupName,
              id: group.groupName || '',
              columns: groupColumns as any,
            }),
          );
          addedGroups.add(group.groupName);

          group.children.forEach((child) => {
            const childColumn = (child as ChildColumn)?.columnName;
            if (childColumn) {
              const fieldColumnConfig = fieldConfig[childColumn];
              console.log('fieldColumnConfig', fieldColumnConfig, childColumn, fieldConfig);
              const id = getColumnIdFromColumnConfig(fieldColumnConfig);

              if (fieldColumnConfig?.hidden) {
                hiddenColumns[id] = false;
              }
              if (fieldColumnConfig?.sortAllowed === false) {
                sortBlockedColumns.push(id);
              }
              handlePinning(fieldColumnConfig, id, leftPinnedColumns, rightPinnedColumns);
            }
          });
        }
      } else if (!group) {
        const columnConfig = createColumnConfig(column, customRenderers, { rowSpan: 2 });
        if (columnConfig) columnDefs.push(columnConfig);

        const id = getColumnIdFromColumnConfig(column);
        if (column?.hidden === true && id) {
          hiddenColumns[id] = false;
        }

        if (column?.sortAllowed === false && id) {
          sortBlockedColumns.push(id);
        }

        handlePinning(column, id, leftPinnedColumns, rightPinnedColumns);
      }
    });

  return {
    columnConfig: [...columnDefs, ...customColumnConfig],
    hiddenColumns,
    pinnedColumns: { left: leftPinnedColumns, right: rightPinnedColumns },
    sortBlockedColumns,
  };
};

export const getColumnAlignProperty = (columnType?: FieldConfigDataTypeEnum): string => {
  switch (columnType) {
    case FieldConfigDataTypeEnum.Currency:
    case FieldConfigDataTypeEnum.Decimal:
    case FieldConfigDataTypeEnum.Integer:
      return 'right';
    default:
      return 'left';
  }
};

export const getHeaderAlignProperty = (headerAlignment?: FieldConfigHeaderAlignmentEnum): string => {
  switch (headerAlignment) {
    case FieldConfigHeaderAlignmentEnum.Center:
      return 'center';
    case FieldConfigHeaderAlignmentEnum.Right:
      return 'right';
    case FieldConfigHeaderAlignmentEnum.Left:
      return 'left';
    default:
      return 'center';
  }
};

export const getColumnSchema = (columnConfig: { [key: string]: FieldColumnConfig }): ColumnSchema => {
  const columnSchema: ColumnSchema = {};

  Object.values(columnConfig)
    .filter((config) => isColumnVisibilityTogglable(config))
    .forEach((config) => {
      const columnId = getColumnIdFromColumnConfig(config);
      if (columnId) {
        columnSchema[columnId] = {
          displayName: config?.headerName || '',
          columnType: config?.dataType || FieldConfigDataTypeEnum.String,
          columnDataType: config?.column?.dataType ?? FieldDataTypeEnum.String,
        };
      }
    });

  return columnSchema;
};

export const getFilterColumnSchema = (columnConfig: { [key: string]: FieldColumnConfig }): ColumnSchema => {
  const columnSchema: ColumnSchema = {};

  Object.values(columnConfig)
    .filter((config: FieldConfig) => isColumnFilterable(config))
    .forEach((config) => {
      const columnId = getColumnIdFromColumnConfig(config);
      if (columnId) {
        columnSchema[columnId] = {
          displayName: config?.headerName || '',
          columnType: config?.dataType || FieldConfigDataTypeEnum.String,
          columnDataType: config?.column?.dataType ?? FieldDataTypeEnum.String,
        };
      }
    });

  return columnSchema;
};

export const getPinColumnEnum = (fixed?: string): FieldConfigPinColumnEnum => {
  if (fixed === 'left') {
    return FieldConfigPinColumnEnum.Left;
  } else if (fixed === 'right') {
    return FieldConfigPinColumnEnum.Right;
  } else {
    return FieldConfigPinColumnEnum.None;
  }
};

export const convertToOrderedColumnConfig = (
  customColumns: CustomColumn[],
  originalOrderedColumnConfig: { [key: string]: FieldColumnConfig },
): { [key: string]: FieldColumnConfig } => {
  const orderedColumnConfig: { [key: string]: FieldColumnConfig } = {};

  const processColumns = (columns: CustomColumn[], parentIsActive = true) => {
    columns.forEach((customColumn) => {
      const isActive = parentIsActive && customColumn.isActive;
      const originalConfig = originalOrderedColumnConfig[customColumn.column] || {};

      if (customColumn.subCols && customColumn.subCols.length > 0) {
        processColumns(customColumn.subCols, isActive);
      } else {
        orderedColumnConfig[customColumn.column] = {
          ...originalConfig,
          hidden: !isActive,
          pinColumn: getPinColumnEnum(customColumn?.fixed),
          headerName: customColumn.displayName ?? '',
        };
      }
    });
  };

  processColumns(customColumns);

  return orderedColumnConfig;
};
export const convertToCustomColumns = (
  fields: { [key: string]: FieldColumnConfig },
  groupConfig?: GroupConfig[],
): CustomColumn[] => {
  const processedFields = new Set<string>();
  const customColumns: CustomColumn[] = [];

  if (groupConfig) {
    groupConfig.forEach((group) => {
      if (group.children) {
        const subCols: CustomColumn[] = group.children
          .map((col) => {
            const column = (col as ChildColumn).columnName || '';
            if (!column) {
              return null;
            }
            const field = fields[column];

            if (!field) {
              return null;
            }

            const id = getColumnIdFromColumnConfig(field);
            processedFields.add(column);
            const customColumn: CustomColumn = {
              column: id,
              isActive: !field.hidden,
              fixed:
                field.pinColumn === FieldConfigPinColumnEnum.Left
                  ? 'left'
                  : field.pinColumn === FieldConfigPinColumnEnum.Right
                  ? 'right'
                  : undefined,
              displayName: field.headerName,
              isCustomizable: true,
            };
            return customColumn;
          })
          .filter((col): col is CustomColumn => col !== null);

        if (subCols?.length > 0) {
          const fixed = subCols.length > 0 ? subCols[0].fixed : undefined;
          const isActive = subCols.some((subCol) => subCol.isActive);

          customColumns.push({
            column: group.groupName || '',
            isActive,
            isCustomizable: fixed ? false : true,
            displayName: group.groupName,
            subCols,
            fixed,
          });
        }
      }
    });
  }

  Object.keys(fields).forEach((key) => {
    if (!processedFields.has(key)) {
      const field = fields[key];
      const id = getColumnIdFromColumnConfig(field);
      if (!field.hidden && isColumnVisibilityTogglable(field)) {
        customColumns.push({
          column: id,
          isActive: !field.hidden,
          fixed:
            field.pinColumn === FieldConfigPinColumnEnum.Left
              ? 'left'
              : field.pinColumn === FieldConfigPinColumnEnum.Right
              ? 'right'
              : undefined,
          displayName: field.headerName,
          isCustomizable:
            field.pinColumn === FieldConfigPinColumnEnum.Left || field.pinColumn === FieldConfigPinColumnEnum.Right
              ? false
              : true,
        });
      }
    }
  });

  return customColumns;
};
export const getColumnConfig = (columnConfigs: FieldColumnConfig[]): { [key: string]: FieldColumnConfig } => {
  return columnConfigs.reduce((acc, field) => {
    const columnId = getColumnIdFromColumnConfig(field);
    if (columnId) {
      acc[columnId] = field;
    }
    return acc;
  }, {} as { [key: string]: FieldColumnConfig });
};

export const getColumnIdFromColumnConfig = (field: FieldColumnConfig): string => {
  const columnId = field?.column?.alias || field?.column?.columnName || '';
  if (!field?.column?.alias) {
    log(`alias not present for col config ${JSON.stringify(field)}`);
  }
  if (!columnId) {
    log(`Column Id not present for col config ${JSON.stringify(field)}`);
  }
  return columnId;
};

export const getColumnScope = (fieldConfig: FieldConfig): FieldConfigScopeEnum => {
  return fieldConfig?.scope ?? FieldConfigScopeEnum.All;
};

// column is Filterable
export const isColumnFilterable = (fieldConfig: FieldConfig): boolean => {
  const FilterableColumnScopes = [FieldConfigScopeEnum.All, FieldConfigScopeEnum.View, FieldConfigScopeEnum.Filter];
  return FilterableColumnScopes.includes(getColumnScope(fieldConfig));
};

// if the column will be fetched in response , Passed in select
export const isColumnDataNeeded = (fieldConfig: FieldConfig): boolean => {
  const FilterableColumnScopes = [FieldConfigScopeEnum.All, FieldConfigScopeEnum.View, FieldConfigScopeEnum.Select];
  return FilterableColumnScopes.includes(getColumnScope(fieldConfig));
};

export const isColumnVisibilityTogglable = (fieldConfig: FieldColumnConfig): boolean => {
  const FilterableColumnScopes = [FieldConfigScopeEnum.All, FieldConfigScopeEnum.View];
  return FilterableColumnScopes.includes(getColumnScope(fieldConfig));
};
