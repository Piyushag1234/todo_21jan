import React from 'react';
import { If, Stack, StackDirection, Text } from '@cleartax/mint';
import { TableRowData } from '../../../../types';
import { NODE_TYPES } from '../../../../config/constants';
import * as styles from './TextCell.module.scss';

interface TextCellProps {
  record: TableRowData;
}

const TextCell: React.FC<TextCellProps> = ({ record }) => {
  const showPan = record.dataType === NODE_TYPES.PAN && !!record.pan;
  const showGstin = (record.nodeType === NODE_TYPES.GSTIN || record.dataType === NODE_TYPES.PAN) && !!record.gstin;

  return (
    <Stack direction={StackDirection.TopDown}>
      <If condition={showPan}>
        <div>
          <span className={styles['label']}>PAN: </span>
          <span className={styles['value']}>{record.pan}</span>
        </div>
      </If>
      <If condition={showGstin}>
        <div>
          <span className={styles['label']}>GSTIN: </span>
          <span className={styles['value']}>{record.gstin}</span>
        </div>
      </If>
      <If condition={!record.pan && !record.gstin}>
        <Text size="xsmall">-</Text>
      </If>
    </Stack>
  );
};

export default React.memo(TextCell);
