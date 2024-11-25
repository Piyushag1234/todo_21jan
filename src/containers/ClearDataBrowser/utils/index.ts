import { useDownload } from '../hooks/useDownload';
import { getFormattedDate } from '../renderer/utils';
import { getWhereClause } from '../query/QueryGenerator';
import { createFilterConfig } from './filterUtils';
import { getNotificationTypeByActivityStatus } from './notificationUtils';
// Utils which can be used by the consumers
export default {
  createFilterConfig: createFilterConfig,
  useDownload: useDownload,
  getNotificationTypeByActivityStatus: getNotificationTypeByActivityStatus,
  getFormattedDate: getFormattedDate,
  getWhereClause: getWhereClause,
};
