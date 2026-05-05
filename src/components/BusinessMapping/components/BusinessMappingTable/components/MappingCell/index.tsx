import React from 'react';
import { Typography } from 'antd';

interface MappingCellProps {
  mappings?: Record<string, any>;
}

const formatFieldName = (field: string): string => {
  const fieldMap: Record<string, string> = {
    'companycode': 'Company Code',
    'businessplace': 'Business Place',
    'profitcenter': 'Profit Center',
    'costcenter': 'Cost Center',
    'division': 'Division',
    'company_code': 'Company Code',
    'business_place': 'Business Place',
    'profit_center': 'Profit Center',
    'cost_center': 'Cost Center',
  };
  return fieldMap[field] || field;
};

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
        <span style={{ backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '2px' }}>{formatFieldName(field)}</span>
        <span style={{ margin: '0 2px' }}> {operatorMap[operator] || operator} </span>
        <span style={{ backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '2px' }}>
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

    const needsBrackets = depth > 0;

    return (
      <span key={`encap-${depth}`}>
        {needsBrackets && <span style={{ marginRight: '2px' }}>( </span>}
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
        {needsBrackets && <span style={{ marginLeft: '2px' }}> )</span>}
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
        <div style={{ fontSize: '12px', lineHeight: '18px', wordBreak: 'break-word', whiteSpace: 'normal', paddingRight: '8px', color: 'rgb(102, 112, 133)', fontFamily: 'Inter, "Segoe UI", Tahoma, Geneva, Verdana, sans-serif' }}>
          {readable}
        </div>
      );
    }
  }

  return <Typography.Text type="secondary">-</Typography.Text>;
};

export default React.memo(MappingCell);
