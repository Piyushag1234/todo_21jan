import { flexRender, Row } from '@tanstack/react-table';
import { Virtualizer } from '@tanstack/react-virtual';
import { getCommonPinningStyles } from 'containers/ClearDataBrowser/components/tables/TableContainer/utils';
import React from 'react';
export const TableBody: React.FC<{
  rowVirtualizer: Virtualizer<HTMLDivElement, Element>;
  rows: Row<any>[];
  fetchingPage: boolean;
  fetchingNewQuery: boolean;
}> = ({ rowVirtualizer, rows, fetchingPage, fetchingNewQuery }) => {
  return (
    <tbody
      style={{
        height: `${rowVirtualizer.getTotalSize()}px`, //tells scrollbar how big the table is
      }}
    >
      {rowVirtualizer.getVirtualItems().map((virtualRow) => {
        const row = rows[virtualRow.index] as Row<any>;
        return (
          <tr
            data-index={virtualRow.index} //needed for dynamic row height measurement
            ref={(node) => rowVirtualizer.measureElement(node)} //measure dynamic row height
            key={row.id}
            style={{
              transform: `translateY(${virtualRow.start}px)`, //this should always be a `style` as it changes on scroll
            }}
          >
            {row.getVisibleCells().map((cell) => {
              const { column } = cell;
              return (
                <td
                  key={cell.id}
                  align={(cell.column.columnDef.meta as any)?.cellAlign}
                  style={{
                    ...getCommonPinningStyles(column),
                    minWidth: cell.column.getSize(),
                    flexGrow: 1,
                  }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              );
            })}
          </tr>
        );
      })}
    </tbody>
  );
};
