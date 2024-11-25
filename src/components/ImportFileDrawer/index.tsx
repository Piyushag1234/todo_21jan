import React, { useCallback, useMemo } from 'react';

import * as trackEvent from 'enterprise-shell-remote/Track';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { Overlay } from '@cleartax/mint';
import { INGESTION_EXIT_ACTION, NODE_TYPE, PRODUCT_NAME } from './contants';

import * as ImportFileStyles from './ImportFile.scss';
import { getOrgIdFromStorage } from 'utils/common';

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
        xAuthzCTProduct={PRODUCT_NAME.GST}
        // adding these since without them, all/templates api call gives - "User is unauthorized" error
        nodeType={NODE_TYPE.ORGANISATION}
        nodeId={orgId}
      />
    </>
  );
};

export default ImportFileDrawer;
