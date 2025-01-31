import React, { useCallback, useMemo } from 'react';

import { Overlay } from '@cleartax/mint';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import * as trackEvent from 'enterprise-shell-remote/Track';
import { INGESTION_EXIT_ACTION, NODE_TYPE, PRODUCT_NAME } from './contants';

import { DATA_BROWSER_PRODUCT } from '@/recons/config/constants';
import { GL_STREAM_INGESTION_LICENSE_ENABLED, useIsFeatureFlagEnabled } from '@/utils/featureFlags';
import { getOrgIdFromStorage } from 'utils/common';
import * as ImportFileStyles from './ImportFile.scss';

const IngestionUI = React.lazy(() => import('ingestion-ui-remote/IngestionUI'));

interface ImportFileProps {
  setIsIngestionDrawerOpen: (value: boolean) => void;
  refreshView?: () => void;
  ingestionTenant: string;
}

const ImportFileDrawer: React.FC<ImportFileProps> = ({ setIsIngestionDrawerOpen, refreshView, ingestionTenant }) => {
  const orgId = useMemo(() => getOrgIdFromStorage(), []);

  const handleIngestionClose = useCallback(
    (action: INGESTION_EXIT_ACTION) => {
      if ([INGESTION_EXIT_ACTION.CLOSE, INGESTION_EXIT_ACTION.SUCCESS].includes(action)) {
        setIsIngestionDrawerOpen(false);
        if (refreshView) {
          refreshView();
        }
      }
    },
    [refreshView, setIsIngestionDrawerOpen],
  );
  const isGlStreamIngestionLicenseEnabled = useIsFeatureFlagEnabled(GL_STREAM_INGESTION_LICENSE_ENABLED);

  return (
    <>
      <Overlay wrapperClass={`${ImportFileStyles['overlay']}`}>
        <></>
      </Overlay>
      <IngestionUI
        ingestionMode='START'
        tenant={ingestionTenant}
        isWorkflowClosable={true}
        unitOrgId={orgId}
        axiosOverrideInstance={AxiosInstance}
        trackingService={{ ...trackEvent }}
        handleClose={handleIngestionClose}
        xAuthzCTProduct={isGlStreamIngestionLicenseEnabled ? DATA_BROWSER_PRODUCT.GL_STREAM : PRODUCT_NAME.GST}
        // adding these since without them, all/templates api call gives - "User is unauthorized" error
        nodeType={NODE_TYPE.ORGANISATION}
        nodeId={orgId}
      />
    </>
  );
};

export default ImportFileDrawer;
