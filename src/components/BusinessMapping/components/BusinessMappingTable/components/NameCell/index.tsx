import React from 'react';
import { Typography, Space, Tag } from 'antd';
import { TableRowData } from '../../../../types';

interface NameCellProps {
  name: string;
  record?: TableRowData;
}

const NameCell: React.FC<NameCellProps> = ({ name, record }) => {
  const gstinCount = record?.children?.length || 0;
  const nodeType = record?.nodeType || '';
  const isPanLevel = nodeType.toUpperCase() === 'PAN';

  let displayName = name;
  // For non-PAN rows with company name + location separator, show only location
  if (!isPanLevel && name.includes(' — ')) {
    const parts = name.split(' — ');
    displayName = parts[parts.length - 1].trim();
  }

  // Capitalize first word for GSTIN level rows
  if (!isPanLevel && displayName) {
    displayName = displayName.charAt(0).toUpperCase() + displayName.slice(1);
  }

  return (
    <Space size="small">
      <Typography.Text
        strong
        style={isPanLevel ? { fontWeight: 800 } : { fontWeight: 550 }}
      >
        {displayName}
      </Typography.Text>
      {isPanLevel && (
        <Tag color="blue">
          {gstinCount} GSTIN{gstinCount !== 1 ? 'S' : ''}
        </Tag>
      )}
    </Space>
  );
};

export default React.memo(NameCell);
