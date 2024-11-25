import {
  getQueryFieldsFromTableConfig,
  getSelectQueryStatement,
} from 'containers/ClearDataBrowser/query/QueryGenerator';
import React, { useMemo, useEffect } from 'react';
import AggregateTable from './AggregateTable';
import * as Sentry from '@sentry/react';

import { SortingState } from '@tanstack/react-table';
import { UITableConfig, UITableConfigDataTypeEnum, UITableConfigTemplateTypeEnum } from 'clients/data-browser-api';
import { FilterInterface } from 'components/Filter/types';
import { useFetchData } from 'containers/ClearDataBrowser/queries/executeV2Controller';
import { useTableConfig } from 'containers/ClearDataBrowser/queries/tableV2Controller';
import {
  FieldColumnConfig,
  getColumnConfig,
  getColumnConfigurations,
} from 'containers/ClearDataBrowser/utils/tableConfigUtils';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import {
  RLS_NOT_APPLICABLE,
  summaryView,
  Tenant,
} from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { beforeCapture, Fallback } from 'shared/sentry';
import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';

interface AggregateTableContainerProps {
  filterState?: FilterInterface[];
  aggTableCustomRenderers?: { [key: string]: (value: any) => JSX.Element | null };
  tenant: Tenant;
  dataType: UITableConfigDataTypeEnum;
  rlsToken: string;
  baseFilters?: FilterInterface[];
  idempotentKey?: string;
  containerClassname?: string;
  reloadData?: boolean;
  columnConfigMap?: { [key: string]: FieldColumnConfig };
}
const AggregateTableContainer: React.FC<AggregateTableContainerProps> = ({
  filterState,
  aggTableCustomRenderers,
  tenant,
  dataType,
  rlsToken,
  baseFilters,
  idempotentKey,
  containerClassname,
  columnConfigMap,
  reloadData,
}) => {
  const { dispatchDataBrowserTableState } = useDataBrowserTableState();
  // Data Fetching
  const { data: tableConfigData, isFetching: loadingTableConfig } = useTableConfig(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    tenant,
    summaryView,
    dataType as any,
    idempotentKey,
  );

  const tablesData = useMemo(() => tableConfigData?.data ?? ({} as UITableConfig), [tableConfigData]);
  const { tableId, tableTemplateType } = useMemo<{
    tableId: string;
    tableTemplateType: UITableConfigTemplateTypeEnum;
  }>(() => {
    const { id, templateType = UITableConfigTemplateTypeEnum.View } = tablesData || {};
    return { tableId: id, tableTemplateType: templateType };
  }, [tablesData]);

  const columnFields = useMemo(() => {
    return getQueryFieldsFromTableConfig(tablesData?.columnConfigs ?? []);
  }, [tablesData]);
  const aggregateQueryStatement = useMemo(() => {
    return getSelectQueryStatement({
      tableId: tableId,
      templateType: tableTemplateType || UITableConfigTemplateTypeEnum.View,
      fields: columnFields,
      sorting: [],
      filterState: filterState,
      baseFilters: baseFilters ?? [],
      size: 10, //aggregate table should never have more than 10 rows
      columnConfigMap,
    });
  }, [tableId, tableTemplateType, columnFields, filterState, baseFilters, columnConfigMap]);

  useEffect(() => {
    dispatchDataBrowserTableState({
      type: TableActions.UPDATE_AGGREGATE_TABLE_QUERY,
      aggregateTableQuery: aggregateQueryStatement,
    });
  }, [aggregateQueryStatement, dispatchDataBrowserTableState]);

  const {
    data: summaryData,
    isFetching: loadingSummaryData,
    refetch,
  } = useFetchData(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    tenant,
    aggregateQueryStatement,
    rlsToken === RLS_NOT_APPLICABLE ? '' : rlsToken,
    Boolean(tablesData?.columnConfigs && (rlsToken || rlsToken == RLS_NOT_APPLICABLE)),
  );

  useEffect(() => {
    if (reloadData) {
      refetch();
    }
  }, [refetch, reloadData]);

  const aggTablecolumns = getColumnConfigurations(
    getColumnConfig((tablesData.columnConfigs ?? []) as FieldColumnConfig[]),
    aggTableCustomRenderers,
  ).columnConfig;
  const flatData = summaryData?.data?.rows ?? [];

  return (
    <div className='max-w-full'>
      <AggregateTable
        columns={aggTablecolumns}
        data={flatData}
        isLoadingData={loadingSummaryData}
        containerClassname={containerClassname}
      />
    </div>
  );
};

const MemoizedAggregateTableContainer = React.memo(AggregateTableContainer);

export default Sentry.withErrorBoundary(MemoizedAggregateTableContainer, {
  fallback: <Fallback />,
  beforeCapture,
});
