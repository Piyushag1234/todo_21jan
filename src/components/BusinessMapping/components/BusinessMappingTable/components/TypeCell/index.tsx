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
    <Tag
      icon={<ReloadOutlined style={{ fontSize: '10px' }} />}
      style={{
        backgroundColor: 'rgb(236, 253, 243)',
        color: 'rgb(102, 112, 133)',
        borderRadius: '24px',
        fontFamily: 'Inter, "Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
        fontSize: '12px',
        fontWeight: 550,
        lineHeight: '18px',
        padding: '4px 8px',
        height: '20px',
        display: 'inline-flex',
        alignItems: 'center',
        border: 'none',
        cursor: 'pointer',
      }}
    >
      {type}
    </Tag>
  );
};

export default React.memo(TypeCell);
