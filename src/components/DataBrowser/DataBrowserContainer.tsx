// import ClearDataBrowser from '@/containers/ClearDataBrowser';
import { FullPageLoader, If, TabPane, Tabs, Unless } from '@cleartax/mint';
import React, { useCallback, useEffect, useMemo, useState, lazy } from 'react';
import { useFeatureFlagsState } from 'enterprise-shell-remote/FeatureFlagsService';
import * as Sentry from '@sentry/react';
const InteractiveDataBrowser = lazy(() => import('clear-ingestion-remote/InteractiveDataBrowserWrapper'));
import { useQuery } from 'shared/hooks/useQuery';
import { getDataFromLocalStorage } from 'utils/localStorageUtil';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import * as DataBrowserStyles from './DataBrowser.module.scss';
import {
  ClearDataBrowserConfig,
  getClearIngestionConfig,
  GL_DATA_BROWSER_TRINO_DATATYPE,
  GL_PURCHASE_ICEBERG_IDEMPOTENT_KEY,
  GL_RECON_PURCHASE_REGISTER_ICEBERG_VIEW_DATATYPE,
  GL_RECON_SALES_REGISTER_ICEBERG_VIEW_DATATYPE,
  GL_SALES_ICEBERG_IDEMPOTENT_KEY,
  GL_SALES_REGISTER_TABS,
} from './constant';
import { createMultiIdempotentKeys } from './utils';
import { DATA_BROWSER_DATA_TYPES, DataViewerViews, Product } from './types';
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
  SHOW_TAB_VIEW_SALES_REGISTER_DATA_BROWSER,
  GL_SALES_NEW_INGESTION_UI,
  areAllFeaturesPresent,
} from '@/utils/featureFlags';
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));
import qs from 'qs';
import { useHistory, useLocation } from 'react-router-dom';

// sentry
import { beforeCapture, Fallback } from '@/shared/sentry';
import { useGetPublicS3TableSync } from '@/queries/IngestionController';
import useInterval from '@/shared/hooks/useInterval';
import { S3TableSyncResponseSyncStateEnum } from '@/clients/ingestion-api';

import SyncLoader from '../Loader/Loader';
import { PRODUCT_NAME } from '../ImportFileDrawer/contants';

interface DataBrowserContainerProps {
  viewName: DataViewerViews;
  baseFilter?: any[];
  gstinNodeIds?: string[];
  panNodeIds?: string[];
  returnPeriod?: [string, string];
  product?: string;
}

