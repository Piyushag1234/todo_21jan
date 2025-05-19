import React, { useMemo } from 'react';

// components
import { Button } from '@cleartax/mint';

// state
import { useDataBrowserTableState } from 'clear-data-viewer-remote/ClearDataBrowserService';

// utils
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';

// types
import { ActionGroupProps } from '@/components/ActivityLogs/types';

// styles
import * as Styles from '@/components/ActivityLogs/components/BulkDownloadAction/BulkDownloadAction.module.scss';

const BulkDownloadAction: React.FC<ActionGroupProps> = ({ onClickDownload, erpInstanceId }) => {
  const { tableState } = useDataBrowserTableState();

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

  return (
    <div className={Styles['bulk-download-action-container']}>
      <Button disabled={isBulkDownloadDisabled} size='sm' hierarchy='outlined-primary' onClick={handleClickDownload}>
        Bulk Download input zip
      </Button>
    </div>
  );
};

export default BulkDownloadAction;
