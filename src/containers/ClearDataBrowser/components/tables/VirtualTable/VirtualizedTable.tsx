// Dumb table that deosnt care about data fetching or anything.
// plan rendering hand handling of loading states, empty state and error states.
import { If } from '@cleartax/mint';
import { HeaderGroup, Row, Table } from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import classNames from 'classnames';
import * as Styles from 'containers/ClearDataBrowser/styles/DataBrowserTableStyles.module.scss';
import NoResultsView from 'containers/ClearDataBrowser/views/NoResultsView';
import React, { useEffect } from 'react';
import { TableBody } from './TableBody';
import { TableHeader } from './TableHeader';
import { GroupConfig } from '../TableContainer/types';

export const VirtualizedTable: React.FC<{
  headers: HeaderGroup<any>[];
  enableManualPinning: boolean;
  rows: Row<any>[];
  fetchMoreData: (e: HTMLDivElement | null) => void;
  isLoading: boolean;
  fetchingNewPage: boolean;
  fetchingNewData: boolean;
  containerClassname?: string;
  tableHeight?: string;
  tableClassName?: string;
  isAllRowsSelected?: boolean;
  table: Table<any>;
  groupConfigs?: GroupConfig[];
}> = ({
  headers,
  enableManualPinning,
  rows,
  fetchMoreData,
  isLoading,
  fetchingNewPage,
  fetchingNewData,
  containerClassname,
  tableHeight = '600px',
  tableClassName,
  isAllRowsSelected,
  table,
  groupConfigs,
}) => {
  useEffect(() => {
    if (isAllRowsSelected) {
      table.toggleAllRowsSelected(true);
    }
  }, [isAllRowsSelected, rows, table]);
  const tableContainerRef = React.useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => 33, //estimate row height for accurate scrollbar dragging
    getScrollElement: () => tableContainerRef.current,
    //measure dynamic row height, except in firefox because it measures table border height incorrectly
    measureElement:
      typeof window !== 'undefined' && navigator.userAgent.indexOf('Firefox') === -1
        ? (element) => element?.getBoundingClientRect().height
        : undefined,
    overscan: 5,
  });

  React.useEffect(() => {
    if (fetchingNewData && rowVirtualizer.scrollToIndex) {
      // If new Data is being fethed which will happen in sort or filter
      rowVirtualizer.scrollToIndex(0);
    }
  }, [fetchingNewData, rowVirtualizer]);

  const hideTableBody = rows.length == 0;
  return (
    <div className={Styles['data-table']} id='dataTable'>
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
        onScroll={(e) => fetchMoreData(e.target as HTMLDivElement)}
        ref={tableContainerRef}
      >
        {/* Even though we're still using sematic table tags, we must use CSS grid and flexbox for dynamic row heights */}
        <table className={Styles['table']}>
          <TableHeader headers={headers} enableManualPinning={enableManualPinning} />
          <TableBody
            rowVirtualizer={rowVirtualizer}
            rows={rows}
            fetchingPage={fetchingNewPage}
            fetchingNewQuery={fetchingNewData}
          />
        </table>
      </div>
      <If condition={hideTableBody && !isLoading}>
        <div className='flex justify-center pt-2'>
          <If condition={rows.length == 0}>
            <NoResultsView />
          </If>
        </div>
      </If>
    </div>
  );
};
