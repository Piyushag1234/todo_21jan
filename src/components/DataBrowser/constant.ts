import { UITableConfigDataTypeEnum } from 'clients/data-browser-api';

import { DataViewerViews } from './types';
import { Tenant } from '@/queries/types';
import { S3TableSyncResponseSyncStateEnum } from '@/clients/ingestion-config-service';
import { GL_SALES_NEW_INGESTION_UI } from '@/utils/featureFlags';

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

export const GL_RECON_SALES_REGISTER_ICEBERG_VIEW_DATATYPE = {
  [DataViewerViews.SALES_REGISTER]: 'SALES_LINE_TRINO_ICEBERG',
};

export const GL_RECON_PURCHASE_REGISTER_ICEBERG_VIEW_DATATYPE = {
  [DataViewerViews.PURCHASE_REGISTER]: 'PURCHASE_LINE_TRINO_ICEBERG',
};
export const GL_SALES_ICEBERG_IDEMPOTENT_KEY = 'SALES_LINE_TRINO_ICEBERG';

export const GL_PURCHASE_ICEBERG_IDEMPOTENT_KEY = 'PURCHASE_LINE_TRINO_ICEBERG';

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
    dataType: UITableConfigDataTypeEnum.SalesLine,
    tenant: Tenant.GL_STREAM,
    ingestionTenant: 'GSTSALES',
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
    dataType: UITableConfigDataTypeEnum.PurchaseLine,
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

export const GL_SALES_REGISTER_TABS = [
  { key: 'LINE_LEVEL', tabName: 'Line Level Details' },
  { key: 'DOC_LEVEL', tabName: 'Doc Level Details' },
];

export const SYNC_MESSAGE_MAPS = {
  [S3TableSyncResponseSyncStateEnum.NotInSync]: 'Something went wrong. Please try again after sometime...',
  [S3TableSyncResponseSyncStateEnum.SyncTriggered]: 'Syncing is in progress. Please wait...',
  [S3TableSyncResponseSyncStateEnum.InProgress]: 'Syncing is in progress. Please wait...',
};

export const PENDING_UPDATES_BANNER_TEXT = 'Data is temporarily out of sync. There are pending updates being applied.';

export const getClearIngestionConfig = (
  viewName: DataViewerViews,
  section?: string,
): { tenant: string; featureFlag: string } => {
  switch (viewName) {
    case DataViewerViews.SALES_REGISTER:
      if (section === 'DOC_LEVEL') {
        return {
          tenant: 'GL_SALES_DOCUMENT_LEVEL',
          featureFlag: GL_SALES_NEW_INGESTION_UI,
        };
      }
      return {
        tenant: 'GL_SALES_LINE_LEVEL',
        featureFlag: GL_SALES_NEW_INGESTION_UI,
      };
    default:
      return { tenant: '', featureFlag: '' };
  }
};
