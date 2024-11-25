import React from 'react';

import { Button, MessageParams, NotificationType } from '@cleartax/mtsg-ui';

// types
import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { useDownload } from 'containers/ClearDataBrowser/hooks/useDownload';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { EventTypes, NotificationPayload } from './types';

export const Action: React.FC<{ message: MessageParams<NotificationPayload>; isLiveNotification?: boolean }> = ({
  message,
}) => {
  const type = message?.payload?.activityType || '';
  const status = message?.payload?.activityStatus || '';
  const { handleReportDownload } = useDownload();

  switch (type) {
    case EventTypes.DATA_BROWSER_GL_DOWNLOAD:
      if (status === NotificationType.SUCCESS) {
        return (
          <>
            <Button
              variant='text'
              text='Download Report'
              onClick={() => {
                handleReportDownload(
                  message?.payload?.meta.notificationArgs?.taskId,
                  getOrgIdFromStorage(),
                  getWorkspaceIdFromStorage(),
                  Tenant.GL_STREAM,
                );
              }}
              color='primary'
            />
          </>
        );
      }
      return null;
    default:
      return null;
  }
};
