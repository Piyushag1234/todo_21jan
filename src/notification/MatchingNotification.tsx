import { GitDiffIcon } from '@cleartax/icons';
import { MessageParams, NotificationType } from '@cleartax/mint';
import { Button, stringToBase64 } from '@cleartax/mtsg-ui';
import React from 'react';
import { getNotificationTypeByActivityStatus, tryParseJSON } from './utils';
import { NotificationConfig, NotificationPayload } from './types';
import { GL_RECON_LABEL_MAP, GL_RECON_TYPES } from '@/components/Launchpad/Launchpad1Cards/constant';
import { useHistory } from 'react-router-dom';
import { getReconHomeRoute } from '@/recons/config/commonConfig/constants';

export const getMatchingNotificationConfig = (message: MessageParams<NotificationPayload>): NotificationConfig => {
  const actionStatus = message?.payload?.activityStatus || '';

  return {
    headingIcon: <GitDiffIcon width={18} height={18} />,
    heading: getMatchingNotificationHeader(message),
    title: getMatchingNotificationTitle(message),
    content: getMatchingNotificationContent(message),
    type: getNotificationTypeByActivityStatus(actionStatus),
    action: actionStatus == NotificationType.SUCCESS ? <ViewReconNoticiationAction message={message} /> : null,
  };
};

const getMatchingNotificationHeader = (message: MessageParams<NotificationPayload>) => {
  const createdAt = getCurrentDateTimeFromUTC(message?.createdAt);
  const meta = message?.payload?.meta;
  const { gstin } = tryParseJSON(meta?.taskContext);
  const nodeId = meta?.message;
  const isPAN = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(nodeId);
  const isGSTIN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[0-9A-Z]{3}$/.test(nodeId);
  if (isGSTIN) {
    return `GSTIN: ${meta?.message || gstin || ''} - Recon triggered at ${createdAt}`;
  }
  if (isPAN) {
    return `PAN: ${meta?.message || ''} - Recon triggered at ${createdAt}`;
  }
  return `${meta?.message || ''} - Recon triggered at ${createdAt}`;
};

const ViewReconNoticiationAction: React.FC<{ message: MessageParams<NotificationPayload> }> = ({ message }) => {
  const history = useHistory();
  const actionStatus = message?.payload?.activityStatus || '';
  if (actionStatus !== NotificationType.SUCCESS) return null;
  const { path, appliedDocumentViewMatchingFilters, ...rest } = tryParseJSON(message?.payload?.meta?.taskContext);
  const reconType = rest.xCleartaxMatchingType as GL_RECON_TYPES;
  const reconHomeRoute = getReconHomeRoute(reconType as any);
  const reconPath = `${reconHomeRoute}&reconContext=${stringToBase64(JSON.stringify(rest))}`;

  return <Button variant='text' text='View Result' onClick={() => history.push(reconPath)} color='primary' />;
};

const getMatchingNotificationTitle = (message: MessageParams<NotificationPayload>) => {
  const actionStatus = getNotificationTypeByActivityStatus(message?.payload?.activityStatus || '');
  const taskContext = tryParseJSON(message?.payload?.meta?.taskContext);
  const reconType = taskContext.xCleartaxMatchingType as GL_RECON_TYPES;
  const reconTypeLabel = GL_RECON_LABEL_MAP[reconType] ?? '';

  switch (actionStatus) {
    case NotificationType.IN_PROGRESS:
      return `${reconTypeLabel} reconciliation in progress`;
    case NotificationType.SUCCESS:
      return `${reconTypeLabel} reconciliation successful`;
    case NotificationType.FAILURE:
      return `${reconTypeLabel} reconciliation unsuccessful`;
    default:
      return '';
  }
};

const getMatchingNotificationContent = (message: MessageParams<NotificationPayload>) => {
  const failureMessage = message?.payload?.meta?.secondaryText;
  const actionStatus = message?.payload?.activityStatus || '';

  switch (actionStatus) {
    case NotificationType.IN_PROGRESS:
      return `Your reconciliation is in progress and will be completed in sometime`;
    case NotificationType.SUCCESS:
      return `Your reconciliation is successful`;
    case NotificationType.FAILURE:
      return failureMessage ?? `Your reconciliation is unsuccessful. Pls try again later`;
    default:
      return '';
  }
};

export function getCurrentDateTimeFromUTC(utcTimestamp: string): string {
  const date = new Date(utcTimestamp); // Create a Date object from the UTC timestamp
  const localTime = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }); // Convert to local time
  return localTime;
}
