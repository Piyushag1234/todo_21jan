import { If, Text, ToastContainer } from '@cleartax/mint';

import React, { useEffect, useMemo, useState } from 'react';
import { useQuery } from 'shared/hooks/useQuery';

import * as DataBrowserStyles from './DataBrowser.module.scss';

import { BusinessSelectionWithHeaderV2 } from 'components/BusinessSelectionV2';
import { VoucherDateWithHeader } from 'components/VoucherDateDrawer/VoucherDateWithHeader';
import { getDataPullTenantForDataBrowserView } from 'components/BusinessSelectionDrawer/utils';
import { PRODUCT_NAME } from 'components/ImportFileDrawer/contants';
import { useGetPullStatus } from 'queries/dataPullController';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import {
  GL_STREAM_BUSINESS_SELECTION,
  GL_SALES_TRINO_ICEBERG_VIEW_ENABLED,
  useIsFeatureFlagEnabled,
  GL_PURCHASE_TRINO_ICEBERG_VIEW_ENABLED,
} from 'utils/featureFlags';
import { ClearDataBrowserConfig } from './constant';
import DataBrowserContainer from './DataBrowserContainer';
import { DataViewerViews } from './types';
import { getDataFromLocalStorage } from 'utils/localStorageUtil';
import { getBaseFilter } from './utils';

// feature flags
import { useFeatureFlags } from 'enterprise-shell-remote/FeatureFlagsService';

interface DataBrowserProps {
  pageId?: string;
  product: string;
}

const DataBrowser: React.FC<DataBrowserProps> = ({ pageId, product }) => {
  const { query, localStorageKey } = useQuery();
  const viewName = (query?.view as DataViewerViews) ?? DataViewerViews.TRIAL_BALANCE;
  const {
    actions: { getFeatureFlagsResponse },
  } = useFeatureFlags({
    featureIds: [GL_SALES_TRINO_ICEBERG_VIEW_ENABLED, GL_PURCHASE_TRINO_ICEBERG_VIEW_ENABLED],
  });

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

  const { gstinNodeIds, panNodeIds, returnPeriod, postingDate } = businessData ?? {};

  const isVoucherDateView = viewName === DataViewerViews.GENERAL_LEDGER || viewName === DataViewerViews.TRIAL_BALANCE;

  const [refreshData, setRefreshData] = useState(false);
  const isGlSalesTrinoIcebergViewEnabled = useIsFeatureFlagEnabled(GL_SALES_TRINO_ICEBERG_VIEW_ENABLED);
  const isGlPurchaseIceberbViewEnabled = useIsFeatureFlagEnabled(GL_PURCHASE_TRINO_ICEBERG_VIEW_ENABLED);

  useEffect(() => {
    if (refreshData) {
      setRefreshData(false);
    }
  }, [refreshData]);

  useEffect(() => {
    getFeatureFlagsResponse?.();
  }, []);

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
        <If condition={isVoucherDateView}>
          <div>
            <VoucherDateWithHeader product={product} defaultPostingDate={businessData?.postingDate} />
          </div>
        </If>
        <If condition={!isVoucherDateView}>
          <div>
            <BusinessSelectionWithHeaderV2
              product={product}
              pageId={pageId}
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
          baseFilter={getBaseFilter(
            isVoucherDateView ? postingDate : returnPeriod,
            viewName,
            isGlSalesTrinoIcebergViewEnabled,
            isGlPurchaseIceberbViewEnabled,
          )}
          product={product}
        />
      </div>
    </div>
  );
};

export default DataBrowser;
