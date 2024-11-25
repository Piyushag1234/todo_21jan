import { AlertCircleSLabelIcon } from '@cleartax/ct-icons';
import { NotificationType, Text, ToastConfigType, Stack, StackDirection } from '@cleartax/mint';
import React from 'react';

export const getErrorToastConfig = (message?: string): ToastConfigType => {
  return {
    variant: NotificationType.FAILURE,
    header: (
      <Stack direction={StackDirection.LeftToRight}>
        <AlertCircleSLabelIcon color='red' height='20px' width='20px' />

        <Text className='text-sm ps-4 ' colorClass={'text-gray-700'}>
          Error
        </Text>
      </Stack>
    ),
    content: (
      <div>
        <Text colorClass={'text-gray-900'} size='medium'>
          {message || 'Something went wrong'}
        </Text>
      </div>
    ),
    duration: 5000,
  };
};
