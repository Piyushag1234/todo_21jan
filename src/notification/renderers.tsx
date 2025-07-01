import { Button, MessageParams, Text } from '@cleartax/mtsg-ui';
import React from 'react';

import { ChecksIcon, DownloadFillIcon, UploadNewIcon } from '@cleartax/icons';

// types
import { EventTypes, NotificationConfig, NotificationPayload, NotificationType } from './types';

// constants

import moment from 'moment';
import { Action } from './Action';
import { hasAction, reconSettingsTitle, Tenant, title } from './constants';
import * as NotificationStyles from './Notification.module.scss';
import { getNotificationTypeByActivityStatus } from './utils';
import { getMatchingNotificationConfig } from './MatchingNotification';

// import { Tenant } from 'types/appTypes';
const getAction = (message: MessageParams<NotificationPayload>) => {
  const type = message?.payload?.activityType || '';
  const status = getNotificationTypeByActivityStatus(message?.payload?.activityStatus);

  return type && hasAction[type] ? hasAction[type][status] : false;
};
const getTitle = (message: MessageParams<NotificationPayload>) => {
  const {
    payload: { activityType, activityStatus, meta } = { activityType: '', activityStatus: '', meta: { tenant: '' } },
  } = message;
  const type = activityType;
  const status = getNotificationTypeByActivityStatus(activityStatus as NotificationType);
  if (meta?.tenant === Tenant.RECONSETTINGS) {
    return type && reconSettingsTitle[type] ? reconSettingsTitle[type][status] : '';
  }
  return type && title[type] ? title[type][status] : '';
};

const getContent = (message: MessageParams<NotificationPayload>) => {
  const metaInfo = message?.payload?.meta;
  const type = message?.payload?.activityType || '';
  const status = getNotificationTypeByActivityStatus(message?.payload?.activityStatus);

  switch (type) {
    case EventTypes.PULL_DOWNLOAD:
    case EventTypes.PULL_TRIGGER:
      if (
        [
          NotificationType.SUCCESS,
          NotificationType.IN_PROGRESS,
          NotificationType.FAILURE,
          NotificationType.FAILED,
        ].includes(status)
      ) {
        return <Text size='xsmall' colorClass='text-gray-700'>{`${metaInfo?.message || ''}`}</Text>;
      }
      return null;
    case EventTypes.ACTIVITY_CREATED:
    case EventTypes.ACTIVITY_COMPLETED:
      if (
        [
          NotificationType.SUCCESS,
          NotificationType.IN_PROGRESS,
          NotificationType.FAILURE,
          NotificationType.FAILED,
        ].includes(status)
      ) {
        if (metaInfo?.tenant === Tenant.RECONSETTINGS) {
          return <Text size='xsmall' colorClass='text-gray-700'>{`GL Recon Settings configured`}</Text>;
        }
        return <Text size='xsmall' colorClass='text-gray-700'>{`${metaInfo?.filename || ''}`}</Text>;
      }
      return null;
    case EventTypes.DATA_BROWSER_GL_DOWNLOAD:
      if ([NotificationType.SUCCESS].includes(status)) {
        return (
          <div title={metaInfo?.notificationArgs?.metadata?.fileName}>
            <Text size='xsmall' colorClass='text-gray-700' className={NotificationStyles['file-name-trim']}>
              {metaInfo?.notificationArgs?.metadata?.fileName}
            </Text>
          </div>
        );
      }
      return null;
    case EventTypes.DATA_BROWSER_GL_RECON_CONFIG_SETTINGS_DOWNLOAD:
      if ([NotificationType.SUCCESS].includes(status)) {
        return (
          <div title={metaInfo?.notificationArgs?.metadata?.fileName}>
            <Text size='xsmall' colorClass='text-gray-700' className={NotificationStyles['file-name-trim']}>
              Please download the report to view the data
            </Text>
          </div>
        );
      }
      return null;
    case EventTypes.INGESTION_ERROR_REPORT_DOWNLOAD:
      if ([NotificationType.SUCCESS].includes(status)) {
        return (
          <div title={metaInfo?.notificationArgs?.metadata?.fileName}>
            <Text size='xsmall' colorClass='text-gray-700' className={NotificationStyles['file-name-trim']}>
              {metaInfo?.notificationArgs?.metadata?.fileName}
            </Text>
          </div>
        );
      }
      return null;
    case EventTypes.ONE_INTEGRATION_BULK_COMMAND_DOWNLOAD:
      if ([NotificationType.IN_PROGRESS].includes(status)) {
        return (
          <Text size='xsmall' colorClass='text-gray-700'>{`You will be notified once the action is completed`}</Text>
        );
      }
      return null;
    default:
      return null;
  }
};

