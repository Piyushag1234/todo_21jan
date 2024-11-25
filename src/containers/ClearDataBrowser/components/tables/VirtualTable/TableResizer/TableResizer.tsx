import { Header } from '@tanstack/react-table';
import React from 'react';
import * as Styles from './TableResizer.module.scss';
interface TableResizerProps {
  header: Header<any, any>;
}

const TableResizer: React.FC<TableResizerProps> = ({ header }) => {
  if (!header.column.getCanResize()) {
    return null;
  }
  return (
    <div
      {...{
        onDoubleClick: () => header.column.resetSize(),
        onMouseDown: header.getResizeHandler(),
        onTouchStart: header.getResizeHandler(),
        className: `${Styles['resizer']} ${Styles['ltr']} ${header.column.getIsResizing() ? Styles['isResizing'] : ''}`,
      }}
    />
  );
};

export default TableResizer;
