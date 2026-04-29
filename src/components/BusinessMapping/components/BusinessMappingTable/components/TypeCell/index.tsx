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

  const colorMap: { [key: string]: string } = {
    PAN: 'blue',
    GSTIN: 'green',
    BRANCH: 'cyan',
  };

  return <Tag color={colorMap[type] || 'default'}>{type}</Tag>;
};

export default React.memo(TypeCell);
