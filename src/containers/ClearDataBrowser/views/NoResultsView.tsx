import { NoReconcilliationIcon } from '@cleartax/icons';
import React from 'react';
import * as Styles from './NoResultsView.module.scss';
import { Stack, StackDirection, Text } from '@cleartax/mint';

const NoResultsView: React.FC = () => {
  return (
    <Stack direction={StackDirection.TopDown} className={Styles['no-results-container']}>
      <NoReconcilliationIcon className={Styles['no-results-icon']} />
      <Text className={Styles['no-results-heading']}>No Results Found</Text>
      <Text className={Styles['no-results-subheading']}>Please try a different search term.</Text>
    </Stack>
  );
};

export default React.memo(NoResultsView);
