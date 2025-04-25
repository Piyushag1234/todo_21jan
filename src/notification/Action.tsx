import React from 'react';

import { Button, MessageParams, NotificationType } from '@cleartax/mtsg-ui';

import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
// types

// import { useDownload } from 'containers/ClearDataBrowser/hooks/useDownload';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { EventTypes, NotificationPayload } from './types';
import { Tenant } from '@/queries/types';

// sentry
import * as Sentry from '@sentry/react';
import { beforeCapture, Fallback } from '@/shared/sentry';

export const Action: React.FC<{ message: MessageParams<NotificationPayload>; isLiveNotification?: boolean }> =
  Sentry.withErrorBoundary(
    React.memo(({ message }) => {
      const type = message?.payload?.activityType || '';
      const status = message?.payload?.activityStatus || '';
      const { handleReportDownload } = ClearDataBrowserUtils?.useDownload?.();

      switch (type) {
        case EventTypes.DATA_BROWSER_GL_DOWNLOAD:
        case EventTypes.INGESTION_ERROR_REPORT_DOWNLOAD:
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
    }),
    {
      beforeCapture,
      fallback: <Fallback />,
    },
  );
