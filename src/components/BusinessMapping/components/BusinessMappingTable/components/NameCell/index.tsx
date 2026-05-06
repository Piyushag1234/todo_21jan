import React from 'react';
import cn from 'classnames';
import { Button, Stack, StackDirection, Tag, Text } from '@cleartax/mint';
import { ChevronRightLLabelIcon } from '@cleartax/ct-icons';
import * as styles from './NameCell.module.scss';
import { TableRowData } from '../../../../types';

interface NameCellProps {
  name: string;
  record?: TableRowData;
  isExpanded?: boolean;
  onToggleExpand?: (expanded: boolean) => void;
}

// Derives display info for a node, handling PAN vs GSTIN level differences
const deriveNodeInfo = (record: TableRowData | undefined, name: string) => {
  const gstinCount = record?.children?.length || 0;
  const nodeType = record?.nodeType || '';
  const isPanLevel = nodeType.toUpperCase() === 'PAN';
  const hasChildren = gstinCount > 0;

  // GSTIN names arrive as "PAN Name — gstin label"; strip the PAN prefix and capitalise.
  let displayName = name;
  if (!isPanLevel && name?.includes(' — ')) {
    displayName = name.split(' — ').at(-1)?.trim() || '';
  }
  if (!isPanLevel && displayName) {
    displayName = displayName[0].toUpperCase() + displayName.slice(1);
  }

  return { gstinCount, isPanLevel, hasChildren, displayName };
};

const NameCell: React.FC<NameCellProps> = ({ name, record, isExpanded, onToggleExpand }) => {
  const { gstinCount, isPanLevel, hasChildren, displayName } = deriveNodeInfo(record, name);

  return (
    <div className={cn(styles['name-wrapper'], { [styles['name-wrapper-gstin']]: !isPanLevel })}>
      {isPanLevel && (
        <Button
          hierarchy="text-tertiary"
          size="sm"
          iconLeft={<ChevronRightLLabelIcon />}
          text=""
          onClick={() => hasChildren && onToggleExpand?.(!isExpanded)}
          disabled={!hasChildren}
          className={cn(styles['expand-btn'], { [styles['expanded']]: isExpanded })}
        />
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
