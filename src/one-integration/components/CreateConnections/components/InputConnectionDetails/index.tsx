import React, { useCallback, useEffect } from 'react';
// components
import CreateConnectionSideBar from '../CreateConnectionSidebar';
import { Stack, StackDirection, useOpenApiV2 } from '@cleartax/mint';
import InputConnectionFlow from './components/InputConnectionFlow';
import InputConnectionSteps from './components/InputConnectionSteps';
// styles
import * as Styles from './InputConnectionDetails.module.scss';
import { PublicErpControllerService } from 'one-integration/services/OneIntegrationService';
import { getErpConnectionDetails } from 'one-integration/clients/api-wrapper';
import { GetErpConnectionDetailsProps } from 'one-integration/clients/api-wrapper/types';
import { PublicErpConnectionControllerApi } from 'one-integration/clients/one-integration-api-client';
import { useLocationQuery } from '@cleartax/ui-repo';
import get from 'lodash/get';
import {
  CONNECTIONS_DEV_FORM_FIELDS,
  CONNECTIONS_MANDATORY_FORM_FIELDS,
  CONNECTIONS_QA_FORM_FIELDS,
} from './components/ConnectionsForm/contants';
import { useCreateConnectionsContext } from 'one-integration/components/CreateConnections/states';
import { CreateConnectionActionName } from 'one-integration/components/CreateConnections/states/actions';

const InputConnectionDetails: React.FC = () => {
  const { query } = useLocationQuery();
  const xErpInstanceId = get(query, 'erpInstanceId', '') as string;
  const xWorkspaceId = sessionStorage.getItem('workspaceId') || '';

  const { dispatchCreateConnectionState } = useCreateConnectionsContext();

  const onSuccessfulGetErpConnectionDetails = useCallback(
    (response: any) => {
      const { result = {} } = response;

      const defaultInputConnectionFormState = [
        ...Object.values(CONNECTIONS_MANDATORY_FORM_FIELDS),
        ...Object.values(CONNECTIONS_DEV_FORM_FIELDS),
        ...Object.values(CONNECTIONS_QA_FORM_FIELDS),
      ].map((key) => ({
        id: key,
        value: get(result, `${key}`, ''),
      }));

      dispatchCreateConnectionState({
        type: CreateConnectionActionName.UPDATE_ERP_CONNECTION_DETAILS,
        defaultInputConnectionFormState: {
          fieldData: defaultInputConnectionFormState,
        },
      });

      dispatchCreateConnectionState({
        type: CreateConnectionActionName.UPDATE_CREATED_ERP_CONNECTION_DETAILS,
        createdERPConnectionDetails: result,
      });
    },
    [dispatchCreateConnectionState],
  );

  const onFailedGetErpConnectionDetails = useCallback((error: any) => {
    console.log('error', error);
  }, []);

  const { callOpenApi: getErpConnectionDetailsApi } = useOpenApiV2<
    PublicErpConnectionControllerApi,
    string,
    GetErpConnectionDetailsProps
  >(
    PublicErpControllerService,
    getErpConnectionDetails,
    onSuccessfulGetErpConnectionDetails,
    onFailedGetErpConnectionDetails,
  );

  useEffect(() => {
    if (xErpInstanceId && xWorkspaceId) {
      getErpConnectionDetailsApi({ xErpInstanceId, xWorkspaceId });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [xErpInstanceId, xWorkspaceId]);

  return (
    <>
      <CreateConnectionSideBar>
        <Stack direction={StackDirection.TopDown} className={Styles['text-box']}>
          <InputConnectionFlow />
        </Stack>
      </CreateConnectionSideBar>
      <InputConnectionSteps />
    </>
  );
};

export default InputConnectionDetails;
