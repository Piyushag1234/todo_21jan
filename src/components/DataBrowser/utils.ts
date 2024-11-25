import { PullStatusResponse } from 'clients/clear-pull-orchestrator-api';
import { FieldDataTypeEnum } from 'clients/data-browser-api';
import { FilterInterface } from 'components/Filter/types';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';
import { createFilterConfig } from 'containers/ClearDataBrowser/utils/filterUtils';

const BaseFilterIds = {
  gstinNodeId: 'gstin_node_id',
  returnPeriod: 'returnPeriod',
};
export const createBaseFilter = (pullStatusData?: PullStatusResponse): FilterInterface[] | undefined => {
  if (pullStatusData?.pullRequestInfo) {
    const gstinNodeIdFilter = createFilterConfig(
      BaseFilterIds.gstinNodeId,
      FieldDataTypeEnum.String,
      'IN',
      (pullStatusData.pullRequestInfo.gstinNodeIds ?? []).join(','),
      LogicalOp.AND,
    );

    const returnPeriodFilter = createFilterConfig(
      BaseFilterIds.returnPeriod,
      FieldDataTypeEnum.String,
      'IN',
      (pullStatusData.pullRequestInfo.returnPeriod ?? []).join(','),
      LogicalOp.AND,
    );

    return [gstinNodeIdFilter, returnPeriodFilter];
  }
  return;
};
