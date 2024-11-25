import { ColumnDef, ColumnResizeMode, SortingState } from '@tanstack/react-table';
import { FilterInterface } from 'components/Filter/types';
import { GroupConfig, LoadingProps, Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import {
  Constant,
  ConstantArray,
  Custom,
  CustomExpression,
  Encapsulate,
  SubSelect,
  Table,
  TableFunction,
  Template,
  UITableConfigTemplateTypeEnum,
  Function,
} from 'clients/data-browser-api';
import { Column } from 'clients/data-browser-api/models/column';
import { FieldColumnConfig } from 'containers/ClearDataBrowser/utils/tableConfigUtils';

export interface VirtualTableProps {
  // fetchData: (start: number, fetchSize: number, sorting: SortingState) => Promise<any>; NOT being used Currently
  columns: ColumnDef<any>[];
  columnResizeMode?: ColumnResizeMode;
  columnOrder?: string[];
  pinnedColumns?: { left: string[]; right: string[] };
  enableManualPinning?: boolean;
  hiddenColumns?: Record<string, boolean>;
  tableId?: string;
  filterState?: FilterInterface[];
  baseFilters?: FilterInterface[];
  sortState?: SortingState;
  dispatch: (action: any) => void;
  fetchSize?: number;
  containerClassname?: any;
  tenant: Tenant;
  columnConfigMap?: { [key: string]: FieldColumnConfig };
  templateType?: UITableConfigTemplateTypeEnum;
  rlsToken: string;
  loading?: LoadingProps;
  tableHeight?: string;
  tableClassName?: string;
  reloadData?: boolean;
  allRowsSelected?: boolean;
  groupConfigs?: GroupConfig[];
  columnFields?:
    | Column
    | Constant
    | ConstantArray
    | Custom
    | CustomExpression
    | Encapsulate
    // eslint-disable-next-line @typescript-eslint/ban-types
    | Function
    | SubSelect
    | Table
    | TableFunction
    | Template;
}

export type RowData = Record<string, unknown> & {
  [key: string]: unknown | (() => void);
};
