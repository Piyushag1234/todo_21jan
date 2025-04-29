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
import { getDataFromLocalStorage } from 'utils/localStorageUtil';

import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';

const DataBrowser = () => {
  const { query, localStorageKey } = useQuery();
  const viewName = (query?.view as DataViewerViews) ?? DataViewerViews.TRIAL_BALANCE;
  const isGlStreamBusinessSelectionEnabled = useIsFeatureFlagEnabled(GL_STREAM_BUSINESS_SELECTION);
  const dataPullActivityId = isGlStreamBusinessSelectionEnabled ? ((query?.dataPullActivityId ?? '') as string) : '';

  // Get business data from localStorage using the key only
  const businessData = useMemo(() => {
    if (localStorageKey) {
      return getDataFromLocalStorage(localStorageKey);
    }
    return null;
  }, [localStorageKey]);

  // Calculate default selected values for BusinessSelectionWithHeaderV2
  const defaultSelectedValues = useMemo(() => {
    // Default returnPeriod - use current month and previous month
    let values:
      | {
          gstinNodeIds?: string[];
          panNodeIds?: string[];
        }
      | undefined;

    if (businessData) {
      values = {
        gstinNodeIds: businessData.gstinNodeIds,
        panNodeIds: businessData.panNodeIds,
      };
    }
    return values;
  }, [businessData]);

  const { gstinNodeIds, panNodeIds } = businessData ?? {};

  // const { data: pullStatusData, isFetching: isFetching } = useGetPullStatus(
  //   getOrgIdFromStorage(),
  //   getWorkspaceIdFromStorage(),
  //   getDataPullTenantForDataBrowserView(viewName),
  //   PRODUCT_NAME.GST,
  //   dataPullActivityId,
  // );

  // // Create base filters for DataBrowserContainer
  // const baseFilter = useMemo(() => {
  //   // If we have business data from localStorage, create filters based on that
  //   if (businessData) {
  //     const filters = [];

  //     // If we have gstinNodeIds, create a filter for those
  //     if (businessData.gstinNodeIds && businessData.gstinNodeIds.length > 0) {
  //       const gstinNodeIdsFilter = ClearDataBrowserUtils?.createFilterConfig(
  //         'gstin_node_id',
  //         'STRING',
  //         'IN',
  //         businessData.gstinNodeIds.join(','),
  //         'AND',
  //       );
  //       filters.push(gstinNodeIdsFilter);
  //     }

  //     // If we have panNodeIds, create a filter for those
  //     if (businessData.panNodeIds && businessData.panNodeIds.length > 0) {
  //       const panNodeIdsFilter = ClearDataBrowserUtils?.createFilterConfig(
  //         'pan_node_id',
  //         'STRING',
  //         'IN',
  //         businessData.panNodeIds.join(','),
  //         'AND',
  //       );
  //       filters.push(panNodeIdsFilter);
  //     }

  //     // If we have return period, create a filter for that
  //     if (
  //       businessData.returnPeriod &&
  //       businessData.returnPeriod.length === 2 &&
  //       businessData.returnPeriod[0] &&
  //       businessData.returnPeriod[1]
  //     ) {
  //       const returnPeriodFilter = ClearDataBrowserUtils?.createFilterConfig(
  //         'return_period',
  //         'STRING',
  //         'BETWEEN',
  //         businessData.returnPeriod.join(','),
  //         'AND',
  //       );
  //       filters.push(returnPeriodFilter);
  //     }

  //     if (filters.length > 0) {
  //       return filters;
  //     }
  //   }

  //   // Fall back to pullStatusData if available
  //   if (pullStatusData?.data) {
  //     return ClearDataBrowserUtils?.createFilterConfig(pullStatusData?.data) || [];
  //   }

  //   return [];
  // }, [businessData, pullStatusData?.data]);

  const [refreshData, setRefreshData] = useState(false);
  useEffect(() => {
    if (refreshData) {
      setRefreshData(false);
    }
  }, [refreshData]);

  const dataBrowserConfig = useMemo(() => {
    return ClearDataBrowserConfig[viewName];
  }, [viewName]);

  // if (isFetching) {
  //   return null;
  // }
  return (
    <div className={DataBrowserStyles['data-browser']}>
      <ToastContainer></ToastContainer>
      <div className={DataBrowserStyles['data-browser-header']}>
        <Text className={DataBrowserStyles['header-text']} align='center' bold='semibold'>
          {dataBrowserConfig?.headerLabel ?? 'Data Browser'}
        </Text>
        <If condition={true}>
          <div>
            <BusinessSelectionWithHeaderV2
              product={PRODUCT_NAME.GST}
              defaultSelectedValues={defaultSelectedValues}
              onContinue={(selectedData) => {
                //window.location.reload();
              }}
            />
          </div>
        </If>
      </div>
      <div className={DataBrowserStyles['data-browser-container']}>
        <DataBrowserContainer viewName={viewName} gstinNodeIds={gstinNodeIds} panNodeIds={panNodeIds} />
      </div>
    </div>
  );
};

export default DataBrowser;
