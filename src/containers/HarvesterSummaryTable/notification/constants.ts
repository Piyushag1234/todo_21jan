import { NotificationType } from '@cleartax/mtsg-ui';
import { Message, EventTypes, NotificationPayload, ActionMapper, ActionType } from './types';
import upperFirst from 'lodash/upperFirst';
import get from 'lodash/get';
import { MessageParams } from '@cleartax/mint';
import dayjs from 'dayjs';

export const NOTIFICATION_DATE_TIME_FORMAT = 'YYYY-MM-DDThh:mm:ss:SSSZ';
export const TIME_DATE_FORMAT = 'h:mmA, DD MMM YY';

export const getTitle: (message: MessageParams<NotificationPayload>) => Message = (message) => {
  const encodedClientInfo = JSON.parse(
    get(message, 'payload.meta.notificationArgs.metadata.encodedClientInfo') || `{}`,
  );
  const { documentLabel = 'sales', reportTypeLabel = '' } = encodedClientInfo || {};
  return {
    [EventTypes.REPORT_GENERATION]: {
      [NotificationType.SUCCESS]: upperFirst(`${documentLabel} ${reportTypeLabel} report successfully generated.`),
      [NotificationType.PROCESSING]: `Generating ${documentLabel} ${reportTypeLabel} report. Please wait`,
      [NotificationType.FAILURE]: upperFirst(
        `Failed to generate ${documentLabel} ${reportTypeLabel} report. Please re-try`,
      ),
    },
  };
};

export const getContent: (message: MessageParams<NotificationPayload>) => Message = (message) => {
  const encodedClientInfo = JSON.parse(
    get(message, 'payload.meta.notificationArgs.metadata.encodedClientInfo') || `{}`,
  );
  const business = get(encodedClientInfo, 'business', {});
  const { identifier = '', nodeType = '' } = business;

  return {
    [EventTypes.REPORT_GENERATION]: {
      [NotificationType.SUCCESS]: nodeType && identifier ? `${nodeType}: ${identifier}` : '',
      [NotificationType.PROCESSING]: nodeType && identifier ? `${nodeType}: ${identifier}` : '',
      [NotificationType.FAILURE]: nodeType && identifier ? `${nodeType}: ${identifier}` : '',
    },
  };
};

export const getHeading = (message: MessageParams<NotificationPayload>): string => {
  const createdAt = message.createdAt;
  const notificationTime =
    createdAt && dayjs(createdAt, NOTIFICATION_DATE_TIME_FORMAT).isValid()
      ? dayjs(createdAt, NOTIFICATION_DATE_TIME_FORMAT).format(TIME_DATE_FORMAT)
      : ``;

  const showJustNow = Math.abs(dayjs(createdAt, NOTIFICATION_DATE_TIME_FORMAT).diff(dayjs(), `m`)) < 2;
  const timeHeading = showJustNow ? `Just now` : notificationTime;

  return timeHeading;
};

export const getActionMapping: () => ActionMapper = () => {
  return {
    [EventTypes.REPORT_GENERATION]: {
      [NotificationType.SUCCESS]: {
        type: ActionType.download,
        label: 'Download Report',
      },
    },
  };
};
