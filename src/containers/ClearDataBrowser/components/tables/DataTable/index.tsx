import React, { useEffect } from 'react';

import { useInfiniteQuery } from '@tanstack/react-query';
import { flexRender, getCoreRowModel, OnChangeFn, SortingState, useReactTable } from '@tanstack/react-table';

//styles
import { If } from '@cleartax/mint';
import classNames from 'classnames';
import { UITableConfigTemplateTypeEnum } from 'clients/data-browser-api';
import { fetchTableData } from 'containers/ClearDataBrowser/clients/api-wrapper';
import {
  getColumnRelativeDepth,
  getCommonPinningStyles,
  getHeaderRowSpan,
} from 'containers/ClearDataBrowser/components/tables/TableContainer/utils';
import { getSelectQueryStatement } from 'containers/ClearDataBrowser/query/QueryGenerator';
import * as Styles from 'containers/ClearDataBrowser/styles/DataTableStyles.module.scss';
import LoadingState from 'containers/ClearDataBrowser/views/Loading/LoadingState';
import NoResultsView from 'containers/ClearDataBrowser/views/NoResultsView';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { TableHeaderSortIcon } from '../VirtualTable/TableHeader';
import { VirtualTableProps } from '../VirtualTable/types';

//import { fetchData, Person, PersonApiResponse } from './makeData';

const DataTable: React.FC<VirtualTableProps> = ({
  columns,
  pinnedColumns,
  hiddenColumns,
  tableId = '',
  filterState,
  containerClassname,
  tenant,
  templateType = UITableConfigTemplateTypeEnum.View,
  baseFilters,
  rlsToken,
  columnFields,
  loading,
  tableHeight = '600px',
  tableClassName,
  sortState,
  reloadData,
  groupConfigs,
}) => {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const orgId = getOrgIdFromStorage();
  const workspaceId = getWorkspaceIdFromStorage();

  //react-query has a useInfiniteQuery hook that is perfect for this use case
  const { data, isLoading, isFetching, refetch } = useInfiniteQuery<any>({
    queryKey: [
      sorting, // refetch when sorting changes
      filterState, // refetch when filter changes
      rlsToken,
      baseFilters,
    ],
    queryFn: async () => {
      const fetchedData = await fetchTableData({
        xOrganisationId: orgId,
        xWorkspaceId: workspaceId,
        xTenantName: tenant,
        selectQueryRequest: getSelectQueryStatement({
          tableId: tableId,
          templateType,
          fields: columnFields as any,
          sorting: sorting,
          filterState: filterState,
          baseFilters: baseFilters,
        }),
        rlsToken,
      }); // api call

      return {
        data: {
          rows: fetchedData.data.rows,
          rowCount: fetchedData.data.rowCount,
        },
      };
    },
    refetchOnWindowFocus: false,
    keepPreviousData: true,
  });
  useEffect(() => {
    if (reloadData) {
      refetch();
    }
  }, [reloadData]);
  //flatten the array of arrays from the useInfiniteQuery hook
  const flatData = React.useMemo(() => data?.pages?.flatMap((page) => page.data.rows) ?? [], [data]);

  const table = useReactTable({
    data: flatData,
    columns,
    initialState: {
      columnPinning: pinnedColumns,
    },
    state: {
      sorting,
      columnVisibility: hiddenColumns,
    },
    //onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    enableMultiSort: true,
    manualSorting: true,
    debugTable: true,
  });

  const handleDrawerSortingChange: OnChangeFn<SortingState> = (updater) => {
    setSorting(updater);
  };

  useEffect(() => {
    if (!!sortState) {
      handleDrawerSortingChange(sortState);
    }
    // ###### DO NOT ADD HANDLE SORTING CHANGE TO DEPS #######
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortState]);

  if (isLoading) {
    return <LoadingState loadingText={loading?.loadingText} loadingSubtext={loading?.loadingSubtext} />;
  }

  const { rows } = table.getRowModel();
  const hideTableBody = rows.length == 0 || isFetching;

  return (
    <div className={Styles['base-data-table']} id='dataTable'>
      <div
        className={classNames({
          [Styles['container']]: true,
          [containerClassname ?? '']: Boolean(containerClassname),
          [tableClassName ?? '']: Boolean(tableClassName),
        })}
        style={
          hideTableBody
            ? {
                height: groupConfigs && groupConfigs?.length > 0 ? '72px' : '52px', // Figure out a way to do this based on header height
              }
            : { height: tableHeight }
        }
      >
        <table className={Styles['table']}>
          <thead className={Styles['thead']}>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const columnRelativeDepth = getColumnRelativeDepth(header);

                  if (columnRelativeDepth > 1) {
                    return null;
                  }
                  const rowSpan = getHeaderRowSpan(header);
                  const { column } = header;
                  const isSorted = header.column.getIsSorted();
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
                          // onClick: () => header.column.toggleSorting(undefined, true),
                        }}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        <TableHeaderSortIcon sortDirection={header.column.getIsSorted()} />
                      </div>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody className={Styles['tbody']}>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => {
                  const { column } = cell;
                  return (
                    <td
                      key={cell.id}
                      align={(cell.column.columnDef.meta as any)?.cellAlign}
                      style={{
                        ...getCommonPinningStyles(column),
                        minWidth: cell.column.getSize(),
                      }}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <If condition={hideTableBody}>
        <div className='flex justify-center pt-2'>
          <If condition={rows.length == 0}>
            <NoResultsView />
          </If>
          <If condition={isFetching}>
            <LoadingState loadingText='Fetching results' />
          </If>
        </div>
      </If>
    </div>
  );
};

export default DataTable;
