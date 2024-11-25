import React, { lazy, Suspense, useEffect, useMemo, useState } from 'react';
//components
import Header from 'containers/ClearDataBrowser/components/Header';
//types
import { DataBroswerTableProps, GroupConfig, RLS_NOT_APPLICABLE, TableVariant, tableView, Tenant } from './types';

//hooks

//styles
import * as Styles from 'containers/ClearDataBrowser/styles/DataBrowserTableStyles.module.scss';

//utils

import {
  FieldColumnConfig,
  getColumnConfig,
  getColumnConfigurations,
  getColumnSchema,
  getFilterColumnSchema,
  getGroupColumnConfigurations,
} from 'containers/ClearDataBrowser/utils/tableConfigUtils';

import { If, Stack, StackDirection } from '@cleartax/mint';
import FilterContainer from 'components/Filter';

import { createSortingState } from '@/containers/ClearDataBrowser/query/orderBy';
import { UITableConfig, UITableConfigTemplateTypeEnum } from 'clients/data-browser-api';
import { AppliedFilters } from 'containers/ClearDataBrowser/components/AppliedFilters/AppliedFilters';
import AggregateTableContainer from 'containers/ClearDataBrowser/components/tables/AggregateTable/AggregateTableContainer';
import { useRlsToken } from 'containers/ClearDataBrowser/queries/rlsTokenController';
import { useTableConfig } from 'containers/ClearDataBrowser/queries/tableV2Controller';
import { getQueryFieldsFromTableConfig } from 'containers/ClearDataBrowser/query/QueryGenerator';
import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import NativeFilterSidebarWrapper from '../../NativeFilterSidebar';
import { getUniqueColumnKeyForRowSelection } from './utils';
const VirtualTableProviderPin = lazy(
  () => import('containers/ClearDataBrowser/components/tables/VirtualTable/VirtualTablePin'),
);

const DataTable = lazy(() => import('containers/ClearDataBrowser/components/tables/DataTable'));

