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

// GSTIN rows arrive with names like "PAN Name — gstin label". Drop the PAN prefix
// and capitalise so only the GSTIN-level label renders in the cell.
const formatGstinDisplayName = (name: string): string => {
  const label = name?.includes(' — ') ? name.split(' — ').at(-1)?.trim() : name;
  if (!label) return '';
  return label[0].toUpperCase() + label.slice(1);
};

// Resolves render-time flags for a row: PAN vs GSTIN level, child count, and the
// label to display. PAN rows render the name as-is; GSTIN rows get the prefix stripped.
const deriveNodeInfo = (record: TableRowData | undefined, name: string) => {
  const gstinCount = record?.children?.length ?? 0;
  const isPanLevel = (record?.nodeType ?? '').toUpperCase() === 'PAN';

  return {
    gstinCount,
    isPanLevel,
    hasChildren: gstinCount > 0,
    displayName: isPanLevel ? name : formatGstinDisplayName(name),
  };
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
