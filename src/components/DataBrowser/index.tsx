import { If, Text, ToastContainer } from '@cleartax/mint';

import React, { useEffect, useMemo, useState } from 'react';
import { useQuery } from 'shared/hooks/useQuery';

import * as DataBrowserStyles from './DataBrowser.module.scss';

import { BusinessSelectionWithHeaderV2 } from 'components/BusinessSelectionV2';
import { getDataPullTenantForDataBrowserView } from 'components/BusinessSelectionDrawer/utils';
import { PRODUCT_NAME } from 'components/ImportFileDrawer/contants';
import { useGetPullStatus } from 'queries/dataPullController';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { GL_STREAM_BUSINESS_SELECTION, useIsFeatureFlagEnabled } from 'utils/featureFlags';
import { ClearDataBrowserConfig } from './constant';
import DataBrowserContainer from './DataBrowserContainer';
import { DataViewerViews } from './types';

import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
const DataBrowser = () => {
  const { query } = useQuery();
  const viewName = (query?.view as DataViewerViews) ?? DataViewerViews.TRIAL_BALANCE;
  const isGlStreamBusinessSelectionEnabled = useIsFeatureFlagEnabled(GL_STREAM_BUSINESS_SELECTION);
  const dataPullActivityId = isGlStreamBusinessSelectionEnabled ? ((query?.dataPullActivityId ?? '') as string) : '';

  const { data: pullStatusData, isFetching: isFetching } = useGetPullStatus(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    getDataPullTenantForDataBrowserView(viewName),
    PRODUCT_NAME.GST,
    dataPullActivityId,
  );

  const baseFilter = useMemo(() => {
    if (pullStatusData?.data) {
      ClearDataBrowserUtils?.createFilterConfig(pullStatusData?.data);
    }
    return [];
  }, [pullStatusData?.data]);

  const [refreshData, setRefreshData] = useState(false);
  useEffect(() => {
    if (refreshData) {
      setRefreshData(false);
    }
  }, [refreshData]);

  const dataBrowserConfig = useMemo(() => {
    return ClearDataBrowserConfig[viewName];
  }, [viewName]);

  if (isFetching) {
    return null;
  }
  return (
    <div className={DataBrowserStyles['data-browser']}>
      <ToastContainer></ToastContainer>
      <div className={DataBrowserStyles['data-browser-header']}>
        <Text className={DataBrowserStyles['header-text']} align='center' bold='semibold'>
          {dataBrowserConfig?.headerLabel ?? 'Data Browser'}
        </Text>
        <If condition={Boolean(dataPullActivityId)}>
          <div>
            <BusinessSelectionWithHeaderV2
              product={PRODUCT_NAME.GST}
              onContinue={(selectedData) => {
                // Handle the continue action as needed
                console.log('Selected business data:', selectedData);
              }}
            />
          </div>
        </If>
      </div>
      <div className={DataBrowserStyles['data-browser-container']}>
        <DataBrowserContainer viewName={viewName} baseFilter={baseFilter} />
      </div>
    </div>
  );
};

export default DataBrowser;
