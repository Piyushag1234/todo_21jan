// import ClearDataBrowser from '@/containers/ClearDataBrowser';
import { FullPageLoader } from '@cleartax/mint';
import React, { useEffect, useMemo, useState } from 'react';
import * as Sentry from '@sentry/react';

import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { ClearDataBrowserConfig, GL_DATA_BROWSER_TRINO_DATATYPE } from './constant';
import { DataViewerViews, Product } from './types';
import { ImportFile } from './ImportFile';
import { useGetPublicRlsTokenV2 } from '@/queries/publicRlsController';
import { useFeatureFlags } from 'enterprise-shell-remote/FeatureFlagsService';
import { generateMonthRange } from '@cleartax/clear-fe-util';
import {
  GL_PURCHASE_TRINO_ENABLED,
  GL_SALES_TRINO_ENABLED,
  GL_STREAM_INGESTION_LICENSE_ENABLED,
  HIDE_ONBOARDING_MODAL,
  useIsFeatureFlagEnabled,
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
      GL_PURCHASE_TRINO_ENABLED,
      HIDE_ONBOARDING_MODAL,
      GL_STREAM_INGESTION_LICENSE_ENABLED,
    ],
  });

  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);

  const isGlSalesTrinoEnabled = useIsFeatureFlagEnabled(GL_SALES_TRINO_ENABLED);
  const isGlPurchaseTrinoEnabled = useIsFeatureFlagEnabled(GL_PURCHASE_TRINO_ENABLED);

  useEffect(() => {
    if (refreshData) {
      setRefreshData(false);
    }
  }, [refreshData]);
  const dataBrowserConfig = useMemo(() => {
    const config = ClearDataBrowserConfig[viewName];
    // different feature flags for different tables as Both tables are not migrated currently but will be
    if (isGlPurchaseTrinoEnabled && viewName === DataViewerViews.PURCHASE_REGISTER) {
      config.dataType = GL_DATA_BROWSER_TRINO_DATATYPE[DataViewerViews.PURCHASE_REGISTER];
    } else if (isGlSalesTrinoEnabled && viewName === DataViewerViews.SALES_REGISTER) {
      config.dataType = GL_DATA_BROWSER_TRINO_DATATYPE[DataViewerViews.SALES_REGISTER];
    }
    return config;
  }, [isGlPurchaseTrinoEnabled, isGlSalesTrinoEnabled, viewName]);

  const { data: rlsTokenData, isFetching: isFetchingRlsToken } = useGetPublicRlsTokenV2(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    dataBrowserConfig.tenant,
    [dataBrowserConfig.dataType] as any,
    Boolean(dataBrowserConfig.tenant && dataBrowserConfig.dataType),
    generateMonthRange(returnPeriod?.[0] || '', returnPeriod?.[1] || ''),
    'GSTIN',
    gstinNodeIds?.join(','),
  );
  const multiIdempotentKeys = useMemo(() => {
    return [panNodeIds?.join(','), dataBrowserConfig.idempotentKey];
  }, [dataBrowserConfig.idempotentKey, panNodeIds]);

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
      ...((viewName === DataViewerViews.PURCHASE_REGISTER || viewName === DataViewerViews.SALES_REGISTER) && {
        multiIdempotentKeys,
      }),
    };
  }, [dataBrowserConfig, baseFilter, refreshData, rlsTokenData?.data, multiIdempotentKeys, viewName]);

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
