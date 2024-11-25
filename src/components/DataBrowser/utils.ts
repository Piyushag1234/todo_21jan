import { PullStatusResponse } from '@/clients/clear-pull-orchestrator-api';
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
const BaseFilterIds = {
  gstinNodeId: 'gstin_node_id',
  returnPeriod: 'returnPeriod',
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
