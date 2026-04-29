import React from 'react';
import { Tag } from 'antd';

interface TypeCellProps {
  type: string;
}

const TypeCell: React.FC<TypeCellProps> = ({ type }) => {
  if (!type) return <span>-</span>;

  const colorMap: { [key: string]: string } = {
    PAN: 'blue',
    GSTIN: 'green',
    BRANCH: 'cyan',
  };

  return <Tag color={colorMap[type] || 'default'}>{type}</Tag>;
};

export default React.memo(TypeCell);
