import React from 'react';
import { Tag } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { TableRowData } from '../../../../types';

interface TypeCellProps {
  type: string;
  record?: TableRowData;
}

const TypeCell: React.FC<TypeCellProps> = ({ type, record }) => {
  // Only show type for GSTIN level rows, hide for PAN level
  if (!type || record?.nodeType === 'PAN') return <span>-</span>;

  return (
    <Tag color="success" icon={<ReloadOutlined style={{ fontSize: '10px' }} />}>
      {type}
    </Tag>
  );
};

export default React.memo(TypeCell);
