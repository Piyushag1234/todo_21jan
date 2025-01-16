import React from 'react';

// types
import { DataViewerProps } from './types';

// data browser component
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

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
      <React.Suspense fallback={<p>Loading...</p>}>
        <ClearDataBrowser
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
      </React.Suspense>
    );
  },
);