const getHeadingIcon = (message: MessageParams<NotificationPayload>) => {
  const type = message?.payload?.activityType || '';
  switch (type) {
    case EventTypes.ACTIVITY_COMPLETED:
    case EventTypes.ACTIVITY_CREATED:
      return <UploadNewIcon width={18} height={18} />;
    case EventTypes.PULL_DOWNLOAD:
    case EventTypes.PULL_TRIGGER:
      return <DownloadFillIcon width={18} height={18} />;
    case EventTypes.DISCARD_RECORDS_COMPLETED:
    case EventTypes.RECOVER_DOCS_COMPLETED:
      return <ChecksIcon width={18} height={18} />;
    case EventTypes.DATA_BROWSER_GL_DOWNLOAD:
      return <DownloadFillIcon width={18} height={18} />;
    case EventTypes.DATA_BROWSER_GL_RECON_CONFIG_SETTINGS_DOWNLOAD:
      return <DownloadFillIcon width={18} height={18} />;
    case EventTypes.INGESTION_ERROR_REPORT_DOWNLOAD:
      return <DownloadFillIcon width={18} height={18} />;
    case EventTypes.ONE_INTEGRATION_BULK_COMMAND_DOWNLOAD:
      return <DownloadFillIcon width={18} height={18} />;
    default:
      return null;
  }
};

const getHeadingText = (message: MessageParams<NotificationPayload>) => {
  const meta = message?.payload?.meta;
  const type = message?.payload?.activityType || '';
  const gstin = meta?.gstinList?.length ? meta?.gstinList[0] : '';

  switch (type) {
    case EventTypes.ACTIVITY_COMPLETED:
      if (meta?.tenant === Tenant.RECONSETTINGS) {
        return `${moment(message.updatedAt).format('h:mm a DD MMM YY')}`;
      }
      return ``;
    case EventTypes.ACTIVITY_CREATED:
      if (meta?.tenant === Tenant.RECONSETTINGS) {
        return `${moment(message.updatedAt).format('h:mm a DD MMM YY')}`;
      }
      return ``;
    case EventTypes.PULL_DOWNLOAD:
    case EventTypes.PULL_TRIGGER:
      return `Downloading`;
    case EventTypes.DISCARD_RECORDS_COMPLETED:
      return `Records deleted`;
    case EventTypes.RECOVER_DOCS_COMPLETED:
      return `Records restored successfully`;
    case EventTypes.DATA_BROWSER_GL_DOWNLOAD:
      return `${moment(message.updatedAt).format('h:mm a DD MMM YY')}`;
    case EventTypes.DATA_BROWSER_GL_RECON_CONFIG_SETTINGS_DOWNLOAD:
      return `GL Recon Config Settings Report: ${moment(message.updatedAt).format('h:mm a DD MMM YY')}`;
    case EventTypes.INGESTION_ERROR_REPORT_DOWNLOAD:
      return `Ingestion error report`;
    case EventTypes.ONE_INTEGRATION_BULK_COMMAND_DOWNLOAD:
      return `Bulk Download Report`;
    default:
      return '';
  }
};

export const getNotificationConfigs = (
  message: MessageParams<NotificationPayload>,
  isLiveNotification?: boolean,
): NotificationConfig | null => {
  const {
    activityType,
    activityStatus,
    meta: { tenant },
  } = message.payload;
  switch (activityType) {
    case EventTypes.ACTIVITY_COMPLETED:
    case EventTypes.ACTIVITY_CREATED:
    case EventTypes.ACTIVITY_DISCARDED:
    case EventTypes.PULL_DOWNLOAD:
    case EventTypes.PULL_TRIGGER:
    case EventTypes.DATA_OVERVIEW_REPORT_DOWNLOAD:
    case EventTypes.REPORT_DOWNLOAD:
    case EventTypes.DISCARD_RECORDS_COMPLETED:
    case EventTypes.RECOVER_DOCS_COMPLETED:
      return {
        headingIcon: getHeadingIcon(message),
        heading: getHeadingText(message),
        title: getTitle(message),
        content: getContent(message),
        type: getNotificationTypeByActivityStatus(activityStatus),
        // action: getAction(message) ? <Action message={message} isLiveNotification={isLiveNotification} /> : null,
      };
    case EventTypes.MATCHING:
      return getMatchingNotificationConfig(message);
    case EventTypes.DATA_BROWSER_GL_DOWNLOAD:
    case EventTypes.DATA_BROWSER_GL_RECON_CONFIG_SETTINGS_DOWNLOAD:
    case EventTypes.INGESTION_ERROR_REPORT_DOWNLOAD:
    case EventTypes.ONE_INTEGRATION_BULK_COMMAND_DOWNLOAD:
      return {
        headingIcon: getHeadingIcon(message),
        heading: getHeadingText(message),
        title: getTitle(message),
        content: getContent(message),
        type: getNotificationTypeByActivityStatus(activityStatus),
        action: getAction(message) ? <Action message={message} isLiveNotification={isLiveNotification} /> : null,
      };
    default:
      return null;
  }
};
