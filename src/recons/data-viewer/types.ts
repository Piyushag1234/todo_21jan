// types
import { ReconProps, useReconViewsProps, SectionProps, GenerateRlsTokenResponse } from '@cleartax/clear-recon-ui-core';
import { FitlerStateType } from '@cleartax/mint/lib/types/FilterSidebar';

export interface DataViewerAction {
  icon: JSX.Element;
  label: string;
  id: string;
  disabled?: boolean;
  onActionClick: (
    id: string,
    toggleDropdown: () => void,
    selectedRows?: string[],
    allRowsSelected?: boolean,
    filterState?: any,
  ) => void;
}

export interface DataViewerCustomAction {
  heading: string;
  separator: boolean;
  actions: DataViewerAction[];
}

export type DataViewerCustomRender = Record<string, (info: unknown) => React.ReactNode>;

export type ReconViewsProps = ReconProps & useReconViewsProps & SectionProps;

export interface DataViewerMetadata {
  notificationType: string;
  product: string;
}

export interface DataViewerCallback {
  callbackType: string;
  metadata: DataViewerMetadata;
}

export interface DataViewerDownloadConfig {
  onStart: DataViewerCallback;
  onFinish: DataViewerCallback;
}

export interface DataViewerTableConfig {
  customRenderers?: DataViewerCustomRender;
  cellCustomRenderer?: (value: any) => JSX.Element | null;
  rowSelectionConfig?: {
    showRowSelection: boolean;
    showSelectAll: boolean;
    checkboxClassName?: string;
  };
  actionConfig?: {
    customTableActions?: DataViewerCustomAction[];
  };
}

export interface ColumnSort {
  desc: boolean;
  id: string;
}

export interface DataViewerProps {
  tableConfig: DataViewerTableConfig;
  dataType: string;
  tenant: string;
  product: string;
  idempotentKey: string;
  filters: boolean;
  sortable: boolean;
  downloadConfig: DataViewerDownloadConfig;
  customTimeComponent: React.ReactNode;
  tableClassName?: string;
  rls?: GenerateRlsTokenResponse;
  preFilter?: Record<string, unknown>[];
  tableVariant?: string;
  defaultSort?: Array<ColumnSort>;
  nativeFilterState?: FitlerStateType;
}

export enum FieldConfigScopeEnum {
  Select = 'SELECT',
  Filter = 'FILTER',
  View = 'VIEW',
  All = 'ALL',
}

export interface UseDataViewerActionResponse {
  models: {
    summaryTableConfigData: any;
    isSummaryTableConfigLoading: boolean;
    summaryTableData: any;
    isSummaryTableDataLoading: boolean;
    updatedTableConfig: any;
    isIngestionErrorReportBannerVisible: boolean;
  };
  actions: {
    onDownload: () => void;
  };
}
