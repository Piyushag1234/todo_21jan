import React from 'react';
import { Text } from '@cleartax/mint';
import { FIELD_LABEL_MAP, OPERATOR_LABEL_MAP } from '../../../../config/constants';
import * as styles from './MappingCell.module.scss';

interface MappingCellProps {
  mappings?: Record<string, any>;
}

const formatFilterToReadable = (filter: any, depth: number = 0, maxDepth: number = 10): React.ReactElement | string => {
  if (!filter) return '';
  if (depth > maxDepth) return <span>[Max nesting depth exceeded]</span>;

  if (filter.exp === '$FILTER') {
    const field = filter.lhs?.columnName || '';
    const value = filter.rhs?.value;
    return (
      <span key={`filter-${depth}`}>
        <span className={styles['filter-token']}>{FIELD_LABEL_MAP[field] || field}</span>
        <span className={styles['operator-gap']}> {OPERATOR_LABEL_MAP[filter.comparisonOp || 'EQ'] || '='} </span>
        <span className={styles['filter-token']}>{value}</span>
      </span>
    );
  }

  if (filter.exp === '$ENCAPSULATE' && filter.filters) {
    const logicalOp = filter.logicalOp || 'AND';
    const conditions = filter.filters
      .map((f: any) => formatFilterToReadable(f, depth + 1, maxDepth))
      .filter((s: any) => s !== '' && s !== null);

    if (conditions.length === 0) return '';
    if (conditions.length === 1 && depth === 0) return conditions[0];

    const needsBrackets = depth > 0;
    return (
      <span key={`encap-${depth}`}>
        {needsBrackets && <span>( </span>}
        {conditions.map((cond: any, idx: number) => (
          <span key={`cond-${depth}-${idx}`}>
            {cond}
            {idx < conditions.length - 1 && (
              <span className={styles['logical-op-token']}>{logicalOp}</span>
            )}
          </span>
        ))}
        {needsBrackets && <span> )</span>}
      </span>
    );
  }

  return '';
};

const MappingCell: React.FC<MappingCellProps> = ({ mappings }) => {
  if (!mappings || Object.keys(mappings).length === 0) {
    return <Text size="small" colorClass="text-gray-400">-</Text>;
  }

  if (typeof mappings === 'object' && 'exp' in mappings) {
    const readable = formatFilterToReadable(mappings);
    if (readable) {
      return <div className={styles['mapping-text']}>{readable}</div>;
    }
  }

  return <Text size="small" colorClass="text-gray-400">-</Text>;
};

export default React.memo(MappingCell);
