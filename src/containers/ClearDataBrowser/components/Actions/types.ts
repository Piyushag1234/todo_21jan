import { DropDownPosition } from '@cleartax/mint';
import { ColumnSchema, FilterInterface } from 'components/Filter/types';
import {
  AggregateTableDownloadConfig,
  DownloadConfig,
  GroupConfig,
} from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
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
import { RowData } from '../tables/VirtualTable/types';
import { Column } from 'clients/data-browser-api/models/column';

export declare type ActionListType = {
  subAction?: Action;
  icon?: React.ReactElement;
  label: string;
  secondaryLabel?: string;
  id: string;
  onActionClick?: (
    id: string,
    toggleDropDown?: () => void,
    selectedRows?: RowData[],
    allRowsSelected?: boolean,
    filters?: FilterInterface[],
  ) => void;
  disabled?: boolean;
  disabledTooltip?: string;
};

export interface TableActionConfig {
  showReorderColumnAction?: boolean;
  showSortAction?: boolean;
  showPivotAction?: boolean;
  showAggregateAction?: boolean;
}

export enum ActionOptions {
  DOWNLOAD = 'DOWNLOAD',
  DOWNLOAD_SUMMARY = 'DOWNLOAD_SUMMARY',
  REORDER_COLUMN = 'REORDER_COLUMN',
  SORT = 'SORT',
  PIVOT = 'PIVOT',
  AGGREGATE = 'AGGREGATE',
}

export interface Action {
  heading: string;
  position?: DropDownPosition;
  actions: ActionListType[];
  separator?: boolean;
}

export interface ActionsProps {
  showActionDropdown?: boolean;
  buttonText?: string;
  icon?: React.ForwardRefExoticComponent<any>;
  position?: DropDownPosition;
  showTableActions: boolean;
  customTableActions?: Action[];
  downloadActionHeading?: React.ReactNode;
  columnSchema: ColumnSchema;
  downloadConfig?: DownloadConfig;
  tableId: string;
  tenant: Tenant;
  rlsToken: string;
  templateType: UITableConfigTemplateTypeEnum;
  baseFilters?: FilterInterface[];
  sortBlockedColumns?: string[];
  tableActionsConfig?: TableActionConfig;
  groupConfigs?: GroupConfig[];
  aggregateTableDownloadConfig?: AggregateTableDownloadConfig;
  uniqueColumnKey?: string;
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
