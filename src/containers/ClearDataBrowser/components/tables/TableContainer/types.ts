import { DropDownPosition, FitlerStateType } from '@cleartax/mint';
import { SortingState, ColumnDef, ColumnResizeMode } from '@tanstack/react-table';
import {
  CallbackDetails,
  ChildColumn,
  ExportDataRequestV2FileTypeEnum,
  Group,
  UITableConfigDataTypeEnum,
} from 'clients/data-browser-api';
import { FilterInterface } from 'components/Filter/types';
import { Action } from 'containers/ClearDataBrowser/components/Actions/types';

export interface DataBroswerTableProps {
  fetchData?: (start: number, fetchSize: number, sorting: SortingState) => Promise<any>;
  sortable?: boolean;
  tableVariant?: TableVariant;
  tableConfig: TableUiConfig;
  aggregateTableConfig?:AggregateTableUiConfig;
  customTimeComponent?: React.ReactNode;
  customColumnConfig?: ColumnDef<any>[];
  dataType: UITableConfigDataTypeEnum;
  tenant?: Tenant;
  downloadConfig?: DownloadConfig;
  preFilter?: FilterInterface[];
  baseFilters?: FilterInterface[];
  defaultSort?: SortingState;
  rls?: RlsTokenInterface;
  tableClassName?: string;
  idempotentKey?: string;
  reloadData?: boolean;
  nativeFilterState?: FitlerStateType;
  product?:string
  subProduct?:string
}

export interface DownloadConfig {
  downloadActionBtnText?: string;
  exportName?: string;
  onStart: CallbackDetails;
  onFinish: CallbackDetails;
  metadata?: Record<string, any>;
  staticRowData?: Record<string, any>;
  fileType?: ExportDataRequestV2FileTypeEnum;
  filename?: string;
}

export enum Tenant {
  ASSURANCE_DASHBOARD = 'ASSURANCE_DASHBOARD',
  GL_STREAM = 'GL_STREAM',
  DEFAULT = 'DEFAULT',
  TABLE_4 = 'TABLE_4',
  TDS = 'TDS',
  GST_REPORTS='GST_REPORTS',
}

export enum TableVariant {
  Virtualized = 'VIRTUALIZED',
  Base = 'BASE',
}
export interface TableUiConfig {
  showAggregateTable: boolean;
  showFilters: boolean;
  showNativeFilters?: boolean;
  showAppliedFilters: boolean;
  showActionDropdown?: boolean;
  actionConfig?: ActionConfig;
  customRenderers?: { [key: string]: (value: any) => JSX.Element | null };
  cellCustomRenderer?: (value: any) => JSX.Element | null;
  aggTableCustomRenderers?: { [key: string]: (value: any) => JSX.Element | null };
  loading?: LoadingProps;
  tableHeight?: string;
  rowSelectionConfig?: RowSelectionConfig;
  columnResizeMode?: ColumnResizeMode;
  aggregateTableDownloadConfig?: AggregateTableDownloadConfig;
}

export interface AggregateTableUiConfig{
  idempotentKey?:string
}

export interface RowSelectionConfig {
  showRowSelection: boolean;
  showSelectAll: boolean;
  checkboxClassName: string;
  uniqueColumnKey?: string;
}
export interface RlsTokenInterface {
  token: string;
  expiry: string;
}

export interface LoadingProps {
  loadingText: string;
  loadingSubtext: string;
}

export interface ActionConfig {
  actionBtnText: string;
  actionBtnIcon: React.ForwardRefExoticComponent<any>;
  downloadActionHeading: React.ReactNode;
  dropDownPosition: DropDownPosition;
  showTableActions: boolean;
  customTableActions: Action[];
  tableActions: {
    showReorderColumnAction: boolean;
    showSortAction: boolean;
    showPivotAction: boolean;
    showAggregateAction: boolean;
  };
}

export type GroupConfig = Group & {
  children: (ChildColumn | GroupConfig)[];
};

export interface AggregateTableDownloadConfig {
  exportName: string;
  actionBtnText: string;
}

export const summaryView = 'SUMMARY';
export const tableView = 'VIEW';

export const RLS_NOT_APPLICABLE = 'RLS_NOT_APPLICABLE';
