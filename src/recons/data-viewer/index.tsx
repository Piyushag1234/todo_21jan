import React from 'react';

// components
import IngestionErrorReportBanner from '@/recons/data-viewer/components/IngestionErrorReportBanner';
import { If } from '@cleartax/mtsg-ui';

// data browser components
const ClearDataBrowserTable = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowserTableWithoutProvider'));
const ClearDataBrowserProviderWrapper = React.lazy(
  () => import('clear-data-viewer-remote/ClearDataBrowserProviderWrapper'),
);
import Loader from '@/shared/components/Loader';
// hooks
import useDataViewerActions from '@/recons/data-viewer/hooks/useDataViewerActions';

// types
import { DataViewerProps } from '@/recons/data-viewer/types';

export const DataViewerTable: React.FC<DataViewerProps> = React.memo(
  ({
    tableConfig,
    dataType,
    tenant,
    product,
    idempotentKey,
    filters,
    sortable,
    downloadConfig,
    defaultSort,
    customTimeComponent,
    nativeFilterState,
    tableClassName,
    preFilter = [],
    tableVariant,
    rls = { expiry: '', token: '' },
  }) => {
    const {
      models: { updatedTableConfig, isIngestionErrorReportBannerVisible },
      actions: { onDownload },
    } = useDataViewerActions({
      rlsToken: rls.token || '',
      tableDataType: dataType,
      idempotentKey: idempotentKey || '',
      tableConfig: tableConfig,
    });

    return (
      <React.Suspense fallback={<Loader />}>
        <If condition={isIngestionErrorReportBannerVisible}>
          <IngestionErrorReportBanner onDownload={onDownload} />
        </If>
        <ClearDataBrowserTable
          tableConfig={updatedTableConfig}
          dataType={dataType}
          tenant={tenant}
          product={product}
          idempotentKey={idempotentKey}
          filters={filters}
          sortable={sortable}
          rls={rls}
          downloadConfig={downloadConfig}
          customTimeComponent={customTimeComponent}
          tableClassName={tableClassName}
          preFilter={preFilter}
          tableVariant={tableVariant}
          nativeFilterState={nativeFilterState}
          defaultSort={defaultSort}
        />
      </React.Suspense>
    );
  },
);

export const DataViewer: React.FC<DataViewerProps> = React.memo(
  ({
    tableConfig,
    dataType,
    tenant,
    product,
    idempotentKey,
    filters,
    sortable,
    downloadConfig,
    defaultSort,
    customTimeComponent,
    nativeFilterState,
    tableClassName,
    preFilter = [],
    tableVariant,
    rls = { expiry: '', token: '' },
  }) => {
    return (
      <ClearDataBrowserProviderWrapper
        preFilter={preFilter}
        product={product}
        dataBrowserClientProperties={{
          dataBrowserDataType: dataType,
          dataBrowserTenant: tenant,
          dataBrowserIdempotentKey: idempotentKey,
          product: product,
        }}
      >
        <DataViewerTable
          tableConfig={tableConfig}
          dataType={dataType}
          tenant={tenant}
          product={product}
          idempotentKey={idempotentKey}
          filters={filters}
          sortable={sortable}
          rls={rls}
          downloadConfig={downloadConfig}
          customTimeComponent={customTimeComponent}
          tableClassName={tableClassName}
          preFilter={preFilter}
          tableVariant={tableVariant}
          nativeFilterState={nativeFilterState}
          defaultSort={defaultSort}
        />
      </ClearDataBrowserProviderWrapper>
    );
  },
);
