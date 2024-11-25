import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import get from 'lodash/get';
import noop from 'lodash/noop';

import { DocumentSummaryResponseDTO } from 'clients/clear-harvester/models/document-summary-response-dto';

import { PAGE_SIZE } from '../../constants';
import { useGetHarvesterData } from '../../hooks/useGetHarvesterData';
import { useSummaryContext } from '../SummaryContext';
import { ReportDataContextProps } from './types';
import { useSmartFilterState } from '../SmartFilterContext';
import { useIngestionTenantContext } from '../IngestionTenantContext';
import { getSheetLevelConfigs } from 'containers/HarvesterSummaryTable/utils/tenantUtils';
import { useTabDataContext } from '../TabDataContext';

const ReportDataContext = createContext<ReportDataContextProps>({
  pageNumber: 0,
  onLoadMoreData: noop,
  clearRowSelection: noop,
} as ReportDataContextProps);

const ReportDataProvider: React.FC = React.memo(({ children }) => {
  const [summaryReportData, setSummaryReportData] = useState<DocumentSummaryResponseDTO[]>([]);
  const [selectedRecords, setSelectedRecords] = useState<Map<string, DocumentSummaryResponseDTO>>(
    new Map<string, DocumentSummaryResponseDTO>(),
  );
  const [areAllRecordsSelected, setAreAllRecordsSelected] = useState<boolean>(false);
  const [shouldLoadMoreData, setShouldLoadMoreData] = useState<boolean>(false);
  const [pageNumber, setPageNumber] = useState<number>(0);

  const { tenantConfig } = useIngestionTenantContext();

  const { totalDocCount, documentCountSummary, loading, setLoading, sheetName } = useSummaryContext();

  const { smartFilterState } = useSmartFilterState();

  const { templateType } = useTabDataContext();

  const viewSummaryOptions = useMemo(
    () => getSheetLevelConfigs(tenantConfig, templateType, sheetName)?.viewSummaryOptions || [],
    [sheetName, templateType, tenantConfig],
  );

  const totalRecordsFromSmartFilter = useMemo(() => {
    const smartFilterValue = Object.values(smartFilterState || {})?.[0]?.values?.[0] || '';

    if (!smartFilterValue) return totalDocCount;
    if (!viewSummaryOptions?.length) return totalDocCount;

    /**
     * smart filter value eg. `WARNING_STATE` will have to be searched from viewSummaryOptions.
     * viewSummaryOptions ctFields will be like `summary.tan.WARNING_STATE.count`
     * viewSummaryItem will be of type `ViewColumnOptions`
     * documentCountSummary will be of type `DocumentCountSummaryResponse`
     */
    const viewSummaryItem = viewSummaryOptions?.find((item) => item?.ctField?.includes(smartFilterValue)) || {};
    return get(documentCountSummary, viewSummaryItem?.ctField || '', totalDocCount) || totalDocCount;
  }, [documentCountSummary, smartFilterState, totalDocCount, viewSummaryOptions]);

  const onRowSelectionChange = useCallback(
    (record: DocumentSummaryResponseDTO) => {
      if (record?.id) {
        setSelectedRecords((prevSelectedRecords) => {
          const recordId = record?.id || '';
          const newSelectedRecords = new Map(prevSelectedRecords);
          if (newSelectedRecords.has(recordId)) {
            newSelectedRecords.delete(recordId);
            if (areAllRecordsSelected) {
              setAreAllRecordsSelected(false);
            }
          } else {
            newSelectedRecords.set(recordId, record);
          }
          return newSelectedRecords;
        });
      }
    },
    [areAllRecordsSelected],
  );

  const toggleAllSelection = useCallback(() => {
    setAreAllRecordsSelected((prevVal) => {
      if (prevVal) setSelectedRecords(new Map());
      else {
        const newSelectedRecords = new Map<string, DocumentSummaryResponseDTO>();
        (summaryReportData || []).forEach((record) => {
          if (record.id) newSelectedRecords.set(record.id, record);
        });
        setSelectedRecords(newSelectedRecords);
      }
      return !prevVal;
    });
  }, [summaryReportData]);

  const onFetchDocumentDataSuccess = useCallback(
    (data: DocumentSummaryResponseDTO[]) => {
      if (Array.isArray(data)) {
        setSummaryReportData((prevData) => {
          const newState = [...(prevData || []), ...(data || [])];
          // removing duplicates based on row.id
          return Array.from(new Map(newState.map((item) => [item.id, item])).values());
        });
        setLoading(false);
      }
    },
    [setLoading],
  );

  const { fetchDocumentData } = useGetHarvesterData(setLoading, onFetchDocumentDataSuccess);

  const onLoadMoreData = useCallback(() => {
    const isAllLoaded = get(summaryReportData, 'length', 0) >= Number(totalRecordsFromSmartFilter);
    const isInitialDataLoaded = get(summaryReportData, 'length', 0) < PAGE_SIZE;
    if (loading || isInitialDataLoaded || isAllLoaded) {
      return;
    }
    setShouldLoadMoreData(true);
  }, [loading, summaryReportData, totalRecordsFromSmartFilter]);

  const refetchReportData = useCallback(() => {
    setSummaryReportData([]);
    setPageNumber(0);
    fetchDocumentData(0);
  }, [fetchDocumentData]);

  const clearRowSelection = useCallback(() => {
    setSelectedRecords(new Map());
    setAreAllRecordsSelected(false);
  }, []);

  useEffect(() => {
    if (shouldLoadMoreData) {
      const nextPagenumber = (pageNumber || 0) + 1;
      fetchDocumentData(nextPagenumber);
      setPageNumber(nextPagenumber);
      setShouldLoadMoreData(false);
    }
    //NOTE: Do not update dependency array here as it will cause infinite loop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldLoadMoreData]);

  useEffect(() => {
    if (documentCountSummary) refetchReportData();
    // documentCountSummary is added to refetch table data
    // Filter dependency is already present to update document summary
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [documentCountSummary]);

  const value = useMemo(
    () => ({
      summaryReportData,
      setSummaryReportData,
      pageNumber,
      setPageNumber,
      onLoadMoreData,
      selectedRecords,
      areAllRecordsSelected,
      onRowSelectionChange,
      toggleAllSelection,
      clearRowSelection,
    }),
    [
      areAllRecordsSelected,
      clearRowSelection,
      onLoadMoreData,
      onRowSelectionChange,
      pageNumber,
      selectedRecords,
      summaryReportData,
      toggleAllSelection,
    ],
  );
  return <ReportDataContext.Provider value={value}>{children}</ReportDataContext.Provider>;
});

export const useReportDataContext = (): ReportDataContextProps => {
  const context = useContext(ReportDataContext);
  if (context === undefined) {
    throw new Error('Please use useReportDataContext inside ReportDataProvider');
  }

  return context;
};

export default ReportDataProvider;

ReportDataProvider.displayName = 'ReportDataProvider';
