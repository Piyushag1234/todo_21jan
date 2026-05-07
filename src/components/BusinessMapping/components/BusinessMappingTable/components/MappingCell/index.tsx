import React from 'react';
import { Text } from '@cleartax/mint';
import { formatFilterToReadable } from '../../../../config/utils';
import { useFieldOptions } from '../../../../hooks/useFieldOptions';
import * as styles from './MappingCell.module.scss';

interface MappingCellProps {
  mappings?: Record<string, any>;
}

const MappingCell: React.FC<MappingCellProps> = ({ mappings }) => {
  const { labelMap } = useFieldOptions();
  const readable = formatFilterToReadable(mappings, labelMap);
  if (readable) {
    return <div className={styles['mapping-text']}>{readable}</div>;
  }
  return (
    <Text size='small' colorClass='text-gray-400'>
      -
    </Text>
  );
};

export default React.memo(MappingCell);
