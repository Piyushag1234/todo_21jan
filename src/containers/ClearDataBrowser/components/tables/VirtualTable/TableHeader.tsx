import { flexRender, HeaderGroup, SortDirection } from '@tanstack/react-table';
import {
  getColumnRelativeDepth,
  getCommonPinningStyles,
  getHeaderRowSpan,
} from 'containers/ClearDataBrowser/components/tables/TableContainer/utils';
import * as Styles from 'containers/ClearDataBrowser/styles/DataBrowserTableStyles.module.scss';
import React from 'react';
import { SORT_ASCENDING_ICON, SORT_DESCENDING_ICON } from '../../SortPanel/constants';
import TableResizer from './TableResizer/TableResizer';
export const TableHeader: React.FC<{ headers: HeaderGroup<any>[]; enableManualPinning: boolean }> = ({
  headers,
  enableManualPinning,
}) => {
  return (
    <thead >
      {headers.map((headerGroup) => (
        <tr key={headerGroup.id}>
          {headerGroup.headers.map((header) => {
            const columnRelativeDepth = getColumnRelativeDepth(header);

            if (columnRelativeDepth > 1) {
              return null;
            }

            const rowSpan = getHeaderRowSpan(header);
            const { column } = header;

            return (
              <th
                key={header.id}
                data-columnRelativeDepth={columnRelativeDepth}
                colSpan={header.colSpan}
                rowSpan={rowSpan}
                style={{
                  ...getCommonPinningStyles(column),
                  minWidth: column.getSize(),
                }}
              >
                <div
                  {...{
                    className: header.column.getCanSort() ? Styles['sorted-state-header-span'] : '',
                    style: { justifyContent: (header.column.columnDef.meta as any)?.headerAlign },
                    onClick: header.column.getCanSort()
                      ? () => {
                          header.column.toggleSorting(undefined, true);
                        }
                      : undefined,
                  }}
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}

                  <TableHeaderSortIcon sortDirection={header.column.getIsSorted()} />
                </div>
                <TableResizer header={header} />
                {!header.isPlaceholder && header.column.getCanPin() && (
                  <div className='flex gap-1 justify-center'>
                    {header.column.getIsPinned() !== 'left' && !!enableManualPinning ? (
                      <button
                        className='border rounded px-2'
                        onClick={() => {
                          header.column.pin('left');
                        }}
                      >
                        {'<='}
                      </button>
                    ) : null}
                    {header.column.getIsPinned() && !!enableManualPinning ? (
                      <button
                        className='border rounded px-2'
                        onClick={() => {
                          header.column.pin(false);
                        }}
                      >
                        X
                      </button>
                    ) : null}
                    {header.column.getIsPinned() !== 'right' && !!enableManualPinning ? (
                      <button
                        className='border rounded px-2'
                        onClick={() => {
                          header.column.pin('right');
                        }}
                      >
                        {'=>'}
                      </button>
                    ) : null}
                  </div>
                )}
              </th>
            );
          })}
        </tr>
      ))}
    </thead>
  );
};

export const TableHeaderSortIcon: React.FC<{ sortDirection: SortDirection | false }> = ({ sortDirection }) => {
  if (!sortDirection) return null;
  return (
    <span className={Styles['sorted-state-header-span']}>
      {sortDirection === 'asc' ? (
        <SORT_ASCENDING_ICON width='2.25em' height='1.5em' />
      ) : (
        <SORT_DESCENDING_ICON width='2.25em' height='1.5em' />
      )}
    </span>
  );
};