const DataBrowserContainer: React.FC<DataBrowserContainerProps> = ({
  viewName,
  baseFilter,
  gstinNodeIds,
  panNodeIds,
  product = PRODUCT_NAME.GL_STREAM,
}) => {
  const [refreshData, setRefreshData] = useState(false);
  const [isSyncFailed, setIsSyncFailed] = useState(false);
  const [syncStatus, setSyncStatus] = useState<S3TableSyncResponseSyncStateEnum>(
    S3TableSyncResponseSyncStateEnum.InProgress,
  );
  const history = useHistory();
  const { search } = useLocation();
  const { localStorageKey } = useQuery();
  const storedData = getDataFromLocalStorage(localStorageKey);
  const parsedQuery = useMemo(() => qs.parse(search, { ignoreQueryPrefix: true }), [search]);
  const activeIndex = useMemo(() => {
    const index = GL_SALES_REGISTER_TABS.findIndex((item) => item?.key === parsedQuery?.section);
    return index === -1 ? 0 : index;
  }, [parsedQuery?.section]);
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
      SHOW_TAB_VIEW_SALES_REGISTER_DATA_BROWSER,
      GL_SALES_NEW_INGESTION_UI,
    ],
  });

  const {
    featureFlagsState: { featureFlags },
  } = useFeatureFlagsState();

  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);

  const isGlSalesTrinoEnabled = useIsFeatureFlagEnabled(GL_SALES_TRINO_ENABLED);
  const isGlPurchaseTrinoEnabled = useIsFeatureFlagEnabled(GL_PURCHASE_TRINO_ENABLED);
  const isGlSalesTrinoIcebergViewEnabled = useIsFeatureFlagEnabled(GL_SALES_TRINO_ICEBERG_VIEW_ENABLED);
  const isGlPurchaseIceberbViewEnabled = useIsFeatureFlagEnabled(GL_PURCHASE_TRINO_ICEBERG_VIEW_ENABLED);
  const isDataBrowserSavedViewsEnabled = useIsFeatureFlagEnabled(DATA_BROWSER_SAVED_VIEWS_ENABLED);
  const isShowTabViewSalesRegisterDataBrowserEnabled = useIsFeatureFlagEnabled(
    SHOW_TAB_VIEW_SALES_REGISTER_DATA_BROWSER,
  );
  const clearIngestionConfigData = useMemo(() => {
    return getClearIngestionConfig(viewName, parsedQuery?.section as string);
  }, [parsedQuery?.section, viewName]);

  const isClearIngestionFlagEnabled = useIsFeatureFlagEnabled(clearIngestionConfigData.featureFlag);

  const clearIngestionViewEnabled = useMemo(() => {
    return !!clearIngestionConfigData?.tenant && isClearIngestionFlagEnabled;
  }, [clearIngestionConfigData, isClearIngestionFlagEnabled]);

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
        config.templateType = 'SALES';
        if (isShowTabViewSalesRegisterDataBrowserEnabled && parsedQuery?.section === 'DOC_LEVEL') {
          config.idempotentKey = DATA_BROWSER_DATA_TYPES.SALES_DOC_LEVEL_TRINO_ICEBERG;
        } else {
          config.idempotentKey = GL_SALES_ICEBERG_IDEMPOTENT_KEY;
        }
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
    isShowTabViewSalesRegisterDataBrowserEnabled,
    parsedQuery?.section,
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

  const {
    data: syncTableData,
    refetch: refetchS3SyncData,
    isError: isInternalS3TableSyncError,
  } = useGetPublicS3TableSync(getOrgIdFromStorage(), dataBrowserConfig.templateType, gstinNodeIds);

  const pollingDelay = useMemo<number | null>(() => {
    const state = syncTableData?.data?.syncState;
    setSyncStatus(state ?? S3TableSyncResponseSyncStateEnum.InProgress);
    if (isInternalS3TableSyncError || isSyncFailed || state === S3TableSyncResponseSyncStateEnum.NotInSync) {
      setIsSyncFailed(true);
      return null;
    }
    if (state === 'IN_SYNC') return null;
    return 5000; // poll every 5s until IN_SYNC
  }, [syncTableData?.data?.syncState, isInternalS3TableSyncError, isSyncFailed]);

  useInterval(() => {
    refetchS3SyncData();
  }, pollingDelay);

  const multiIdempotentKeys = useMemo(() => {
    return createMultiIdempotentKeys(
      viewName,
      panNodeIds,
      dataBrowserConfig.idempotentKey,
      parsedQuery?.section as string,
    );
  }, [viewName, panNodeIds, dataBrowserConfig.idempotentKey, parsedQuery?.section]);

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
      product: product,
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
  }, [dataBrowserConfig, product, baseFilter, refreshData, rlsTokenData?.data, multiIdempotentKeys]);

  const showTabsView = useMemo(() => {
    return isShowTabViewSalesRegisterDataBrowserEnabled && viewName === DataViewerViews.SALES_REGISTER;
  }, [isShowTabViewSalesRegisterDataBrowserEnabled, viewName]);

  const handleTabChange = useCallback(
    (
      _: React.TouchEvent<Element> | null | KeyboardEvent | React.MouseEvent<HTMLDivElement, MouseEvent>,
      tabIndex: number,
    ) => {
      history.push({
        search: qs.stringify({
          ...parsedQuery,
          section: GL_SALES_REGISTER_TABS[tabIndex]?.key,
        }),
      });
    },
    [history, parsedQuery],
  );

  if (isFetchingRlsToken) {
    return null;
  }

  return (
    <If condition={areAllFeaturesPresent(featureFlags, [GL_SALES_NEW_INGESTION_UI])}>
      <If condition={showTabsView}>
        <If condition={syncStatus === S3TableSyncResponseSyncStateEnum.InSync}>
          <Tabs
            defaultTab={activeIndex ?? 0}
            variant='boxed'
            onTabChange={handleTabChange}
            key={activeIndex}
            containerClassName={DataBrowserStyles['tabs-full-height']}
          >
            {GL_SALES_REGISTER_TABS.map((tab: any, i: number) => {
              return (
                <TabPane tabId={i} tab={<div>{tab.tabName}</div>} key={tab.key}>
                  <div style={{ height: '100%' }}>
                    <React.Suspense fallback={<FullPageLoader />}>
                      <If condition={!clearIngestionViewEnabled}>
                        <ClearDataBrowser {...browserProps} />
                      </If>
                      <If condition={clearIngestionViewEnabled}>
                        <InteractiveDataBrowser
                          {...{
                            tenantConfigKey: clearIngestionConfigData?.tenant,
                            workspaceId: getWorkspaceIdFromStorage(),
                            orgId: getOrgIdFromStorage(),
                            authMetaData: {
                              nodeId: storedData?.nodeId,
                              nodeType: storedData?.nodeType,
                              tableType: new Set([dataBrowserConfig.dataType]),
                              tenantName: dataBrowserConfig.tenant,
                              rlsTokenNodeType: 'GSTIN',
                              rlsTokenNodeId: gstinNodeIds?.join(','),
                            },
                            configOverrides: {
                              baseFilters: baseFilter,
                              product: 'GL_STREAM',
                              multiIdempotentKeys: multiIdempotentKeys,
                            },
                          }}
                        />
                      </If>
                    </React.Suspense>
                  </div>
                </TabPane>
              );
            })}
          </Tabs>
        </If>
        <Unless condition={syncStatus === S3TableSyncResponseSyncStateEnum.InSync}>
          <SyncLoader downloadStatus={syncStatus} isApiFailed={isSyncFailed} />
        </Unless>
      </If>
      <Unless condition={showTabsView}>
        <div className={DataBrowserStyles['data-browser-wrapper']}>
          <React.Suspense fallback={<FullPageLoader />}>
            <ClearDataBrowser {...browserProps} />
          </React.Suspense>
        </div>
      </Unless>
    </If>
  );
};

export default Sentry.withErrorBoundary(DataBrowserContainer, {
  beforeCapture,
  fallback: <Fallback />,
});
