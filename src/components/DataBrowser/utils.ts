import { PullStatusResponse } from '@/clients/clear-pull-orchestrator-api';
import { generateMonthRange } from '@cleartax/clear-fe-util';
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
import { getOrgIdFromStorage } from 'utils/common';
import { DataViewerViews } from './types';
const BaseFilterIds = {
  gstinNodeId: 'gstin_node_id',
  returnPeriod: 'returnPeriod',
  returnFilingMonth: 'returnFilingMonth',
  invoicemetadata__returnperiod: 'invoicemetadata__returnperiod',
  monthlyreturnperiod: 'monthlyreturnperiod',
};
export const createBaseFilter = (pullStatusData?: PullStatusResponse): any[] | undefined => {
  if (pullStatusData?.pullRequestInfo) {
    const gstinNodeIdFilter = ClearDataBrowserUtils?.createFilterConfig(
      BaseFilterIds.gstinNodeId,
      'STRING',
      'IN',
      (pullStatusData.pullRequestInfo.gstinNodeIds ?? []).join(','),
      'AND',
    );

    const returnPeriodFilter = ClearDataBrowserUtils?.createFilterConfig(
      BaseFilterIds.returnPeriod,
      'STRING',
      'IN',
      (pullStatusData.pullRequestInfo.returnPeriod ?? []).join(','),
      'AND',
    );

    return [gstinNodeIdFilter, returnPeriodFilter];
  }
  return;
};

export const getBaseFilter = (
  returnPeriods: [string, string],
  viewName: DataViewerViews,
  isGlSalesTrinoIcebergViewEnabled?: boolean,
  isGlPurchaseIceberbViewEnabled?: boolean,
): any[] | undefined => {
  if (!isValidReturnPeriods(returnPeriods)) {
    return undefined;
  }

  const baseFilterId = getBaseFilterId(viewName, isGlSalesTrinoIcebergViewEnabled, isGlPurchaseIceberbViewEnabled);

  if (!baseFilterId) {
    return undefined;
  }

  return [
    ClearDataBrowserUtils.createFilterConfig(
      baseFilterId,
      'STRING',
      'IN',
      generateMonthRange(returnPeriods[0], returnPeriods[1]),
      'AND',
      { isMatchingCase: true },
    ),
  ];
};

const isValidReturnPeriods = (returnPeriods: [string, string] | undefined): boolean => {
  return Array.isArray(returnPeriods) && returnPeriods.length === 2;
};

const getBaseFilterId = (
  viewName: DataViewerViews,
  isGlSalesTrinoIcebergViewEnabled?: boolean,
  isGlPurchaseIceberbViewEnabled?: boolean,
): string | undefined => {
  switch (viewName) {
    case DataViewerViews.SALES_REGISTER:
      if (isGlSalesTrinoIcebergViewEnabled) {
        return BaseFilterIds.invoicemetadata__returnperiod;
      }
      return BaseFilterIds.returnPeriod;

    case DataViewerViews.PURCHASE_REGISTER:
      if (isGlPurchaseIceberbViewEnabled) {
        return BaseFilterIds.monthlyreturnperiod;
      }
      return BaseFilterIds.returnPeriod;

    default:
      return undefined;
  }
};

export const createMultiIdempotentKeys = (
  viewName: DataViewerViews,
  panNodeIds: string[] | undefined,
  idempotentKey: string,
  section: string | undefined,
): string[] | null => {
  switch (viewName) {
    case DataViewerViews.GENERAL_LEDGER:
      return [getOrgIdFromStorage(), idempotentKey];

    case DataViewerViews.SALES_REGISTER:
      if (section === 'DOC_LEVEL') {
        return ['document_' + panNodeIds?.[0], idempotentKey];
      } else {
        return [panNodeIds?.join(',') || '', idempotentKey];
      }
    case DataViewerViews.PURCHASE_REGISTER:
      return [panNodeIds?.join(',') || '', idempotentKey];

    default:
      return null;
  }
};
