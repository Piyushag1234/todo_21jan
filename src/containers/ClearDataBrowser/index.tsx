import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DataBrowserTable from 'containers/ClearDataBrowser/components/tables/TableContainer';
import { DataBroswerTableProps } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { DataBrowserTableProvider } from 'containers/ClearDataBrowser/state';
import React, { useEffect } from 'react';
import * as Sentry from '@sentry/react';
import { beforeCapture, Fallback } from 'shared/sentry';
import { AppliedFilterSidebarStateProvider, FilterSidebarStateProvider, SideBarFilterVariants } from '@cleartax/mint';
import { getFilterMapping } from './components/NativeFilterSidebar/filterMapping';
import { useFeatureFlags } from 'enterprise-shell-remote/FeatureFlagsService';
import { DATA_BROWSER_MATCH_CASE_BY_DEFAULT } from 'utils/featureFlags';
import { setAxiosHeader } from '@/utils/apiMetrics/apiMetricsAxiosInstance';

const ClearDataBrowser: React.FC<DataBroswerTableProps> = ({
  preFilter = [],
  tenant,
  dataType,
  rls,
  tableConfig,
  aggregateTableConfig,
  customTimeComponent,
  customColumnConfig,
  downloadConfig,
  baseFilters,
  tableClassName,
  idempotentKey,
  tableVariant,
  reloadData,
  product = 'GST',
  nativeFilterState = {},
  defaultSort,
}) => {
  const queryClient = new QueryClient();
  const initialFilterState = tableConfig.showNativeFilters ? getFilterMapping(nativeFilterState) : preFilter;
  const {
    actions: { getFeatureFlagsResponse },
  } = useFeatureFlags({
    featureIds: [DATA_BROWSER_MATCH_CASE_BY_DEFAULT],
  });
  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);
  useEffect(() => {
    if (product) {
      setAxiosHeader('x-cleartax-product', product);
    }
  }, [product]);

  return (
    <DataBrowserTableProvider tableFilter={initialFilterState}>
      <QueryClientProvider client={queryClient}>
        <AppliedFilterSidebarStateProvider initialState={{}} variant={SideBarFilterVariants.APPLY_BUTTON}>
          <FilterSidebarStateProvider initialState={nativeFilterState} variant={SideBarFilterVariants.APPLY_BUTTON}>
            <DataBrowserTable
              tenant={tenant}
              dataType={dataType}
              rls={rls}
              tableConfig={tableConfig}
              aggregateTableConfig={aggregateTableConfig}
              customTimeComponent={customTimeComponent}
              customColumnConfig={customColumnConfig}
              downloadConfig={downloadConfig}
              preFilter={preFilter}
              baseFilters={baseFilters}
              tableClassName={tableClassName}
              idempotentKey={idempotentKey}
              tableVariant={tableVariant}
              reloadData={reloadData}
              defaultSort={defaultSort}
              product={product}
            />
          </FilterSidebarStateProvider>
        </AppliedFilterSidebarStateProvider>
      </QueryClientProvider>
    </DataBrowserTableProvider>
  );
};

export default Sentry.withErrorBoundary(React.memo(ClearDataBrowser), {
  fallback: <Fallback />,
  beforeCapture,
});