const DataBrowserTable: React.FC<DataBroswerTableProps> = ({
  customTimeComponent,
  tableConfig,
  aggregateTableConfig,
  customColumnConfig,
  downloadConfig,
  tenant = Tenant.DEFAULT,
  dataType,
  preFilter,
  baseFilters,
  rls,
  tableClassName,
  idempotentKey,
  tableVariant = TableVariant.Virtualized,
  reloadData,
  defaultSort,
}) => {
  //state
  const [isOpen, setIsOpen] = useState(false);

  const toggleFilter = () => {
    setIsOpen(!isOpen);
  };
  const {
    tableState: { columnConfig: orderedColumnConfig, tableFilter, tableSort, allRowsSelected, selectedRows },
    dispatchDataBrowserTableState,
  } = useDataBrowserTableState();
  //data Fetching
  const { data: tableConfigData, isLoading } = useTableConfig(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    tenant,
    tableView,
    dataType as any,
    idempotentKey,
  );

  const { data: rlsTokenData, isFetching: isFetchingRlsToken } = useRlsToken(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    tenant,
    dataType as any,
    !rls, // invoke this API call if rlsToken is not already present.
  );

  const {
    customRenderers: columnCustomRenderers,
    cellCustomRenderer,
    aggTableCustomRenderers,
    showAggregateTable = true,
    showAppliedFilters = true,
    showFilters = true,
    loading,
    showNativeFilters = false,
    rowSelectionConfig,
  } = tableConfig;

  const tablesData = useMemo(() => {
    return tableConfigData?.data ?? ({} as UITableConfig);
  }, [tableConfigData]);

  const activeRlsToken =
    tablesData?.rlsEnabled === false ? RLS_NOT_APPLICABLE : rls?.token || rlsTokenData?.data?.token || ''; // undefined -> token not needed

  useEffect(() => {
    if (Object.keys(tablesData).length > 0) {
      const { columnConfigs = [], sortConfig, ...tableConfig } = { ...tablesData };
      const columnConfig = getColumnConfig(columnConfigs as FieldColumnConfig[]);

      const defaultSortState = defaultSort ?? createSortingState(sortConfig?.orderBy) ?? [];

      dispatchDataBrowserTableState({ type: TableActions.UPDATE_TABLE_DATA, data: tableConfig });
      dispatchDataBrowserTableState({ type: TableActions.UPDATE_COLUMN_CONFIG, columnConfig: columnConfig });
      dispatchDataBrowserTableState({ type: TableActions.UPDATE_SORT_STATE, tableSort: defaultSortState });
    }
  }, [customColumnConfig, columnCustomRenderers, dispatchDataBrowserTableState, preFilter, tablesData]);

  const columnConfig = useMemo(() => {
    return tablesData?.columnConfigs ? getColumnConfig(tablesData.columnConfigs as FieldColumnConfig[]) : {};
  }, [tablesData]);

  const columnFields = useMemo(() => {
    return getQueryFieldsFromTableConfig(tablesData?.columnConfigs ?? []);
  }, [tablesData]);

  const groupConfigs: GroupConfig[] = useMemo(() => {
    return tablesData?.groupingConfigs as GroupConfig[];
  }, [tablesData]);

  const {
    columnConfig: transformedConfig,
    hiddenColumns,
    pinnedColumns,
    sortBlockedColumns,
  } = useMemo(() => {
    if (groupConfigs && groupConfigs.length > 0) {
      return getGroupColumnConfigurations(orderedColumnConfig, columnCustomRenderers, customColumnConfig, groupConfigs);
    } else {
      return getColumnConfigurations(
        orderedColumnConfig,
        columnCustomRenderers,
        rowSelectionConfig,
        customColumnConfig,
        cellCustomRenderer,
      );
    }
  }, [
    groupConfigs,
    orderedColumnConfig,
    columnCustomRenderers,
    customColumnConfig,
    rowSelectionConfig,
    cellCustomRenderer,
  ]);

  const columnSchema = useMemo(() => {
    return getColumnSchema(columnConfig);
  }, [columnConfig]);

  const filterColumnSchema = useMemo(() => {
    return getFilterColumnSchema(columnConfig);
  }, [columnConfig]);

  const tableId = useMemo(() => tablesData?.id, [tablesData]);
  const templateType = useMemo(() => tablesData?.templateType, [tablesData]);
  const fetchSize = useMemo(() => tablesData?.maxPageSize, [tablesData]);

  const tableDataLoaded = useMemo(() => {
    return Object.keys(tablesData).length !== 0 && transformedConfig.length !== 0 && tableId.length !== 0;
  }, [tablesData, transformedConfig, tableId]);

  if (!tableDataLoaded || isFetchingRlsToken) {
    return null;
  }

  const filterProps = {
    showTableFilter: tableConfig?.showFilters,
    showAppliedFilters: tableConfig?.showAppliedFilters,
    onFilterClick: toggleFilter,
  };

  const actionProps = {
    showActionDropdown: tableConfig?.showActionDropdown,
    showTableActions: tableConfig.actionConfig?.showTableActions ?? true,
    buttonText: tableConfig.actionConfig?.actionBtnText,
    icon: tableConfig.actionConfig?.actionBtnIcon,
    downloadActionHeading: tableConfig.actionConfig?.downloadActionHeading,
    position: tableConfig.actionConfig?.dropDownPosition,
    customTableActions: tableConfig.actionConfig?.customTableActions,
    tableActionsConfig: tableConfig.actionConfig?.tableActions,
    aggregateTableDownloadConfig: tableConfig?.aggregateTableDownloadConfig,
    uniqueColumnKey: getUniqueColumnKeyForRowSelection(rowSelectionConfig),
    columnSchema: columnSchema,
    downloadConfig: downloadConfig,
    tableId: tableId,
    tenant: tenant,
    rlsToken: activeRlsToken,
    templateType: templateType || UITableConfigTemplateTypeEnum.View,
    sortBlockedColumns: sortBlockedColumns,
    columnFields: columnFields as any,
    groupConfigs: groupConfigs,
  };

  const containerClassname = isOpen ? Styles['full-width-filter-table'] : Styles['full-width-table'];
  return (
    <>
      <Stack direction={StackDirection.LeftToRight}>
        <div className='flex flex-row flex-grow'>
          <If condition={isOpen && !showNativeFilters}>
            <FilterContainer
              preAppliedFilters={tableFilter}
              open={isOpen}
              columnSchema={filterColumnSchema}
              onClose={toggleFilter}
              onApply={(filters) => {
                dispatchDataBrowserTableState({
                  type: TableActions.UPDATE_TABLE_FILTER,
                  tableFilter: filters,
                });
              }}
            />
          </If>

          <If condition={showNativeFilters}>
            <NativeFilterSidebarWrapper
              isOpen={isOpen}
              columnSchema={filterColumnSchema}
              tenant={tenant}
              dataType={dataType}
              onClose={toggleFilter}
              idempotentKey={idempotentKey}
            />
          </If>

          <div id='data-browser-container' className={Styles['data-browser-container']}>
            <Header
              filterProps={filterProps}
              actionProps={actionProps}
              tableDataLoaded={tableDataLoaded}
              customTimeComponent={customTimeComponent}
              baseFilters={baseFilters}
            />
            <If condition={showAppliedFilters && showFilters}>
              <AppliedFilters
                filters={tableFilter}
                columnSchema={filterColumnSchema}
                onFilterClear={() => {
                  dispatchDataBrowserTableState({
                    type: TableActions.UPDATE_TABLE_FILTER,
                    tableFilter: undefined,
                  });
                }}
              />
            </If>

            <If condition={showAggregateTable}>
              <AggregateTableContainer
                reloadData={reloadData}
                filterState={tableFilter}
                aggTableCustomRenderers={aggTableCustomRenderers}
                tenant={tenant}
                dataType={dataType}
                rlsToken={activeRlsToken}
                idempotentKey={aggregateTableConfig?.idempotentKey ?? idempotentKey} // Use idempotent key for aggregate table if present else use the idempotent key
                baseFilters={baseFilters}
                containerClassname={containerClassname}
                columnConfigMap={columnConfig}
              />
            </If>

            {transformedConfig && pinnedColumns && tableVariant === TableVariant.Virtualized && (
              <Suspense fallback={<div>Loading...</div>}>
                <VirtualTableProviderPin
                  reloadData={reloadData}
                  columns={transformedConfig}
                  pinnedColumns={pinnedColumns}
                  enableManualPinning={false}
                  hiddenColumns={hiddenColumns}
                  tableId={tableId}
                  filterState={tableFilter}
                  sortState={tableSort}
                  dispatch={dispatchDataBrowserTableState}
                  fetchSize={fetchSize}
                  containerClassname={containerClassname}
                  tenant={tenant}
                  templateType={templateType}
                  rlsToken={activeRlsToken}
                  baseFilters={baseFilters}
                  columnConfigMap={columnConfig}
                  columnFields={columnFields as any}
                  loading={loading}
                  columnResizeMode={tableConfig?.columnResizeMode}
                  tableHeight={tableConfig?.tableHeight}
                  tableClassName={tableClassName}
                  allRowsSelected={allRowsSelected}
                  groupConfigs={groupConfigs}
                />
              </Suspense>
            )}
            <If condition={tableVariant === TableVariant.Base}>
              <DataTable
                reloadData={reloadData}
                columns={transformedConfig}
                pinnedColumns={pinnedColumns}
                hiddenColumns={hiddenColumns}
                tableId={tableId}
                filterState={tableFilter}
                containerClassname={containerClassname}
                tenant={tenant}
                templateType={templateType}
                rlsToken={activeRlsToken}
                baseFilters={baseFilters}
                columnConfigMap={columnConfig}
                columnFields={columnFields as any}
                loading={loading}
                tableHeight={tableConfig?.tableHeight}
                tableClassName={tableClassName}
                sortState={tableSort}
                groupConfigs={groupConfigs}
                dispatch={dispatchDataBrowserTableState}
              />
            </If>
          </div>
        </div>
      </Stack>
    </>
  );
};

export default React.memo(DataBrowserTable);
