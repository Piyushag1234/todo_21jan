import { CSSProperties } from 'react';
import { Column, Header } from '@tanstack/react-table';
import { RowSelectionConfig } from './types';

export const getCommonPinningStyles = (column: Column<any>): CSSProperties => {
  const isPinned = column.getIsPinned();
  const isLastLeftPinnedColumn = isPinned === 'left' && column.getIsLastColumn('left');
  const isFirstRightPinnedColumn = isPinned === 'right' && column.getIsFirstColumn('right');

  return {
    boxShadow: isLastLeftPinnedColumn
      ? '-4px 0 4px -4px gray inset'
      : isFirstRightPinnedColumn
      ? '4px 0 4px -4px gray inset'
      : undefined,
    left: isPinned === 'left' ? `${column.getStart('left')}px` : undefined,
    right: isPinned === 'right' ? `${column.getAfter('right')}px` : undefined,
    position: isPinned ? 'sticky' : 'relative',
    width: column.getSize(),
    zIndex: isPinned ? 1 : 0,
  };
};

export const getColumnRelativeDepth = (header: Header<any, unknown>) => {
  return header.depth - header.column.depth;
};

export const getHeaderRowSpan = (header: Header<any, unknown>) => {
  if (header.isPlaceholder) {
    const leafs = header.getLeafHeaders();
    return leafs[leafs.length - 1].depth - header.depth;
  }
  return 1;
};

const DEFAULT_ROW_SELECTION_COLUMN_KEY = '_id'
export const getUniqueColumnKeyForRowSelection = (rowSelectionConfig:RowSelectionConfig|undefined)=>{
  if(!rowSelectionConfig)return;
  return rowSelectionConfig?.uniqueColumnKey??DEFAULT_ROW_SELECTION_COLUMN_KEY

}