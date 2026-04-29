import React from 'react';
import { Space, Typography } from 'antd';

interface MappingCellProps {
  mappings?: Record<string, any>;
}

const MappingCell: React.FC<MappingCellProps> = ({ mappings }) => {
  if (!mappings || Object.keys(mappings).length === 0) {
    return <Typography.Text type="secondary">-</Typography.Text>;
  }

  const entries = Object.entries(mappings);
  if (entries.length > 3) {
    return (
      <Typography.Text type="secondary">
        {entries.length} mapping(s)
      </Typography.Text>
    );
  }

  return (
    <Space direction="vertical" size={0}>
      {entries.map(([key, value], index) => (
        <div key={index}>
          <Typography.Text type="secondary" style={{ fontSize: '11px' }}>
            {key}:
          </Typography.Text>{' '}
          <Typography.Text
            code
            ellipsis
            style={{
              maxWidth: '150px',
              fontSize: '11px',
            }}
          >
            {typeof value === 'object' ? JSON.stringify(value) : String(value)}
          </Typography.Text>
        </div>
      ))}
    </Space>
  );
};

export default React.memo(MappingCell);
