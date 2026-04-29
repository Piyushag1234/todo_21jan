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

  const isGstinLevel = record?.nodeType === 'GSTIN';

  return (
    <Space size="small">
      {isGstinLevel ? (
        <Typography.Text type="secondary">{name}</Typography.Text>
      ) : (
        <Typography.Text strong>{name}</Typography.Text>
      )}
      {isPanLevel && gstinCount > 0 && (
        <Tag color="blue">
          {gstinCount} GSTIN{gstinCount !== 1 ? 'S' : ''}
        </Tag>
      )}
    </Space>
  );
};

export default React.memo(NameCell);
