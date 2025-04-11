import { useMemo } from 'react';

// hooks
import { useFetchData, useTableConfig } from 'clear-data-viewer-remote/Hooks';

// utils
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from '@/utils/common';
import { getQueryFieldsFromTableConfig } from '@/recons/data-viewer/utils';

// constants
import {
  ComponentType,
  DataBrowserTableIdempotentKey,
  DataBrowserTableTenant,
  DOWNLOAD_CONFIG,
  IngestionErrorReportDownloadType,
} from '@/recons/data-viewer/constants';

// types
import { DataViewerTableConfig, UseDataViewerActionResponse } from '@/recons/data-viewer/types';

const useDataViewerActions = ({
  rlsToken,
  tableDataType,
  idempotentKey,
  tableConfig,
}: {
  rlsToken: string;
  tableDataType: string;
  idempotentKey: string;
  tableConfig: DataViewerTableConfig;
}): UseDataViewerActionResponse => {
  const { data: summaryTableConfigData, isFetching: isSummaryTableConfigLoading } = useTableConfig(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    DataBrowserTableTenant.GL_STREAM,
    ComponentType.SUMMARY,
    tableDataType,
    idempotentKey,
  );

  const aliasMap = summaryTableConfigData?.data?.columnConfigs?.reduce((map: Record<string, any>, item: any) => {
    const alias = item.column.alias;
    map[alias] = item;
    return map;
  }, {});

  const aggregateQueryStatement = useMemo(() => {
    if (!isSummaryTableConfigLoading) {
      return ClearDataBrowserUtils?.getSelectQueryStatement({
        tableId: summaryTableConfigData?.data?.id,
        templateType: summaryTableConfigData?.data?.templateType,
        fields: summaryTableConfigData?.data?.columnConfigs
          ? getQueryFieldsFromTableConfig(summaryTableConfigData?.data?.columnConfigs)
          : [],
        sorting: [],
        columnConfigMap: aliasMap,
      });
    }
  }, [
    isSummaryTableConfigLoading,
    summaryTableConfigData?.data?.id,
    summaryTableConfigData?.data?.templateType,
    summaryTableConfigData?.data?.columnConfigs,
    aliasMap,
  ]);

  const { data: summaryTableData, isFetching: isSummaryTableDataLoading } = useFetchData(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    DataBrowserTableTenant.GL_STREAM,
    aggregateQueryStatement,
    summaryTableConfigData?.data?.rlsEnabled ? rlsToken : '',
    !!rlsToken && idempotentKey === 'DOCUMENT',
  );

  const { data: ingestionErrorReportTableConfigData, isFetching: isIngestionErrorReportConfigLoading } = useTableConfig(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    DataBrowserTableTenant.GL_STREAM,
    ComponentType.VIEW,
    IngestionErrorReportDownloadType[tableDataType as keyof typeof IngestionErrorReportDownloadType],
    DataBrowserTableIdempotentKey.DOCUMENT,
  );

  const aliasMapForIngestionErrorReport = ingestionErrorReportTableConfigData?.data?.columnConfigs?.reduce(
    (map: Record<string, any>, item: any) => {
      const alias = item.column.alias;
      map[alias] = item;
      return map;
    },
    {},
  );

  const memoizedExportExternalParams = useMemo(() => {
    return {
      tenant: DataBrowserTableTenant.GL_STREAM,
      tableId: ingestionErrorReportTableConfigData?.data?.id,
      templateType: ComponentType.VIEW,
      downloadConfig: DOWNLOAD_CONFIG,
      rlsToken: rlsToken,
      uniqueColumnKey: DataBrowserTableIdempotentKey.DOCUMENT,
      columnConfig:
        ingestionErrorReportTableConfigData?.data?.columnConfigs && !isIngestionErrorReportConfigLoading
          ? aliasMapForIngestionErrorReport
          : [],
      filterState: [],
      baseFilters: [],
      selectedRows: [],
      allRowsSelected: false,
      tableSort: [],
    };
  }, [
    aliasMapForIngestionErrorReport,
    ingestionErrorReportTableConfigData?.data?.columnConfigs,
    ingestionErrorReportTableConfigData?.data?.id,
    isIngestionErrorReportConfigLoading,
    rlsToken,
  ]);

  const { downloadReport: onDownload } = ClearDataBrowserUtils?.useExportExternal(memoizedExportExternalParams);

  const isIngestionErrorReportBannerVisible = summaryTableData?.data?.rows?.[0]?.ingestion_error_present === 1;

  const updatedTableConfig = useMemo(() => {
    return {
      ...tableConfig,
      ...(tableConfig &&
        tableConfig?.actionConfig &&
        tableConfig?.actionConfig?.customTableActions && {
          actionConfig: {
            ...tableConfig?.actionConfig,
            customTableActions: tableConfig?.actionConfig?.customTableActions.map((actionGroup) => ({
              ...actionGroup,
              actions: actionGroup.actions.map((action) => ({
                ...action,
                onActionClick: (id: string, toggleDropdown: () => void) => {
                  if (action.id === 'error-report') {
                    onDownload();
                  }
                  action.onActionClick(id, toggleDropdown);
                },
                disabled: action.id === 'error-report' ? !isIngestionErrorReportBannerVisible : false,
                disabledTooltip: 'No Docs found in Ingestion error',
              })),
            })),
          },
        }),
    };
  }, [onDownload, tableConfig, isIngestionErrorReportBannerVisible]);

  return {
    models: {
      summaryTableConfigData,
      isSummaryTableConfigLoading,
      summaryTableData,
      isSummaryTableDataLoading,
      updatedTableConfig,
      isIngestionErrorReportBannerVisible,
    },
    actions: {
      onDownload,
    },
  };
};

export default useDataViewerActions;
