import { Spinner } from '@cleartax/mint';
import React from 'react';
import * as Styles from './LoadingState.module.scss';
import { Stack, StackDirection, Text } from '@cleartax/mint';

export type LoadingStateProps = {
  loadingText?: string;
  loadingSubtext?: string;
};

const LoadingState: React.FC<LoadingStateProps> = ({
  loadingText = 'Fetching Results',
  loadingSubtext = 'Please wait',
}) => {
  return (
    <Stack direction={StackDirection.TopDown} className={Styles['container']}>
      <Spinner />
      <Text className={Styles['loading-heading']}>{loadingText}</Text>
      <Text className={Styles['loading-subheading']}>{loadingSubtext}</Text>
    </Stack>
  );
};

export default React.memo(LoadingState);
