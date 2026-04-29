import React from 'react';
import { Typography } from 'antd';

interface NameCellProps {
  name: string;
}

const NameCell: React.FC<NameCellProps> = ({ name }) => {
  return <Typography.Text strong>{name}</Typography.Text>;
};

export default React.memo(NameCell);
