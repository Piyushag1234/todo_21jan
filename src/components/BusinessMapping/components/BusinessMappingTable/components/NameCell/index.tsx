import React from 'react';
import { Stack, StackDirection, Tag, Text } from '@cleartax/mint';
import { TableRowData } from '../../../../types';

interface NameCellProps {
  name: string;
  record?: TableRowData;
}

const NameCell: React.FC<NameCellProps> = ({ name, record }) => {
  const gstinCount = record?.children?.length || 0;
  const nodeType = record?.nodeType || '';
  const isPanLevel = nodeType.toUpperCase() === 'PAN';

  let displayName = name;
  if (!isPanLevel && name.includes(' — ')) {
    const parts = name.split(' — ');
    displayName = parts[parts.length - 1].trim();
  }

  if (!isPanLevel && displayName) {
    displayName = displayName.charAt(0).toUpperCase() + displayName.slice(1);
  }

  return (
    <Stack direction={StackDirection.LeftToRight} className="gap-2">
      <Text bold={isPanLevel ? 'bold' : 'semibold'}>{displayName}</Text>
      {isPanLevel && (
        <Tag variant="primary">{`${gstinCount} GSTIN${gstinCount !== 1 ? 'S' : ''}`}</Tag>
      )}
    </Stack>
  );
};

export default React.memo(NameCell);
