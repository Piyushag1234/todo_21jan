import { UITableConfigDataTypeEnum } from 'clients/data-browser-api';

import { DataViewerViews } from './types';
import { Tenant } from '@/queries/types';

const CommonDataBrowserTableConfig: Record<string, any> = {
  columnResizeMode: 'onChange',
  rowSelectionConfig: {
    showRowSelection: true,
    showSelectAll: true,
  },
  showAggregateTable: true,
  showFilters: true,
  showAppliedFilters: true,
};

export const GL_STREAM_DOWNLOAD_EXPORT_NAMES = {
  [DataViewerViews.TRIAL_BALANCE]: 'TRAIL_BALANCE_VIEW_DOWNLOAD',
  [DataViewerViews.GENERAL_LEDGER]: 'GL_VIEW_DOWNLOAD',
  [DataViewerViews.SALES_REGISTER]: 'SALES_REGISTER_VIEW_DOWNLOAD',
  [DataViewerViews.PURCHASE_REGISTER]: 'PURCHASE_REGISTER_VIEW_DOWNLOAD',
};

export const GL_DATA_BROWSER_TRINO_DATATYPE = {
  [DataViewerViews.PURCHASE_REGISTER]: 'PURCHASE_LINE_TRINO',
  [DataViewerViews.SALES_REGISTER]: 'SALES_LINE_TRINO',
};

// Original static config
export const GL_STREAM_DOWNLOAD_CONFIG = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
};

export const ClearDataBrowserConfig: { [value in DataViewerViews]: any } = {
  [DataViewerViews.TRIAL_BALANCE]: {
    tableConfig: {
      ...CommonDataBrowserTableConfig,
    },
    idempotentKey: 'TRAIL_BALANCE',
    dataType: UITableConfigDataTypeEnum.Gl,
    tenant: Tenant.GL_STREAM,
    headerLabel: 'Trial Balance View',
    filterConfig: {
      enableSavedFilter: true,
    },
    downloadConfig: {
      ...GL_STREAM_DOWNLOAD_CONFIG,
      exportName: GL_STREAM_DOWNLOAD_EXPORT_NAMES[DataViewerViews.TRIAL_BALANCE],
    },
  },
  [DataViewerViews.GENERAL_LEDGER]: {
    tableConfig: {
      ...CommonDataBrowserTableConfig,
    },
    idempotentKey: 'GL',
    dataType: UITableConfigDataTypeEnum.Gl,
    tenant: Tenant.GL_STREAM,
    headerLabel: 'General Ledger View',
    filterConfig: {
      enableSavedFilter: true,
    },
    downloadConfig: {
      ...GL_STREAM_DOWNLOAD_CONFIG,
      exportName: GL_STREAM_DOWNLOAD_EXPORT_NAMES[DataViewerViews.GENERAL_LEDGER],
    },
  },
  [DataViewerViews.SALES_REGISTER]: {
    tableConfig: {
      ...CommonDataBrowserTableConfig,
    },
    idempotentKey: UITableConfigDataTypeEnum.SalesLine,
    dataType: GL_DATA_BROWSER_TRINO_DATATYPE[DataViewerViews.SALES_REGISTER],
    tenant: Tenant.GL_STREAM,
    headerLabel: 'Sales Register View',
    filterConfig: {
      enableSavedFilter: true,
    },
    downloadConfig: {
      ...GL_STREAM_DOWNLOAD_CONFIG,
      exportName: GL_STREAM_DOWNLOAD_EXPORT_NAMES[DataViewerViews.SALES_REGISTER],
    },
  },
  [DataViewerViews.PURCHASE_REGISTER]: {
    tableConfig: {
      ...CommonDataBrowserTableConfig,
    },
    idempotentKey: UITableConfigDataTypeEnum.PurchaseLine,
    dataType: GL_DATA_BROWSER_TRINO_DATATYPE[DataViewerViews.PURCHASE_REGISTER],
    tenant: Tenant.GL_STREAM,
    headerLabel: 'Purchase Register View',
    filterConfig: {
      enableSavedFilter: true,
    },
    downloadConfig: {
      ...GL_STREAM_DOWNLOAD_CONFIG,
      exportName: GL_STREAM_DOWNLOAD_EXPORT_NAMES[DataViewerViews.PURCHASE_REGISTER],
    },
  },
};
