import React from 'react';
import { Typography, Space, Tag } from 'antd';
import { TableRowData } from '../../../../types';

interface NameCellProps {
  name: string;
  record?: TableRowData;
}

const NameCell: React.FC<NameCellProps> = ({ name, record }) => {
  const gstinCount = record?.children?.length || 0;
  const isPanLevel = record?.nodeType === 'PAN';

  return (
    <Space size="small">
      <Typography.Text strong style={{ fontSize: '13px' }}>
        {name}
      </Typography.Text>
      {isPanLevel && gstinCount > 0 && (
        <Tag color="blue" style={{ fontSize: '12px' }}>
          {gstinCount} GSTIN{gstinCount !== 1 ? 'S' : ''}
        </Tag>
      )}
    </Space>
  );
};

export default React.memo(NameCell);
