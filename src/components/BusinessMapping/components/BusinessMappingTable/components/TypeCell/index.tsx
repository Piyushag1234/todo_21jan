import React from 'react';
import { Tag } from '@cleartax/mint';
import { TableRowData } from '../../../../types';

interface TypeCellProps {
  type: string;
  record?: TableRowData;
}

const TypeCell: React.FC<TypeCellProps> = ({ type, record }) => {
  if (!type || record?.nodeType === 'PAN') return <span>-</span>;
  return <Tag variant="success">{type}</Tag>;
};

export default React.memo(TypeCell);
