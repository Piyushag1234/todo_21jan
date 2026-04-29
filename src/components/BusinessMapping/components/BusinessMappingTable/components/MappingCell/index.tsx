import React from 'react';
import { Typography } from 'antd';

interface MappingCellProps {
  mappings?: Record<string, any>;
}

const formatFilterToReadable = (filter: any): string => {
  if (!filter) return '';

  if (filter.exp === '$FILTER') {
    const field = filter.lhs?.columnName || '';
    const operator = filter.comparisonOp || 'EQ';
    const value = filter.rhs?.value;

    const operatorMap: Record<string, string> = {
      'EQ': '=',
      'NEQ': '!=',
      'GT': '>',
      'LT': '<',
      'GTE': '>=',
      'LTE': '<=',
    };

    return `${field} ${operatorMap[operator] || operator} ${value}`;
  }

  if (filter.exp === '$ENCAPSULATE' && filter.filters) {
    const logicalOp = filter.logicalOp || 'AND';
    const conditions = filter.filters
      .map((f: any) => formatFilterToReadable(f))
      .filter((s: string) => s.length > 0);

    if (conditions.length === 1) {
      return conditions[0];
    }

    return conditions.join(` ${logicalOp} `);
  }

  return '';
};

const MappingCell: React.FC<MappingCellProps> = ({ mappings }) => {
  if (!mappings || Object.keys(mappings).length === 0) {
    return <Typography.Text type="secondary">-</Typography.Text>;
  }

  if (typeof mappings === 'object' && 'exp' in mappings) {
    const readable = formatFilterToReadable(mappings);
    if (readable) {
      return (
        <Typography.Text
          style={{ fontSize: '12px', maxWidth: '300px' }}
          ellipsis={{ tooltip: readable }}
        >
          {readable}
        </Typography.Text>
      );
    }
  }

  return <Typography.Text type="secondary">-</Typography.Text>;
};

export default React.memo(MappingCell);
