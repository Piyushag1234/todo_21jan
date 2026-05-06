import React from 'react';
import { Text } from '@cleartax/mint';
import { formatFilterToReadable } from '../../../../config/utils';
import * as styles from './MappingCell.module.scss';

interface MappingCellProps {
  mappings?: Record<string, any>;
}

const MappingCell: React.FC<MappingCellProps> = ({ mappings }) => {
  const readable = formatFilterToReadable(mappings);
  if (readable) {
    return <div className={styles['mapping-text']}>{readable}</div>;
  }
  return <Text size="small" colorClass="text-gray-400">-</Text>;
};

export default React.memo(MappingCell);
