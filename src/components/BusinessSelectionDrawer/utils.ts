import { DataViewerViews } from 'components/DataBrowser/types';
import { DATA_PULL_ORCHESTRATOR_TENANT } from './BusinessSelection/types';
import { PullRequestDownloadStatusEnumEnum, PullStatusResponse } from 'clients/clear-pull-orchestrator-api';
import { RETURN_PERIOD_FORMAT, RETURN_PERIOD_SHORTHAND_DISPLAY_FORMAT } from '@cleartax/clear-fe-util';
import moment from 'moment';

export const BUSINESS_SELECTION_ENABLED_VIEWS = [DataViewerViews.PURCHASE_REGISTER, DataViewerViews.SALES_REGISTER];

export const VOUCHER_DATE_ENABLED_VIEWS = [DataViewerViews.GENERAL_LEDGER, DataViewerViews.TRIAL_BALANCE];

export const getDataPullTenantForDataBrowserView = (viewType: DataViewerViews): DATA_PULL_ORCHESTRATOR_TENANT => {
  if (viewType === DataViewerViews.PURCHASE_REGISTER) {
    return DATA_PULL_ORCHESTRATOR_TENANT.PURCHASE_OVERVIEW;
  } else if (viewType === DataViewerViews.SALES_REGISTER) {
    return DATA_PULL_ORCHESTRATOR_TENANT.SALES_OVERVIEW;
  }
  return DATA_PULL_ORCHESTRATOR_TENANT.SALES_OVERVIEW;
};

export const getDownloadStatusFromPullStatus = (data?: PullStatusResponse): PullRequestDownloadStatusEnumEnum => {
  const downloadStatus = data?.pullRequestInfo?.downloadStatusEnum;
  if (!downloadStatus) {
    console.error(
      'value of :downloadStatusEnum is not present in:PullStatusResponse,PullRequestDownloadStatusEnumEnum.NotDownloaded is returned as fallback',
    );
    return PullRequestDownloadStatusEnumEnum.NotDownloaded;
  }
  return downloadStatus;
};

export const getReturnPeriodInDisplayFormat = (returnPeriod?: string): string => {
  return moment(returnPeriod, RETURN_PERIOD_FORMAT).format(RETURN_PERIOD_SHORTHAND_DISPLAY_FORMAT);
};
export const getLastItemFromArray = (list: any[]): any => {
  const lastItemIndex = list.length - 1;
  return list[lastItemIndex];
};
