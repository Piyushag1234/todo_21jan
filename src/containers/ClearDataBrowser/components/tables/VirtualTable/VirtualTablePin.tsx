import React, { useEffect, useCallback } from 'react';
//import './index.css';

//3 TanStack Libraries!!!
import { useInfiniteQuery } from '@tanstack/react-query';
import { getCoreRowModel, OnChangeFn, RowSelectionState, SortingState, useReactTable } from '@tanstack/react-table';
//styles

//components
//utils
import { UITableConfigTemplateTypeEnum } from 'clients/data-browser-api';
import { OverlayLoader } from 'components/OverlayLoader';
import { fetchTableData } from 'containers/ClearDataBrowser/clients/api-wrapper';

import { getSelectQueryStatement } from 'containers/ClearDataBrowser/query/QueryGenerator';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { VirtualTableProps } from './types';
import { VirtualizedTable } from './VirtualizedTable';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';

const VirtualTablePinned: React.FC<VirtualTableProps> = ({
  columns,
  pinnedColumns,
  enableManualPinning = false,
  hiddenColumns,
  tableId = '',
  filterState,
  sortState,
  dispatch,
  fetchSize = 50,
  containerClassname,
  tenant,
  templateType = UITableConfigTemplateTypeEnum.View,
  baseFilters,
  rlsToken,
  columnFields,
  loading,
  tableHeight,
  tableClassName,
  reloadData,
  allRowsSelected,
  groupConfigs,
  columnResizeMode,
  columnConfigMap,
}) => {
  const orgId = getOrgIdFromStorage();
  const workspaceId = getWorkspaceIdFromStorage();

  const [rowSelection, setRowSelection] = React.useState({});

  const { data, fetchNextPage, isFetching, isLoading, isFetchingNextPage, isFetchingPreviousPage, refetch } =
    useInfiniteQuery<any>({
      queryKey: [
        sortState, //refetch when sorting changes
        filterState, //refetch when filter changes
        rlsToken,
        baseFilters,
      ],
      queryFn: async ({ pageParam = 0 }) => {
        const start = (pageParam as number) * fetchSize;
        const fetchedData = await fetchTableData({
          xOrganisationId: orgId,
          xWorkspaceId: workspaceId,
          xTenantName: tenant,
          selectQueryRequest: getSelectQueryStatement({
            tableId: tableId,
            templateType,
            fields: columnFields as any,
            size: fetchSize,
            offset: start,
            sorting: sortState,
            filterState: filterState,
            baseFilters: baseFilters,
            columnConfigMap,
          }),

          rlsToken,
        }); // api call

        return {
          data: {
            rows: fetchedData.data?.rows ?? [],
            rowCount: fetchedData.data?.rowCount ?? 0,
          },
        };
      },
      getNextPageParam: (_lastGroup, groups) => groups.length,
      refetchOnWindowFocus: false,
      keepPreviousData: true,
    });
  useEffect(() => {
    if (reloadData) {
      refetch();
      setRowSelection({});
      dispatch({ type: TableActions.TOGGLE_ALL_ROWS_SELECTED, allRowsSelected: false });
    }
  }, [reloadData]);

  useEffect(() => {
    setRowSelection({});
    dispatch({ type: TableActions.TOGGLE_ALL_ROWS_SELECTED, allRowsSelected: false });
  }, [filterState, sortState, dispatch, baseFilters, rlsToken]);

  //flatten the array of arrays from the useInfiniteQuery hook
  const flatData = React.useMemo(() => data?.pages?.flatMap((page) => page.data.rows) ?? [], [data]);
  const fetchedData = data?.pages?.[0]?.data.rowCount ?? 0;
  //called on scroll and possibly on mount to fetch more data as the user scrolls and reaches bottom of table
  const fetchMoreOnBottomReached = React.useCallback(
    (containerRefElement?: HTMLDivElement | null) => {
      if (containerRefElement) {
        const { scrollHeight, scrollTop, clientHeight } = containerRefElement;
        //once the user has scrolled within 800px of the bottom of the table, fetch more data if we can
        if (scrollHeight - scrollTop - clientHeight < 800 && !isFetching && fetchedData === fetchSize) {
          fetchNextPage();
        }
      }
    },
    [isFetching, fetchedData, fetchSize, fetchNextPage],
  );

  //a check on mount and after a fetch to see if the table is already scrolled to the bottom and immediately needs to fetch more data
  const sortingHandler = useCallback(
    (sortingUpdater) => {
      const updatedSortValue = sortingUpdater(sortState);
      dispatch({
        type: TableActions.UPDATE_SORT_STATE,
        tableSort: updatedSortValue,
      });
    },
    [sortState, dispatch],
  );
  const table = useReactTable({
    data: flatData,
    columns: columns,
    initialState: {
      columnPinning: pinnedColumns,
    },
    state: {
      sorting: sortState,
      columnVisibility: hiddenColumns,
      rowSelection,
    },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    enableColumnResizing: Boolean(columnResizeMode),
    columnResizeMode: columnResizeMode,
    onSortingChange: sortingHandler,
    getCoreRowModel: getCoreRowModel(),
    manualSorting: true,
    debugTable: true,
    enableMultiSort: true,
  });

  useEffect(() => {
    if (dispatch) {
      dispatch({ type: TableActions.UPDATE_SELECTED_ROWS, selectedRows: table.getSelectedRowModel().flatRows });
    }
  }, [rowSelection, dispatch, table]);

  const { rows } = table.getRowModel();

  const isFetchingNewPage = isFetchingNextPage || isFetchingPreviousPage; // one of the pages is being fetched
  const isFetchingNewQuery = isFetching && !isFetchingNewPage;
  return (
    <>
      <OverlayLoader showOverlay={isFetchingNewQuery} loadingText='Fetching results' />
      <VirtualizedTable
        enableManualPinning={enableManualPinning}
        headers={table.getHeaderGroups()}
        table={table}
        containerClassname={containerClassname}
        rows={rows}
        fetchMoreData={fetchMoreOnBottomReached}
        isLoading={isFetching}
        fetchingNewPage={isFetchingNewPage}
        fetchingNewData={isFetchingNewQuery}
        tableHeight={tableHeight}
        tableClassName={tableClassName}
        isAllRowsSelected={allRowsSelected}
        groupConfigs={groupConfigs}
      />
    </>
  );
};

export default VirtualTablePinned;
