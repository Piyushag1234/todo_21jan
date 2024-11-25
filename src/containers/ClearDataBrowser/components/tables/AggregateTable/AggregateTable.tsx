import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import React from 'react';

//types
import { AggregateTableProps } from './types';

//styles
import { If, Spinner, Unless, SpinnerSize } from '@cleartax/mint';
import * as Styles from 'containers/ClearDataBrowser/styles/AggregateTableStyles.module.scss';
import classNames from 'classnames';

const AggregateTable: React.FC<AggregateTableProps> = ({ data, columns, isLoadingData, containerClassname }) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!data) return null;
  return (
    <div
      className={classNames({
        [containerClassname ?? '']: Boolean(containerClassname),
      })}
    >
      <div className={Styles['agg-table']} data-testid='agg-table-row'>
        <table>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    align={(header.column.columnDef.meta as any)?.headerAlign}
                    style={{
                      minWidth: header.column.getSize(),
                    }}
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            <Unless condition={isLoadingData}>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      align={(cell.column.columnDef.meta as any)?.cellAlign}
                      style={{
                        minWidth: cell.column.getSize(),
                      }}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </Unless>
          </tbody>
        </table>
      </div>
      <If condition={isLoadingData}>
        <div className={Styles['center-spinner']}>
          <tr>
            <td colSpan={columns.length + 1}>
              <div className={Styles['loading-state']} data-testid='loading-spinner'>
                <Spinner size={SpinnerSize.SMALL} />
              </div>
            </td>
          </tr>
        </div>
      </If>
    </div>
  );
};

export default React.memo(AggregateTable);
