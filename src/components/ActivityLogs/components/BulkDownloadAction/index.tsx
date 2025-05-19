import React, { useMemo } from 'react';

// components
import { Button } from '@cleartax/mint';
import { RefreshIcon } from '@cleartax/icons';

// state
import { useDataBrowserTableState } from 'clear-data-viewer-remote/ClearDataBrowserService';
import useActivityLogsStore from '@/components/ActivityLogs/store';

// utils
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';

// types
import { ActionGroupProps } from '@/components/ActivityLogs/types';

// styles
import * as Styles from '@/components/ActivityLogs/components/BulkDownloadAction/BulkDownloadAction.module.scss';

const BulkDownloadAction: React.FC<ActionGroupProps> = ({ onClickDownload, erpInstanceId }) => {
  const { tableState } = useDataBrowserTableState();
  const { setRemountActivityLogsTable } = useActivityLogsStore();
  const selectedRowIds = useMemo(
    () =>
      (tableState?.selectedRows ?? []).map((row: { original?: { id?: string } }) => row?.original?.id).filter(Boolean),
    [tableState?.selectedRows],
  );

  const isBulkDownloadDisabled = useMemo(() => {
    return selectedRowIds.length === 0;
  }, [selectedRowIds]);

  const handleClickDownload = () => {
    const filtersFromWhereClause = ClearDataBrowserUtils?.getWhereClause([], tableState?.tableFilter ?? []);
    const dslUpdatedFilter = filtersFromWhereClause?.filter ?? [];
    onClickDownload({
      xErpInstanceId: erpInstanceId,
      downloadRequest: {
        dslFilters: dslUpdatedFilter,
        requestIds: selectedRowIds,
      },
    });
  };

  const handleRefreshData = () => {
    setRemountActivityLogsTable();
  };

  return (
    <div className={Styles['bulk-download-action-container']}>
      <Button
        size='sm'
        hierarchy='outlined-primary'
        onClick={handleRefreshData}
        iconLeft={<RefreshIcon width='0.75rem' height='0.75rem' />}
        className={Styles['refresh-data-button']}
      >
        Refresh Data
      </Button>
      <Button disabled={isBulkDownloadDisabled} size='sm' hierarchy='outlined-primary' onClick={handleClickDownload}>
        Bulk Download input zip
      </Button>
    </div>
  );
};

export default BulkDownloadAction;
