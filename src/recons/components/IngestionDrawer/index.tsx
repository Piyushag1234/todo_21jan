import React, { useCallback, useEffect } from 'react';

//utis
import * as trackEvent from 'enterprise-shell-remote/Track';
import AxiosInstance, { setHeader, removeHeader } from 'enterprise-shell-remote/AxiosInstance';

//constants and types
import { INGESTION_EXIT_ACTION } from './constants';
import { IngestionDrawerProps } from './types';

//components
const IngestionUI = React.lazy(() => import('ingestion-ui-remote/IngestionUI'));

const IngestionDrawer: React.FC<
  IngestionDrawerProps & { onIngestionStatusSuccess?: (status: INGESTION_EXIT_ACTION) => void }
> = ({
  setIsIngestionDrawerOpen,
  ingestionTenant,
  orgId,
  externalNodeId,
  externalNodeType,
  product,
  multiGstin,
  ingestionAxiosHeader,
  returnPeriodStart,
  returnPeriodEnd,
  onIngestionStatusSuccess,
}) => {
  const handleIngestionClose = useCallback(
    (action: INGESTION_EXIT_ACTION) => {
      if ([INGESTION_EXIT_ACTION.CLOSE, INGESTION_EXIT_ACTION.SUCCESS].includes(action)) {
        setIsIngestionDrawerOpen(false);
        if (onIngestionStatusSuccess) {
          onIngestionStatusSuccess(action);
        }
      }
    },
    [setIsIngestionDrawerOpen, onIngestionStatusSuccess],
  );

  /**
   * "ingestionAxiosHeader" we are using in IngestionUi that required for BE
   * setting custom header in axios header that require in ingestion call like "presigned purchase call"
   */
  useEffect(() => {
    if (ingestionAxiosHeader) {
      Object.keys(ingestionAxiosHeader).forEach((key) => {
        setHeader(key, ingestionAxiosHeader[key]);
      });
    }
    return () => {
      if (ingestionAxiosHeader) {
        Object.keys(ingestionAxiosHeader).forEach((key) => {
          removeHeader(key, ingestionAxiosHeader[key]);
        });
      }
    };
  }, []);

  return (
    <IngestionUI
      ingestionMode='START'
      areDetailsEditable={false}
      tenant={ingestionTenant}
      isWorkflowClosable={true}
      unitOrgId={orgId}
      axiosOverrideInstance={AxiosInstance}
      trackingService={{ ...trackEvent }}
      handleClose={handleIngestionClose}
      xAuthzCTProduct={product}
      nodeId={externalNodeId}
      nodeType={externalNodeType}
      multiGstin={multiGstin}
      returnPeriodStart={returnPeriodStart}
      returnPeriodEnd={returnPeriodEnd}
    />
  );
};

export default IngestionDrawer;
