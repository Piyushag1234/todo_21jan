import React, { memo, useCallback, useMemo, useState } from 'react';

import { FILTER_ACTIONS, If, MaxTable, Stack, StackDirection, Unless, useFilterSidebarState } from '@cleartax/mint';

import { DocumentSummaryResponseDTO } from 'clients/clear-harvester/models/document-summary-response-dto';
import {
  NO_DATA_TITLE,
  NO_DATA_DESCRIPTION,
  MANDATORY_FILTER_TITLE,
  MANDATORY_FILTER_DESCRIPTION,
} from 'containers/HarvesterSummaryTable/constants';
import { useTabDataContext } from 'containers/HarvesterSummaryTable/context/TabDataContext';
import { getIfMandatoryFilterApplied } from 'containers/HarvesterSummaryTable/utils/filterConfig';

import { useAuthenticationContext } from '../../context/AuthenticationContext';
import { useIngestionTenantContext } from '../../context/IngestionTenantContext';
import { useReportDataContext } from '../../context/ReportDataContext';
import { useSummaryContext } from '../../context/SummaryContext';
import { getColumnList } from '../../utils/columnConfig';
import NoData from '../NoData';
import * as Styles from './SummaryTable.module.scss';
import { SummaryTableProps } from './types';
import { InfiniteScroll } from '../InfiniteScroll';

const SummaryTable: React.FC<SummaryTableProps> = ({
  showSelection = false,
  interactionCallbacks,
  initialFilterState,
}) => {
  const { t } = useAuthenticationContext();
  const { tenantConfig } = useIngestionTenantContext();
  const {
    templateType,
    templateConfig: { notClosableFilters },
  } = useTabDataContext();
  const { sheetName, refetchData } = useSummaryContext();
  const {
    state: { appliedFilterState },
    actions: { filterDispatch },
  } = useFilterSidebarState();

  const [bottomEleRef, setBottomEleRef] = useState<HTMLElement>();

  const setRowRef = useCallback((ele: HTMLElement | null, isTop: boolean) => {
    if (ele) {
      if (!isTop) setBottomEleRef(ele);
    }
  }, []);

  const {
    selectedRecords,
    areAllRecordsSelected,
    onRowSelectionChange,
    toggleAllSelection,
    summaryReportData,
    onLoadMoreData,
  } = useReportDataContext();

  const coolumnConfig = useMemo(
    () =>
      getColumnList(
        tenantConfig,
        templateType,
        sheetName,
        setRowRef,
        showSelection,
        selectedRecords,
        onRowSelectionChange,
        areAllRecordsSelected,
        toggleAllSelection,
        summaryReportData.length,
        t,
        interactionCallbacks,
        refetchData,
      ),
    [
      areAllRecordsSelected,
      interactionCallbacks,
      onRowSelectionChange,
      selectedRecords,
      setRowRef,
      sheetName,
      showSelection,
      summaryReportData.length,
      t,
      templateType,
      tenantConfig,
      toggleAllSelection,
      refetchData,
    ],
  );

  const isMandatoryFilterApplied = useMemo(
    () => getIfMandatoryFilterApplied(appliedFilterState, notClosableFilters),
    [appliedFilterState, notClosableFilters],
  );

  const onReapplyFilters = useCallback(() => {
    filterDispatch({
      type: FILTER_ACTIONS.INITIALIZE_FILTER,
      initialState: initialFilterState,
    });
  }, [filterDispatch, initialFilterState]);

  const tableConfig = useMemo(() => {
    return {
      className: Styles['summary-table'],
      scroll: { y: `calc(100vh - 300px)`, x: '100%' },
      rowKey: (record: DocumentSummaryResponseDTO) => record.id || '',
    };
  }, []);

  return (
    <>
      <If condition={(summaryReportData || []).length > 0}>
        {() => (
          <Stack
            className={Styles['summary-table']}
            direction={StackDirection.TopDown}
            dataId='harvester-summary-table'
          >
            <InfiniteScroll bottomEle={bottomEleRef} onTopOrBottomVisible={onLoadMoreData} loadOnMount={false}>
              <MaxTable<DocumentSummaryResponseDTO>
                configuration={tableConfig}
                columns={coolumnConfig}
                data={summaryReportData || []}
              />
            </InfiniteScroll>
          </Stack>
        )}
      </If>
      <Unless condition={(summaryReportData || []).length > 0}>
        {() =>
          isMandatoryFilterApplied ? (
            <NoData
              classNames={Styles['no-data-container']}
              title={t(NO_DATA_TITLE, NO_DATA_TITLE)}
              description={t(NO_DATA_DESCRIPTION, NO_DATA_DESCRIPTION)}
            />
          ) : (
            <NoData
              classNames={Styles['no-data-container']}
              title={t(MANDATORY_FILTER_TITLE, MANDATORY_FILTER_TITLE)}
              description={t(MANDATORY_FILTER_DESCRIPTION, MANDATORY_FILTER_DESCRIPTION)}
              primaryButton={{ text: 'Re-apply filters', onClickCallback: onReapplyFilters }}
            />
          )
        }
      </Unless>
    </>
  );
};

export default memo(SummaryTable);

SummaryTable.displayName = 'SummaryTable';
