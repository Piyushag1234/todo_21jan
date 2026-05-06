import React from 'react';
import { Tag } from '@cleartax/mint';
import { TableRowData } from '../../../../types';
import { NODE_TYPES } from '../../../../config/constants';

interface TypeCellProps {
  type: string;
  record?: TableRowData;
}

const TypeCell: React.FC<TypeCellProps> = ({ type, record }) => {
  if (!type || record?.nodeType === NODE_TYPES.PAN) return <span>-</span>;
  return <Tag variant="primary">{type}</Tag>;
};

export default React.memo(TypeCell);
