import { LayoutHeader } from '@cleartax/mint';
import { ImportFileButton } from 'components/DataBrowser/ImportFileButton';
import { NODE_TYPE, PRODUCT_NAME, TENANT } from 'components/ImportFileDrawer/contants';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import React, { Suspense, useMemo } from 'react';
import { getOrgIdFromStorage } from 'utils/common';
import { IMPORT_HISTORY_MODE, IMPORT_HISTORY_TYPE } from './constant';

import * as ImportHistoryTableStyles from './ImportHistoryTable.module.scss';
import { useIsFeatureFlagEnabled, GL_STREAM_INGESTION_LICENSE_ENABLED } from '@/utils/featureFlags';
import { DATA_BROWSER_PRODUCT } from '@/recons/config/constants';
import Loader from '@/shared/components/Loader';

const IngestionUIImportHistory = React.lazy(() => import('ingestion-ui-remote/IngestionUIImportHistory'));

const ImportHistoryTable = () => {
  const orgId = useMemo(() => getOrgIdFromStorage(), []);
  const isGlStreamIngestionLicenseEnabled = useIsFeatureFlagEnabled(GL_STREAM_INGESTION_LICENSE_ENABLED);
  return (
    <div className={ImportHistoryTableStyles['import-history-container']}>
      <div className={ImportHistoryTableStyles['import-history-header']}>
        <div className={ImportHistoryTableStyles['import-history-layout-header']}>
          <LayoutHeader mainHeading={{ text: 'Import History' }} subHeading={'Imported files history'} />
        </div>
        <div>
          <ImportFileButton ingestionTenant={'GENERALLEDGER'} />
        </div>
      </div>
      <div className={ImportHistoryTableStyles['import-history-content']}>
        <Suspense fallback={<Loader />}>
          <>
            <IngestionUIImportHistory
              orgId={orgId}
              importHistoryType={IMPORT_HISTORY_TYPE}
              nodeId={getOrgIdFromStorage()}
              axiosOverrideInstance={AxiosInstance}
              nodeType={NODE_TYPE.ORGANISATION}
              xAuthzCTProduct={isGlStreamIngestionLicenseEnabled ? DATA_BROWSER_PRODUCT.GL_STREAM : PRODUCT_NAME.GST}
              tenants={TENANT.GENERALLEDGER}
              productTenant={PRODUCT_NAME.GST}
              mode={IMPORT_HISTORY_MODE}
            />
          </>
        </Suspense>
      </div>
    </div>
  );
};

export default ImportHistoryTable;
