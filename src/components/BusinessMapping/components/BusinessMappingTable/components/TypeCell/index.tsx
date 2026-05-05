import React from 'react';
import { Tag } from 'antd';
import { TableRowData } from '../../../../types';

interface TypeCellProps {
  type: string;
  record?: TableRowData;
}

const TypeCell: React.FC<TypeCellProps> = ({ type, record }) => {
  // Only show type for GSTIN level rows, hide for PAN level
  if (!type || record?.nodeType === 'PAN') return <span>-</span>;

  return (
    <div style={{ width: '100%', minWidth: 0 }}>
      <Tag
        style={{
          backgroundColor: 'rgb(236, 253, 243)',
          color: 'rgb(5, 150, 105)',
          borderRadius: '24px',
          fontFamily: 'Inter, "Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
          fontSize: '12px',
          fontWeight: 550,
          lineHeight: '18px',
          padding: '4px 8px',
          height: '20px',
          display: 'block',
          border: 'none',
          cursor: 'pointer',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          width: '100%',
        }}
      >
        {type}
      </Tag>
    </div>
  );
};

export default React.memo(TypeCell);
