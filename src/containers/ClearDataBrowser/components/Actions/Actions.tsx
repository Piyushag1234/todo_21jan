import { TableIcon } from '@cleartax/icons';
import { DropDownMenu, DropDownPosition, If } from '@cleartax/mint';
import { CustomColumn } from '@cleartax/mtsg-ui';
import { useExport } from 'containers/ClearDataBrowser/queries/exportController';
import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import { getSelectQueryStatement } from 'containers/ClearDataBrowser/query/QueryGenerator';
import React, { useCallback, useMemo, useState } from 'react';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import CustomColumnDrawer from 'containers/ClearDataBrowser/components/CustomColumnDrawer';
import SortPanel from 'containers/ClearDataBrowser/components/SortPanel/SortPanel';
import { DownloadConfig, RLS_NOT_APPLICABLE } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { createDownloadAction, getTableActionsConfig } from './config';
import { ActionOptions, ActionsProps } from './types';
import { ExportDataRequestV2FileTypeEnum } from 'clients/data-browser-api';
import { generateSelectedRowsQuery } from './generateSelectedRowsQuery';

const Actions: React.FC<ActionsProps> = ({
  showTableActions,
  showActionDropdown = true,
  customTableActions = [],
  buttonText,
  icon,
  position,
  columnSchema,
  downloadConfig,
  tableId,
  tenant,
  rlsToken,
  templateType,
  baseFilters,
  sortBlockedColumns = [],
  columnFields,
  tableActionsConfig,
  groupConfigs,
  aggregateTableDownloadConfig,
  uniqueColumnKey,
  downloadActionHeading,
}) => {
  const [selectedAction, setSelectedAction] = useState<ActionOptions | null>(null);
  const onCloseAction = useCallback(() => {
    setSelectedAction(null);
  }, []);

  const {
    tableState: {
      columnConfig = {},
      tableSort,
      tableFilter: filterState,
      selectedRows,
      allRowsSelected,
      aggregateTableQuery,
    },
  } = useDataBrowserTableState();
  const [config, setConfig] = useState<CustomColumn[]>([]);

  const createExportConfig = (query: any, downloadConfig?: DownloadConfig, exportName?: string) => ({
    ...query,
    onStart: downloadConfig?.onStart,
    onFinish: downloadConfig?.onFinish,
    metadata: downloadConfig?.metadata,
    staticRowData: downloadConfig?.staticRowData,
    fileType: downloadConfig?.fileType || ExportDataRequestV2FileTypeEnum.Xlsx,
    filename: downloadConfig?.filename,
    exportName: exportName,
  });

  const { refetch: downloadReport } = useExport(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    tenant,
    createExportConfig(
      getSelectQueryStatement({
        tableId: tableId,
        templateType: templateType,
        size: 0,
        offset: 0,
        fields: columnFields as any,
        sorting: tableSort,
        filterState: filterState,
        baseFilters: baseFilters ?? [],
        selectedRowIds: generateSelectedRowsQuery(selectedRows, allRowsSelected, uniqueColumnKey),
        uniqueColumnKey,
        columnConfigMap: columnConfig,
      }),
      downloadConfig,
      downloadConfig?.exportName,
    ),
    rlsToken === RLS_NOT_APPLICABLE ? '' : rlsToken,
    false,
  );

  const { refetch: downloadSummaryReport } = useExport(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    tenant,
    createExportConfig(aggregateTableQuery, downloadConfig, aggregateTableDownloadConfig?.exportName),
    rlsToken === RLS_NOT_APPLICABLE ? '' : rlsToken,
    false,
  );
  const onActionClick = useCallback(
    (id: string, toggleDropDown?: () => void) => {
      if (id == ActionOptions.DOWNLOAD) {
        downloadReport();
      } else if (id == ActionOptions.DOWNLOAD_SUMMARY) {
        downloadSummaryReport();
      } else {
        setSelectedAction(id as ActionOptions);
      }
      if (toggleDropDown) {
        toggleDropDown();
      }
    },
    [downloadReport, downloadSummaryReport],
  );

  const actionsList = useMemo(() => {
    return showTableActions
      ? [
        ...customTableActions,
          createDownloadAction(downloadConfig?.downloadActionBtnText, aggregateTableDownloadConfig, downloadActionHeading),
          getTableActionsConfig(tableActionsConfig),
        ]
      : [
        ...customTableActions,
          createDownloadAction(downloadConfig?.downloadActionBtnText, aggregateTableDownloadConfig),
        ];
  }, [
    showTableActions,
    downloadConfig?.downloadActionBtnText,
    aggregateTableDownloadConfig,
    tableActionsConfig,
    customTableActions,
  ]);

  return (
    <If condition={showActionDropdown}>
      <DropDownMenu
        buttonText={buttonText || 'Actions'}
        position={position || DropDownPosition.Bottom}
        Icon={icon || TableIcon}
        actionList={actionsList.map((options) => {
          return {
            ...options,
            actions: options?.actions.map((action) => {
              return {
                ...action,
                onActionClick: (id: string, toggleDropDown?: () => void) => {
                  const callback = action.onActionClick;
                  if (callback) {
                    callback(id, toggleDropDown, selectedRows, allRowsSelected, filterState);
                  } else {
                    onActionClick(id, toggleDropDown);
                  }
                },
              };
            }),
          };
        })}
      />
      <If condition={selectedAction === ActionOptions.SORT}>
        <SortPanel
          columnSchema={columnSchema}
          sortingState={tableSort}
          onClose={onCloseAction}
          sortBlockedColumns={sortBlockedColumns}
        />
      </If>
      <If condition={selectedAction === ActionOptions.REORDER_COLUMN}>
        <CustomColumnDrawer
          onClose={onCloseAction}
          config={config}
          setConfig={setConfig}
          columnConfig={columnConfig}
          groupConfigs={groupConfigs}
        />
      </If>
    </If>
  );
};

export default React.memo(Actions);
