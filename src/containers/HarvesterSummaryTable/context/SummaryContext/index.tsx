import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { useFilterSidebarState } from '@cleartax/mint';
import noop from 'lodash/noop';
import isEmpty from 'lodash/isEmpty';

import { DocumentCountSummaryResponse } from 'clients/clear-harvester/models/document-count-summary-response';
import { useHarvesterTableQueryParams } from '../../hooks/useHarvesterTableQueryParams';
import { useRefetchDataOnSuccessNotifications } from '../../hooks/useRefetchDataOnSuccessNotifications';

import { useGetHarvesterSummary } from '../../hooks/useGetHarvesterSummary';
import { getIngestionSheetConfigs } from '../../utils/tenantUtils';
import { useIngestionTenantContext } from '../IngestionTenantContext';
import { SummaryContextProps, SummaryContextState } from './types';
import { useSmartFilterState } from '../SmartFilterContext';

const SummaryContext = createContext<SummaryContextState>({
  fetchingDocumentCountSummary: true,
  sheetName: '',
  refetchData: noop,
  loading: false,
  setLoading: noop,
});

const SummaryProvider: React.FC<SummaryContextProps> = React.memo(
  ({ children, templateType, refecthDataOnActivityTypes }) => {
    const { tenantConfig, fetchingTenantConfig } = useIngestionTenantContext();
    const [fetchingDocumentCountSummary, setFetchingDocumentCountSummary] = useState<boolean>(true);
    const [documentCountSummary, setDocumentCountSummary] = useState<DocumentCountSummaryResponse>();
    const [loading, setLoading] = useState<boolean>(true);

    const sheetName = Object.keys(getIngestionSheetConfigs(templateType, tenantConfig) || {})?.[0] || '';

    useHarvesterTableQueryParams();

    const {
      state: { appliedFilterState },
    } = useFilterSidebarState();
    const { smartFilterState } = useSmartFilterState();

    const totalFilters = useMemo(
      () => ({
        ...appliedFilterState,
        ...smartFilterState,
      }),
      [appliedFilterState, smartFilterState],
    );

    const onSuccessFetchDocCount = useCallback((data?: DocumentCountSummaryResponse) => {
      setDocumentCountSummary(data);
      setFetchingDocumentCountSummary(false);
    }, []);

    const { fetchDocumentCount } = useGetHarvesterSummary(onSuccessFetchDocCount);

    const refetchData = useCallback(() => {
      /**
       * Putting a check here to make sure refetch is only called when ingestion config api is not loading and data exists since that has initial filter data and smart filter data as default filter
       */
      if (!fetchingTenantConfig && !isEmpty(tenantConfig)) {
        setLoading(true);
        fetchDocumentCount(sheetName);
      }
    }, [fetchDocumentCount, fetchingTenantConfig, sheetName, tenantConfig]);

    useEffect(() => {
      refetchData();
    }, [templateType, totalFilters, refetchData]);

    useRefetchDataOnSuccessNotifications(refetchData, refecthDataOnActivityTypes);

    const value = useMemo(
      () => ({
        fetchingDocumentCountSummary,
        documentCountSummary,
        sheetName,
        totalDocCount: documentCountSummary?.totalDocCount,
        refetchData,
        loading,
        setLoading,
      }),
      [documentCountSummary, fetchingDocumentCountSummary, loading, refetchData, sheetName],
    );
    return <SummaryContext.Provider value={value}>{children}</SummaryContext.Provider>;
  },
);

export const useSummaryContext = (): SummaryContextState => {
  const context = useContext(SummaryContext);
  if (context === undefined) {
    throw new Error('Please use useSummaryContext inside SummaryProvider');
  }

  return context;
};

export default SummaryProvider;

SummaryProvider.displayName = 'SummaryProvider';
