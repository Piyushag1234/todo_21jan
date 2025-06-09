import React, { useCallback } from 'react';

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
import { useToast } from 'enterprise-shell-remote/ToastService';
import { getSuccessToastConfig } from '@/config/notificationConfig';
export const Action: React.FC<{ message: MessageParams<NotificationPayload>; isLiveNotification?: boolean }> =
  Sentry.withErrorBoundary(
    React.memo(({ message }) => {
      const type = message?.payload?.activityType || '';
      const status = message?.payload?.activityStatus || '';
      const { handleReportDownload } = ClearDataBrowserUtils?.useDownload?.();
      const { Toast } = useToast();
      const DATA_DOWNLOAD_SUCCESS_NOTIFICATION_MESSAGE = {
        message: 'Your file is on its way',
        description: 'It may take some time depending on the file size.',
      };
      const handleDownloadReportClick = useCallback(() => {
        Toast.add(getSuccessToastConfig(DATA_DOWNLOAD_SUCCESS_NOTIFICATION_MESSAGE));
        handleReportDownload(
          message?.payload?.meta.notificationArgs?.taskId,
          getOrgIdFromStorage(),
          getWorkspaceIdFromStorage(),
          Tenant.GL_STREAM,
        );
      }, []);
      switch (type) {
              case EventTypes.DATA_BROWSER_GL_DOWNLOAD:
                if(status=== NotificationType.SUCCESS) {
                return (
                  <>
                    <Button
                      variant='text'
                      text='Download Report'
                      onClick={handleDownloadReportClick}
                      color='primary'
                    />
                  </>
                );
              }
              return null;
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
        case EventTypes.ONE_INTEGRATION_BULK_COMMAND_DOWNLOAD:
          if (status === NotificationType.SUCCESS) {
            return (
              <Button
                variant='text'
                text='Download report'
                onClick={() => {
                  window.open(message?.payload?.meta?.notificationArgs?.s3Urls?.[0], '_blank');
                }}
              />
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
