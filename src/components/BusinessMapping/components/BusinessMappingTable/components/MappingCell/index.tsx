import React from 'react';
import { Typography } from 'antd';

interface MappingCellProps {
  mappings?: Record<string, any>;
}

const formatFilterToReadable = (filter: any, depth: number = 0): React.ReactElement | string => {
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

    return (
      <span key={`filter-${depth}`}>
        <span style={{ backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '2px' }}>{field}</span>
        <span style={{ margin: '0 2px' }}> {operatorMap[operator] || operator} </span>
        <span style={{ backgroundColor: '#e6f4ff', color: '#0050b3', fontWeight: 600, padding: '2px 6px', borderRadius: '2px' }}>
          {value}
        </span>
      </span>
    );
  }

  if (filter.exp === '$ENCAPSULATE' && filter.filters) {
    const logicalOp = filter.logicalOp || 'AND';
    const conditions: (React.ReactElement | string)[] = filter.filters
      .map((f: any, idx: number) => formatFilterToReadable(f, depth + 1))
      .filter((s: any) => s !== '' && s !== null);

    if (conditions.length === 0) return '';

    if (conditions.length === 1 && depth === 0) {
      return conditions[0];
    }

    const needsBrackets = depth > 0 || (conditions.length > 1);

    return (
      <span key={`encap-${depth}`}>
        {needsBrackets && <span style={{ backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '2px', marginRight: '2px' }}>( </span>}
        {conditions.map((cond: any, idx: number) => (
          <span key={`cond-${depth}-${idx}`}>
            {cond}
            {idx < conditions.length - 1 && (
              <span style={{ marginLeft: '8px', marginRight: '8px', fontWeight: 600, backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '2px' }}>
                {logicalOp}
              </span>
            )}
          </span>
        ))}
        {needsBrackets && <span style={{ backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '2px', marginLeft: '2px' }}> )</span>}
      </span>
    );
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
        <div style={{ fontSize: '10px', lineHeight: '1.6', wordBreak: 'break-word', whiteSpace: 'normal', paddingRight: '8px' }}>
          {readable}
        </div>
      );
    }
  }

  return <Typography.Text type="secondary">-</Typography.Text>;
};

export default React.memo(MappingCell);
