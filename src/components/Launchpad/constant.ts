import { UITableConfigDataTypeEnum } from 'clients/data-browser-api';
import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';

export enum DataViewerViews {
  'TRIAL_BALANCE' = 'trialBalance',
  'GENERAL_LEDGER' = 'generalLedger',
  'PURCHASE_REGISTER' = 'purchaseRegister',
  'SALES_REGISTER' = 'salesRegister',
}
export enum DATA_BROWSER_DATA_TYPES {
  'GL' = 'GL',
  'GL_VS_PR_MATCHING_DOCUMENT' = 'GL_VS_PR_MATCHING_DOCUMENT',
  'GL_VS_SR_MATCHING_DOCUMENT' = 'GL_VS_SR_MATCHING_DOCUMENT',
  'GL_VS_PR_MATCHING_SUMMARY' = 'GL_VS_PR_MATCHING_SUMMARY',
  'GL_VS_SR_MATCHING_SUMMARY' = 'GL_VS_SR_MATCHING_SUMMARY',
  'SALES_LINE' = 'SALES_LINE',
  'PURCHASE_LINE' = 'PURCHASE_LINE',
}

export enum DATA_BROWSER_VIEW_TYPES {
  'GL' = 'GL',
  'TRAIL_BALANCE' = 'TRAIL_BALANCE',
  'SUMMARY' = 'SUMMARY',
  'DOCUMENT' = 'DOCUMENT',
}
export const DataViewerViewsConfig: { [value in DataViewerViews]: any } = {
  [DataViewerViews.TRIAL_BALANCE]: {
    dataType: DATA_BROWSER_DATA_TYPES.GL,
    viewType: DATA_BROWSER_VIEW_TYPES.TRAIL_BALANCE,
    headerLabel: 'Trial Balance View',
  },
  [DataViewerViews.GENERAL_LEDGER]: {
    dataType: DATA_BROWSER_DATA_TYPES.GL,
    viewType: DATA_BROWSER_VIEW_TYPES.GL,
    headerLabel: 'General Ledger View',
  },
  [DataViewerViews.PURCHASE_REGISTER]: {
    dataType: DATA_BROWSER_DATA_TYPES.PURCHASE_LINE,
    viewType: '',
    headerLabel: 'Purchase Register View',
  },
  [DataViewerViews.SALES_REGISTER]: {
    dataType: DATA_BROWSER_DATA_TYPES.SALES_LINE,
    viewType: '',
    headerLabel: 'Sales Register View',
  },
};

export const ClearDataBrowserConfig: { [value in DataViewerViews]: any } = {
  [DataViewerViews.TRIAL_BALANCE]: {
    tableConfig: {
      showAggregateTable: true,
      showFilters: true,
      showAppliedFilters: true,
    },
    idempotentKey: 'TRAIL_BALANCE',
    dataType: UITableConfigDataTypeEnum.Gl,
    tenant: Tenant.GL_STREAM,
  },
  [DataViewerViews.GENERAL_LEDGER]: {
    tableConfig: {
      showAggregateTable: true,
      showFilters: true,
      showAppliedFilters: true,
    },
    idempotentKey: 'GL',
    dataType: UITableConfigDataTypeEnum.Gl,
    tenant: Tenant.GL_STREAM,
  },
  [DataViewerViews.SALES_REGISTER]: {
    tableConfig: {
      showAggregateTable: true,
      showFilters: true,
      showAppliedFilters: true,
    },
    idempotentKey: UITableConfigDataTypeEnum.SalesLine,
    dataType: UITableConfigDataTypeEnum.SalesLine,
    tenant: Tenant.GL_STREAM,
  },
  [DataViewerViews.PURCHASE_REGISTER]: {
    tableConfig: {
      showAggregateTable: true,
      showFilters: true,
      showAppliedFilters: true,
    },
    idempotentKey: UITableConfigDataTypeEnum.PurchaseLine,
    dataType: UITableConfigDataTypeEnum.PurchaseLine,
    tenant: Tenant.GL_STREAM,
  },
};
