import React from 'react';
import { Stack, StackDirection, Text } from '@cleartax/mint';
import { TableRowData } from '../../../../types';
import { NODE_TYPES } from '../../../../config/constants';
import * as styles from './TextCell.module.scss';

interface TextCellProps {
  record: TableRowData;
}

const TextCell: React.FC<TextCellProps> = ({ record }) => {
  return (
    <Stack direction={StackDirection.TopDown}>
      {record.dataType === NODE_TYPES.PAN && record.pan && (
        <div>
          <span className={styles['label']}>PAN: </span>
          <span className={styles['value']}>{record.pan}</span>
        </div>
      )}
      {record.nodeType === NODE_TYPES.GSTIN && record.gstin && (
        <div>
          <span className={styles['label']}>GSTIN: </span>
          <span className={styles['value']}>{record.gstin}</span>
        </div>
      )}
      {record.dataType === NODE_TYPES.PAN && record.gstin && (
        <div>
          <span className={styles['label']}>GSTIN: </span>
          <span className={styles['value']}>{record.gstin}</span>
        </div>
      )}
      {!record.pan && !record.gstin && <Text size="xsmall">-</Text>}
    </Stack>
  );
};

export default React.memo(TextCell);
