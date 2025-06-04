import { CheckCircleFillIcon, ErrorIcon } from '@cleartax/icons';
import { NotificationType, Spinner, Stack, StackDirection, Text } from '@cleartax/mtsg-ui';

import * as ToastStyles from './Toast.module.scss';
import { ToastConfig } from './types';
import React from 'react';

export const getErrorToastConfig = (errorDescription: string): ToastConfig => {
  return {
    variant: NotificationType.FAILURE,
    header: (
      <Stack direction={StackDirection.LeftToRight}>
        <ErrorIcon color='red' height='20px' width='20px' />
        <Text className={ToastStyles['toast-header']} colorClass={'text-gray-700'}>
          Error
        </Text>
      </Stack>
    ),
    content: (
      <div>
        <Text colorClass={'text-gray-900'} size='medium'>
          {errorDescription}
        </Text>
      </div>
    ),
    duration: 5000,
  };
};

export const getSuccessToastConfig = (successDescription: string): ToastConfig => {
  return {
    variant: NotificationType.SUCCESS,
    header: (
      <Stack direction={StackDirection.LeftToRight}>
        <CheckCircleFillIcon color='#30A882' height='20px' width='20px' />
        <Text className={ToastStyles['toast-header']} colorClass={'text-gray-700'}>
          Success
        </Text>
      </Stack>
    ),
    content: (
      <div>
        <Text colorClass={'text-gray-900'} size='medium'>
          {successDescription}
        </Text>
      </div>
    ),
    duration: 5000,
  };
};

export const getInProgressToastConfig = (msgDescription: string): ToastConfig => {
  return {
    variant: NotificationType.INFO,
    header: (
      <Stack direction={StackDirection.LeftToRight}>
        <Spinner />
        <Text className={ToastStyles['toast-header']} colorClass={'text-gray-700'}>
          In Progress
        </Text>
      </Stack>
    ),
    content: (
      <div>
        <Text colorClass={'text-gray-900'} size='medium'>
          {msgDescription}
        </Text>
      </div>
    ),
    duration: 5000,
  };
};

export const getUploadNotificationToastConfig = (message: string, variant: NotificationType): ToastConfig => {
  return {
    variant,
    header: (
      <Stack direction={StackDirection.LeftToRight}>
        {variant === 'SUCCESS' || variant === 'IN_PROGRESS' ? (
          <CheckCircleFillIcon color='#30A882' height='20px' width='20px' />
        ) : (
          <ErrorIcon color='red' height='20px' width='20px' />
        )}
        <Text className={ToastStyles['toast-header']} colorClass={'text-gray-700'}>
          {variant === NotificationType.IN_PROGRESS ? `3 mins left` : `Just Now`}
        </Text>
      </Stack>
    ),
    content: (
      <div>
        <Text colorClass={'text-gray-900'} size='medium'>
          {message}
        </Text>
      </div>
    ),
    duration: 5000,
  };
};
