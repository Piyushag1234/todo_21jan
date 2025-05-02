import React, { useCallback, useEffect, useState } from 'react';
import get from 'lodash/get';

// components
import {
  Image,
  Label,
  PageLayoutHeaders,
  Spinner,
  Stack,
  StackDirection,
  Text,
  useOpenApiV2,
  If,
  Unless,
  Button,
} from '@cleartax/mint';
import { GreenCheckCircleIcon } from '@cleartax/icons';

//services
import { PublicErpConnectionControllerApi } from 'one-integration/clients/one-integration-api-client';
import { PublicErpControllerService } from 'one-integration/services/OneIntegrationService';
import { getErpConnectionDetails } from 'one-integration/clients/api-wrapper';

// hooks
import { useLocationQuery, usePolling } from '@cleartax/ui-repo';
import useToastMessage from 'one-integration/hooks/useToastMessage';

// states
import { useCreateConnectionsContext } from 'one-integration/components/CreateConnections/states';

// constants
import { APP_LOGO_URL, SAP_LOGO_URL } from 'one-integration/constants/urls';
import { DataQualityStepEnum } from 'one-integration/components/DataQuality/components/DataQualityFlow/constants';

//types
import { GetErpConnectionDetailsProps } from 'one-integration/clients/api-wrapper/types';

// styles
import * as Styles from './ValidateConnection.module.scss';

const ValidateConnection: React.FC = () => {
  const [isConnectionSuccessFul, setIsConnectionSuccessFul] = useState(false);
  const {
    createConnectionState: { createdERPConnectionDetails },
  } = useCreateConnectionsContext();
  const { startPolling, stopPolling } = usePolling(1000);
  const { onError } = useToastMessage();

  const { query, newQuery, route } = useLocationQuery();

  const xWorkspaceId = sessionStorage.getItem('workspaceId') || '';

  const onSuccessfulGetErpConnectionDetails = useCallback(
    (response: any) => {
      const { result = {} } = response;
      if (get(result, 'pingConnectionEstablished', false)) {
        stopPolling();
        setIsConnectionSuccessFul(true);
      }
    },
    [stopPolling],
  );

  const onFailedGetErpConnectionDetails = useCallback(() => {
    onError('Failed to fetch connection details');
  }, [onError]);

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

  const proceedToDataQuality = () => {
    route({
      newpathname: '/one-integration/data-quality',
      query: newQuery({ step: `${DataQualityStepEnum.CHECK_DATA_QUALITY}` }),
    });
  };

  useEffect(() => {
    const xErpInstanceId =
      get(createdERPConnectionDetails, 'erpInstanceId', '') || (get(query, 'erpInstanceId', '') as string);

    if (xErpInstanceId && xWorkspaceId) {
      startPolling(() => getErpConnectionDetailsApi({ xErpInstanceId, xWorkspaceId }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [createdERPConnectionDetails, xWorkspaceId]);
  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-container']}>
      <PageLayoutHeaders
        headerProps={{
          heading: {
            text: 'Validate Connection',
          },
        }}
      />
      <Stack direction={StackDirection.TopDown} className={Styles['logo-container']}>
        <Stack className={Styles['connection-loader-box']}>
          <Image imgSrc={SAP_LOGO_URL} alt='SAP Logo' className={Styles['sap-logo']} />
          <hr className={Styles['divider']} />
          <If condition={isConnectionSuccessFul}>
            <GreenCheckCircleIcon width='3rem' height='3rem' />
          </If>
          <Unless condition={isConnectionSuccessFul}>
            <Spinner />
          </Unless>
          <hr className={Styles['divider']} />
          <Image imgSrc={APP_LOGO_URL} alt='SAP Logo' className={Styles['app-logo']} />
        </Stack>
        <Stack direction={StackDirection.TopDown} className={Styles['text-container']}>
          <Text className={Styles['title-text']}>
            <If condition={isConnectionSuccessFul}>Connection Successful</If>
            <Unless condition={isConnectionSuccessFul}>Connecting Pending...</Unless>
          </Text>
          <Label
            size='lg'
            text={'connection established between QA environment of ERP and sandbox environment of of Clear'}
          />
          <Stack className={Styles['banner-text']}>
            <Label
              size='md'
              weight='semibold'
              text={'🧑🏻‍💻 All set! We are moving you to the test environment'}
              className={Styles['gray-500-text']}
            />
            <Label size='sm' text={'Sit back and relax'} className={Styles['gray-500-text']} />
          </Stack>
        </Stack>
      </Stack>
      <Stack className={Styles['action-button-container']}>
        <Button hierarchy='outlined-primary' className={Styles['action-button']} onClick={proceedToDataQuality}>
          Next
        </Button>
      </Stack>
    </Stack>
  );
};

export default ValidateConnection;
