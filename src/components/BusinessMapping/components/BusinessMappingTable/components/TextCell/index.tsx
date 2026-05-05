import React from 'react';
import { Stack, StackDirection, Text } from '@cleartax/mint';
import { TableRowData } from '../../../../types';
import { NODE_TYPES } from '../../../../config/constants';

interface TextCellProps {
  record: TableRowData;
}

const TextCell: React.FC<TextCellProps> = ({ record }) => {
  return (
    <Stack direction={StackDirection.TopDown}>
      {record.dataType === NODE_TYPES.PAN && record.pan && (
        <div>
          <Text size="small" colorClass="text-gray-400">PAN: </Text>
          <Text size="small">{record.pan}</Text>
        </div>
      )}
      {record.nodeType === NODE_TYPES.GSTIN && record.gstin && (
        <div>
          <Text size="small" colorClass="text-gray-400">GSTIN: </Text>
          <Text size="small">{record.gstin}</Text>
        </div>
      )}
      {record.dataType === NODE_TYPES.PAN && record.gstin && (
        <div>
          <Text size="small" colorClass="text-gray-400">GSTIN: </Text>
          <Text size="small">{record.gstin}</Text>
        </div>
      )}
      {!record.pan && !record.gstin && <Text size="small">-</Text>}
    </Stack>
  );
};

export default React.memo(TextCell);
