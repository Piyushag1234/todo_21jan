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
import { getBaseFilter } from './utils';
const DataBrowser = () => {
  const { query, localStorageKey } = useQuery();
  const viewName = (query?.view as DataViewerViews) ?? DataViewerViews.TRIAL_BALANCE;

  // Get business data from localStorage using the key only
  const businessData = useMemo(() => {
    if (localStorageKey) {
      return getDataFromLocalStorage(localStorageKey);
    }
    return null;
  }, [localStorageKey]);

  const defaultSelectedValues = useMemo(() => {
    let values:
      | {
          gstinNodeIds?: string[];
          panNodeIds?: string[];
          returnPeriod?: [string, string];
        }
      | undefined;

    if (businessData) {
      values = {
        gstinNodeIds: businessData.gstinNodeIds,
        panNodeIds: businessData.panNodeIds,
        returnPeriod: businessData.returnPeriod,
      };
    }
    return values;
  }, [businessData]);

  const { gstinNodeIds, panNodeIds, returnPeriod } = businessData ?? {};

  const [refreshData, setRefreshData] = useState(false);
  useEffect(() => {
    if (refreshData) {
      setRefreshData(false);
    }
  }, [refreshData]);

  const dataBrowserConfig = useMemo(() => {
    return ClearDataBrowserConfig[viewName];
  }, [viewName]);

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
              product={PRODUCT_NAME.GL_STREAM}
              defaultSelectedValues={defaultSelectedValues}
              onContinue={(selectedData) => {
                //window.location.reload();
              }}
            />
          </div>
        </If>
      </div>
      <div className={DataBrowserStyles['data-browser-container']}>
        <DataBrowserContainer
          viewName={viewName}
          gstinNodeIds={gstinNodeIds}
          panNodeIds={panNodeIds}
          returnPeriod={returnPeriod}
          baseFilter={getBaseFilter(returnPeriod, viewName)}
        />
      </div>
    </div>
  );
};

export default DataBrowser;
