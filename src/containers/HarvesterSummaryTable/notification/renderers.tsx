import React, { useCallback } from 'react';
import get from 'lodash/get';
import { MessageParams, NotificationConfig, Text, Button, If } from '@cleartax/mint';

// types
import { ActionType, EventTypes, NotificationPayload, HarvesterNotificationType } from './types';

// constants
import { getTitle, getContent, getHeading, getActionMapping } from './constants';

import { AxiosResponse } from 'axios';
import { PublicReportsApiServiceInstance } from 'services/clear-harvester/public-report-api';

const getTitleRender = (message: MessageParams<NotificationPayload>): string => {
  const activityType = message?.payload?.activityType || '';
  const status = message?.payload?.activityStatus || message?.payload?.status;
  const title = getTitle(message)?.[activityType]?.[status];
  return title;
};

export const getContentRenderer = (message: MessageParams<NotificationPayload>): React.ReactNode => {
  const activityType = message?.payload?.activityType || '';
  const status = message?.payload?.activityStatus || message?.payload?.status;
  const content = getContent(message)?.[activityType]?.[status] || '';

  return (
    <If condition={!!content}>
      <Text size='small' colorClass='text-gray-700'>
        {content}
      </Text>
    </If>
  );
};

export const Action: React.FC<{ message: MessageParams<NotificationPayload> }> = React.memo(({ message }) => {
  const activityType = message?.payload?.activityType || '';
  const status = message?.payload?.activityStatus || '';
  const action = getActionMapping()?.[activityType]?.[status];

  const fetchActivityDownload = useCallback(
    async (activityId: string) => {
      try {
        const encodedClientInfo = JSON.parse(
          get(message, 'payload.meta.notificationArgs.metadata.encodedClientInfo') || `{}`,
        );
        const { tenant, business, mode, productName } = encodedClientInfo || {};
        const response: AxiosResponse = await PublicReportsApiServiceInstance.downloadResponse({
          activityId,
          mode,
          tenant,
          xCleartaxProduct: productName,
          nodeId: business?.id,
          nodeType: business?.nodeType,
          options: {
            headers: {
              'x-cleartax-tenant': tenant,
              'x-cleartax-product': productName,
              'x-node-id': business?.id,
              'x-node-type': business?.nodeType,
            },
          },
        });
        if (response?.data) window.open(response.data, '_blank');
      } catch (err) {
        console.error(err);
      }
    },
    [message],
  );

  const onClickActionFooter = useCallback(() => {
    if (action) {
      const activityId = message?.payload?.id;

      if (action.type === ActionType.download) {
        fetchActivityDownload(activityId);
      }
    }
  }, [action, fetchActivityDownload, message?.payload?.id]);

  if (action)
    return (
      <Button
        hierarchy='text-primary'
        text={action.label}
        onClick={onClickActionFooter}
        iconRight={action.icon ? action.icon : null}
      />
    );

  return null;
});

export const getHeadingRender = (message: MessageParams<NotificationPayload>): string => {
  return getHeading(message) || '';
};

export const getaHarvesterTableNotificationConfigs = (
  message: MessageParams<NotificationPayload>,
  isLiveNotification?: boolean,
): NotificationConfig | null => {
  const { activityType, activityStatus } = message.payload;

  switch (activityType) {
    case EventTypes.REPORT_GENERATION:
      return {
        heading: getHeadingRender(message),
        title: getTitleRender(message),
        content: getContentRenderer(message),
        type: HarvesterNotificationType[activityStatus],
        action: <Action message={message} />,
      };
    default:
      return null;
  }
};
