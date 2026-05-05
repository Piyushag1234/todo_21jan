import React from 'react';
import { Stack, StackDirection, Tag, Text } from '@cleartax/mint';
import * as styles from './NameCell.module.scss';
import { TableRowData } from '../../../../types';

interface NameCellProps {
  name: string;
  record?: TableRowData;
  isExpanded?: boolean;
  onToggleExpand?: (expanded: boolean) => void;
}

const NameCell: React.FC<NameCellProps> = ({ name, record, isExpanded, onToggleExpand }) => {
  const gstinCount = record?.children?.length || 0;
  const nodeType = record?.nodeType || '';
  const isPanLevel = nodeType.toUpperCase() === 'PAN';
  const hasChildren = gstinCount > 0;

  let displayName = name;
  if (!isPanLevel && name.includes(' — ')) {
    const parts = name.split(' — ');
    displayName = parts[parts.length - 1].trim();
  }

  if (!isPanLevel && displayName) {
    displayName = displayName.charAt(0).toUpperCase() + displayName.slice(1);
  }

  return (
    <div className={`${styles['name-wrapper']} ${!isPanLevel ? styles['name-wrapper-gstin'] : ''}`}>
      {isPanLevel && (
        <button
          className={`${styles['expand-btn']} ${isExpanded ? styles['expanded'] : ''}`}
          onClick={() => hasChildren && onToggleExpand?.(!isExpanded)}
          disabled={!hasChildren}
        >
          ▶
        </button>
      )}
      <Stack direction={StackDirection.LeftToRight} className={`gap-2 ${styles['name-cell']}`}>
        <Text size="xsmall" bold={isPanLevel ? 'bold' : 'semibold'} className={styles['name-text']}>
          {displayName}
        </Text>
        {isPanLevel && (
          <Tag variant="primary">{`${gstinCount} GSTIN${gstinCount !== 1 ? 'S' : ''}`}</Tag>
        )}
      </Stack>
    </div>
  );
};

export default React.memo(NameCell);
