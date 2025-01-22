import { AlertCircleSLabelIcon } from '@cleartax/ct-icons';
import { Text } from '@cleartax/mint';
import React from 'react';
import * as Styles from './Styles.module.scss';

export const Alert: React.FC<{
  text: string;
}> = ({ text }): JSX.Element => {
  return (
    <div className={Styles['error-header']}>
      <Text size='xsmall' className={Styles['sub-heading']}>
        <span className={Styles['error-icon-container']}>
          <AlertCircleSLabelIcon height='14px' width='14px' className={Styles['error-icon']} />
        </span>
        {text}
      </Text>
    </div>
  );
};
