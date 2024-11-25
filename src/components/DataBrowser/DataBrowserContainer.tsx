import ClearDataBrowser from '@/containers/ClearDataBrowser';
import { FullPageLoader } from '@cleartax/mint';
import React, { useEffect, useMemo, useState } from 'react';

import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { ClearDataBrowserConfig, GL_STREAM_DOWNLOAD_CONFIG } from './constant';
import { DataViewerViews, Product } from './types';
import { ImportFile } from './ImportFile';
import { useGetPublicRlsToken } from '@/queries/publicRlsController';
import { FilterInterface } from '../Filter/types';

interface DataBrowserContainerProps {
  viewName: DataViewerViews;
  baseFilter?: FilterInterface[];
}

const DataBrowserContainer: React.FC<DataBrowserContainerProps> = ({ viewName, baseFilter }) => {
  const [refreshData, setRefreshData] = useState(false);
  useEffect(() => {
    if (refreshData) {
      setRefreshData(false);
    }
  }, [refreshData]);
  const dataBrowserConfig = useMemo(() => {
    return ClearDataBrowserConfig[viewName];
  }, [viewName]);

  const { data: rlsTokenData, isFetching: isFetchingRlsToken } = useGetPublicRlsToken(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    dataBrowserConfig.tenant,
    [dataBrowserConfig.dataType] as any,
    Boolean(dataBrowserConfig.tenant && dataBrowserConfig.dataType), // invoke this API call if rlsToken is not already present.
  );

  if (isFetchingRlsToken) {
    return null;
  }

  return (
    <>
      <React.Suspense fallback={<FullPageLoader />}>
        <ClearDataBrowser
          downloadConfig={GL_STREAM_DOWNLOAD_CONFIG}
          {...dataBrowserConfig}
          tableConfig={{ ...dataBrowserConfig?.tableConfig }}
          customTimeComponent={
            <ImportFile
              refreshData={() => {
                setRefreshData(true);
              }}
            />
          }
          product={Product.GL_STREAM}
          baseFilters={baseFilter}
          reloadData={refreshData}
          rls={rlsTokenData?.data}
        />
      </React.Suspense>
    </>
  );
};

export default DataBrowserContainer;
