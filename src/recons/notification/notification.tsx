// components
import { NotificationType, Stack, Text, StackDirection } from '@cleartax/mtsg-ui';
import React, { ReactNode } from 'react';
import { AlertIcon } from '@cleartax/icons';

export type DownloadToastConfig = {
  header: ReactNode;
  content: ReactNode;
  footer: ReactNode;
  duration: number;
  variant: NotificationType;
};

export const getApiFailureNotification = (message?: string, header?: string): DownloadToastConfig => {
  return {
    variant: NotificationType.FAILURE,
    header: (
      <Stack direction={StackDirection.LeftToRight}>
        <AlertIcon color='#D0483D' height='16' width='16' />
        <Text colorClass={'text-gray-700'} size='medium'>
          {header ?? 'Something went wrong!'}
        </Text>
      </Stack>
    ),
    content: (
      <div>
        <Text colorClass={'text-gray-900'} size={'small'}>
          {message}
        </Text>
      </div>
    ),

    footer: null,
    duration: 5000,
  };
};

const PermissionDeniedAccessCode = [403, 422];
const FallbackErrorMessage = 'We faced some error processing your request. Please contact support';
const FallbackErrorHeader = 'Reconciliation unsuccessful';
export const getErrorNotifcationFromResponse = (errorResponse: any): { message: string; header?: string } => {
  const statusCode = errorResponse?.statusCode;
  if (PermissionDeniedAccessCode.includes(statusCode)) {
    return {
      header: 'Insufficient user permissions',
      message:
        "You don't have the required permissions to access this GL reconciliation. Please contact your administrator to verify or grant the necessary permissions.",
    };
  }
  if (statusCode === 400) {
    return {
      header: errorResponse?.error ?? FallbackErrorHeader,
      message: errorResponse?.payload ?? FallbackErrorMessage,
    };
  }
  return {
    header: FallbackErrorHeader,
    message: FallbackErrorMessage,
  };
};
