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

export const generateMonthRangeArray = (minMonth: string | number, maxMonth: string | number): string[] => {
  if (!minMonth || !maxMonth) return [];

  const formatMonth = (month: string | number): string => {
    if (typeof month === 'number') {
      const monthStr = month.toString();
      const year = monthStr.slice(-4);
      const monthPart = monthStr.slice(0, -4).padStart(2, '0');
      return monthPart + year;
    }
    return month;
  };

  const minMonthStr = formatMonth(minMonth);
  const maxMonthStr = formatMonth(maxMonth);

  const minDate = new Date(parseInt(minMonthStr.slice(2), 10), parseInt(minMonthStr.slice(0, 2), 10) - 1);
  const maxDate = new Date(parseInt(maxMonthStr.slice(2), 10), parseInt(maxMonthStr.slice(0, 2), 10) - 1);
  const months: string[] = [];

  while (minDate <= maxDate) {
    const monthStr = (minDate.getMonth() + 1).toString().padStart(2, '0') + minDate.getFullYear().toString();
    months.push(monthStr);
    minDate.setMonth(minDate.getMonth() + 1);
  }

  return months;
};
