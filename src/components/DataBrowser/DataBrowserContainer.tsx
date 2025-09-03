// import ClearDataBrowser from '@/containers/ClearDataBrowser';
import { FullPageLoader } from '@cleartax/mint';
import React, { useEffect, useMemo, useState } from 'react';
import * as Sentry from '@sentry/react';

import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import {
  ClearDataBrowserConfig,
  GL_DATA_BROWSER_TRINO_DATATYPE,
  GL_PURCHASE_ICEBERG_IDEMPOTENT_KEY,
  GL_RECON_PURCHASE_REGISTER_ICEBERG_VIEW_DATATYPE,
  GL_RECON_SALES_REGISTER_ICEBERG_VIEW_DATATYPE,
  GL_SALES_ICEBERG_IDEMPOTENT_KEY,
} from './constant';
import { createMultiIdempotentKeys } from './utils';
import { DataViewerViews, Product } from './types';
import { ImportFile } from './ImportFile';
import { useGetPublicRlsToken } from '@/queries/publicRlsController';
import { useFeatureFlags } from 'enterprise-shell-remote/FeatureFlagsService';

import {
  GL_PURCHASE_TRINO_ENABLED,
  GL_SALES_TRINO_ENABLED,
  GL_STREAM_INGESTION_LICENSE_ENABLED,
  HIDE_ONBOARDING_MODAL,
  useIsFeatureFlagEnabled,
  GL_SALES_TRINO_ICEBERG_VIEW_ENABLED,
  DATA_BROWSER_SAVED_VIEWS_ENABLED,
  GL_PURCHASE_TRINO_ICEBERG_VIEW_ENABLED,
} from '@/utils/featureFlags';
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

// sentry
import { beforeCapture, Fallback } from '@/shared/sentry';

interface DataBrowserContainerProps {
  viewName: DataViewerViews;
  baseFilter?: any[];
  gstinNodeIds?: string[];
  panNodeIds?: string[];
  returnPeriod?: [string, string];
}

const DataBrowserContainer: React.FC<DataBrowserContainerProps> = ({
  viewName,
  baseFilter,
  gstinNodeIds,
  panNodeIds,
  returnPeriod,
}) => {
  const [refreshData, setRefreshData] = useState(false);
  const {
    actions: { getFeatureFlagsResponse },
  } = useFeatureFlags({
    featureIds: [
      GL_SALES_TRINO_ENABLED,
      GL_SALES_TRINO_ICEBERG_VIEW_ENABLED,
      GL_PURCHASE_TRINO_ENABLED,
      HIDE_ONBOARDING_MODAL,
      GL_STREAM_INGESTION_LICENSE_ENABLED,
      DATA_BROWSER_SAVED_VIEWS_ENABLED,
      GL_PURCHASE_TRINO_ICEBERG_VIEW_ENABLED,
    ],
  });

  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);

  const isGlSalesTrinoEnabled = useIsFeatureFlagEnabled(GL_SALES_TRINO_ENABLED);
  const isGlPurchaseTrinoEnabled = useIsFeatureFlagEnabled(GL_PURCHASE_TRINO_ENABLED);
  const isGlSalesTrinoIcebergViewEnabled = useIsFeatureFlagEnabled(GL_SALES_TRINO_ICEBERG_VIEW_ENABLED);
  const isGlPurchaseIceberbViewEnabled = useIsFeatureFlagEnabled(GL_PURCHASE_TRINO_ICEBERG_VIEW_ENABLED);
  const isDataBrowserSavedViewsEnabled = useIsFeatureFlagEnabled(DATA_BROWSER_SAVED_VIEWS_ENABLED);

  useEffect(() => {
    if (refreshData) {
      setRefreshData(false);
    }
  }, [refreshData]);
  const dataBrowserConfig = useMemo(() => {
    const config = ClearDataBrowserConfig[viewName];
    // different feature flags for different tables as Both tables are not migrated currently but will be
    if (viewName === DataViewerViews.PURCHASE_REGISTER) {
      if (isGlPurchaseTrinoEnabled) config.dataType = GL_DATA_BROWSER_TRINO_DATATYPE[DataViewerViews.PURCHASE_REGISTER];
      else if (isGlPurchaseIceberbViewEnabled) {
        config.dataType = GL_RECON_PURCHASE_REGISTER_ICEBERG_VIEW_DATATYPE[DataViewerViews.PURCHASE_REGISTER];
        config.idempotentKey = GL_PURCHASE_ICEBERG_IDEMPOTENT_KEY;
      }
    } else if (viewName === DataViewerViews.SALES_REGISTER) {
      if (isGlSalesTrinoEnabled) {
        config.dataType = GL_DATA_BROWSER_TRINO_DATATYPE[DataViewerViews.SALES_REGISTER];
      } else if (isGlSalesTrinoIcebergViewEnabled) {
        config.dataType = GL_RECON_SALES_REGISTER_ICEBERG_VIEW_DATATYPE[DataViewerViews.SALES_REGISTER];
        config.idempotentKey = GL_SALES_ICEBERG_IDEMPOTENT_KEY;
      }
    }
    config.tableConfig.enableSavedViews = isDataBrowserSavedViewsEnabled;
    config.filterConfig.enableSavedFilter = !isDataBrowserSavedViewsEnabled;
    return config;
  }, [
    isDataBrowserSavedViewsEnabled,
    isGlPurchaseIceberbViewEnabled,
    isGlPurchaseTrinoEnabled,
    isGlSalesTrinoEnabled,
    isGlSalesTrinoIcebergViewEnabled,
    viewName,
  ]);

  const { data: rlsTokenData, isFetching: isFetchingRlsToken } = useGetPublicRlsToken(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    dataBrowserConfig.tenant,
    [dataBrowserConfig.dataType] as any,
    Boolean(dataBrowserConfig.tenant && dataBrowserConfig.dataType),
    'GSTIN',
    gstinNodeIds?.join(','),
  );
  const multiIdempotentKeys = useMemo(() => {
    return createMultiIdempotentKeys(viewName, panNodeIds, dataBrowserConfig.idempotentKey);
  }, [viewName, panNodeIds, dataBrowserConfig.idempotentKey]);

  const browserProps = useMemo(() => {
    const baseProps = {
      ...dataBrowserConfig,
      tableConfig: { ...dataBrowserConfig?.tableConfig },
      customTimeComponent: (
        <ImportFile
          refreshData={() => {
            setRefreshData(true);
          }}
        />
      ),
      product: Product.GL_STREAM,
      baseFilters: baseFilter,
      reloadData: refreshData,
      rls: rlsTokenData?.data,
    };

    return {
      ...baseProps,
      ...(multiIdempotentKeys && {
        multiIdempotentKeys,
      }),
    };
  }, [dataBrowserConfig, baseFilter, refreshData, rlsTokenData?.data, multiIdempotentKeys]);

  if (isFetchingRlsToken) {
    return null;
  }

  return (
    <>
      <React.Suspense fallback={<FullPageLoader />}>
        <ClearDataBrowser {...browserProps} />
      </React.Suspense>
    </>
  );
};

export default Sentry.withErrorBoundary(DataBrowserContainer, {
  beforeCapture,
  fallback: <Fallback />,
});
