import { RedWarningCircleIcon, CheckCircleSuccessIcon, RefreshBlackIcon } from '@cleartax/icons';
import { NotificationType, Stack, StackDirection, Text, ToastConfigType } from '@cleartax/mint';
import React from 'react';

type ToastMessageConfig = {
  message?: string;
  header?: string;
  description?: string;
};
export const getSuccessToastConfig = ({ message, header, description }: ToastMessageConfig): ToastConfigType => {
  return {
    variant: NotificationType.SUCCESS,
    header: (
      <Stack direction={StackDirection.LeftToRight}>
        <CheckCircleSuccessIcon height='16' width='16' color='#30A882' />
        <Text className='text-sm ps-4 ml-2' colorClass={'text-gray-700'}>
          {header ?? 'Success'}
        </Text>
      </Stack>
    ),
    content: (
      <div>
        <Text colorClass={'text-gray-900'} size='medium'>
          {message}
        </Text>
        <Text colorClass={'text-gray-900'} size='small'>
          {description}
        </Text>
      </div>
    ),
    duration: 3000,
  };
};
export const getInitiatedToastConfig = ({ header, message, description }: ToastMessageConfig): ToastConfigType => {
  return {
    variant: NotificationType.IN_PROGRESS,
    header: (
      <Stack direction={StackDirection.LeftToRight}>
        <RefreshBlackIcon height='16' width='16' color='#4996FC' />
        <Text className='text-sm ps-4 ml-2' colorClass={'text-gray-700'}>
          {header ?? 'Initiated'}
        </Text>
      </Stack>
    ),
    content: (
      <div>
        <Text colorClass={'text-gray-900'} size='medium'>
          {message}
        </Text>
        <Text colorClass={'text-gray-900'} size='small'>
          {description}
        </Text>
      </div>
    ),
    duration: 2000,
  };
};

export const getWarningToastConfig = ({ message, header, description }: ToastMessageConfig): ToastConfigType => {
  return {
    variant: NotificationType.WARNING,
    header: (
      <Stack direction={StackDirection.LeftToRight}>
        <RedWarningCircleIcon height='16' width='16' color='#F5A524' />
        <Text className='text-sm ps-4 ml-2' colorClass={'text-gray-700'}>
          {header ?? 'Warning'}
        </Text>
      </Stack>
    ),
    content: (
      <div>
        <Text colorClass={'text-gray-900'} size='medium'>
          {message}
        </Text>
        <Text colorClass={'text-gray-900'} size='small'>
          {description}
        </Text>
      </div>
    ),
    duration: 3000,
  };
};

export const getErrorToastConfig = ({ header, message, description }: ToastMessageConfig): ToastConfigType => {
  return {
    variant: NotificationType.FAILURE,
    header: (
      <Stack direction={StackDirection.LeftToRight}>
        <RedWarningCircleIcon color='#D0483D' height='16' width='16' />

        <Text className='text-sm ps-4  ml-2' colorClass={'text-gray-700'}>
          {header ?? 'Error'}
        </Text>
      </Stack>
    ),
    content: (
      <div>
        <Text colorClass={'text-gray-900'} size='medium'>
          {message || 'We faced some issue processing your request'}
        </Text>
        <Text colorClass={'text-gray-900'} size='small'>
          {description}
        </Text>
      </div>
    ),
    duration: 5000,
  };
};
