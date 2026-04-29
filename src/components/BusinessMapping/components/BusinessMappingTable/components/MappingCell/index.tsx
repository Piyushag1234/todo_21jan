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

const formatWithStyling = (text: string) => {
  const parts: (string | React.ReactElement)[] = [];
  let lastIndex = 0;
  const valueRegex = /=\s*(\S+)/g;
  let match;

  while ((match = valueRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index + 1));
    }
    parts.push(
      <span key={match.index} style={{ fontWeight: 600, color: '#000' }}>
        {match[1]}
      </span>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 1 ? parts : text;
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
          style={{ fontSize: '12px', maxWidth: '400px', lineHeight: '1.5' }}
          ellipsis={{ tooltip: readable }}
        >
          {formatWithStyling(readable)}
        </Typography.Text>
      );
    }
  }

  return <Typography.Text type="secondary">-</Typography.Text>;
};

export default React.memo(MappingCell);
