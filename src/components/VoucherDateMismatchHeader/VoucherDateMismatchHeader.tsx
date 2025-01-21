import { AlertTriangleSLabelIcon } from '@cleartax/ct-icons';
import { Text } from '@cleartax/mint';
import React from 'react';
import * as Styles from './Styles.module.scss';

export const VoucherDateMismatchHeader: React.FC<{
  firstSectionName: string;
  secondSectionName: string;
}> = ({ firstSectionName, secondSectionName }): JSX.Element => {
  return (
    <div className={Styles['error-header']}>
      <AlertTriangleSLabelIcon color='red' height='14px' width='14px' className={Styles['error-icon']} />
      <Text size='xsmall' className={Styles['sub-heading']}>
        You have set different date ranges for {firstSectionName} and {secondSectionName}
      </Text>
    </div>
  );
};
