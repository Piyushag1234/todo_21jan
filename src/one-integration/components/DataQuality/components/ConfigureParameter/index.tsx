import React, { useCallback, useEffect, useState } from 'react';
import get from 'lodash/get';

// components
import { CodeSquareIcon, DataQualityIcon, DataflowHorizontalIcon, FileSquareRoundedIcon } from '@cleartax/icons';
import {
  If,
  Text,
  PageLayoutHeaders,
  Spinner,
  SpinnerSize,
  Stack,
  StackDirection,
  Unless,
  Tabs,
  TabPane,
  Label,
  useOpenApiV2,
  Button,
} from '@cleartax/mint';
import DqReportContainer from './components/DqReportContainer';
import QueryConfig from './components/QueryConfig';
import SeedFileDownload from './components/SeedFileDownload';

// services
import { PublicOneIntegrationCallerControllerService } from 'one-integration/services/OneIntegrationService';
import { getCallerEnqueueStatus } from 'one-integration/clients/api-wrapper';

// hooks
import { useLocationQuery, usePolling } from '@cleartax/ui-repo';

// states
import { useDataQualityContext } from 'one-integration/components/DataQuality/states';

// constants
import { ConfigureParameterHeaderProps } from './constants';
import { DataQualityStepEnum } from '../DataQualityFlow/constants';
import { ConnectionStatus } from 'one-integration/components/ConnectionSettings/components/DataLogs/constants';

// types
import {
  ApiResponseObject,
  PublicOneIntegrationCallerControllerApi,
} from 'one-integration/clients/one-integration-api-client';
import { GetCallerEnqueueStatusProps } from 'one-integration/clients/api-wrapper/types';

// styles
import * as Styles from './ConfigureParameter.module.scss';

const CustomHeader: React.FC<{ headerIcon?: JSX.Element; title: string }> = ({ headerIcon, title }) => {
  return (
    <Stack className={Styles['header-section']}>
      {headerIcon}
      <Label size='md' text={title} />
    </Stack>
  );
};

const ConfigureParameter: React.FC = () => {
  const [dqReports, setDqReports] = useState([]);
  const [isPollingInProgress, setIsPollingInProgress] = useState(false);
  const { startPolling, stopPolling } = usePolling(10000);

  const {
    dataQualityState: { enqueueStatusRequestId },
    onError,
    historyPushCb,
    xErpInstanceId,
    xWorkspaceId,
  } = useDataQualityContext();

  const { query } = useLocationQuery();
  const xRequestId = enqueueStatusRequestId || (get(query, 'requestId', '') as string);

  const onSuccessFullFetchErpCommandsOutput = useCallback(
    (res: any) => {
      const { result = [] } = res;
      const isCompleted = get(result, 'status', '') === ConnectionStatus.COMPLETED;
      if (isCompleted) {
        const dqReportData = get(result, 'outputs', []);
        setDqReports(dqReportData);
        stopPolling();
        setIsPollingInProgress(false);
      }
    },
    [stopPolling],
  );

  const onFailureFetchErpCommandsOutput = useCallback(() => {
    onError('Failed to fetch output files');
    stopPolling();
    setIsPollingInProgress(false);
  }, [onError, stopPolling]);

  const { callOpenApi: getOutputFiles } = useOpenApiV2<
    PublicOneIntegrationCallerControllerApi,
    ApiResponseObject,
    GetCallerEnqueueStatusProps
  >(
    PublicOneIntegrationCallerControllerService,
    getCallerEnqueueStatus,
    onSuccessFullFetchErpCommandsOutput,
    onFailureFetchErpCommandsOutput,
  );

  const fetchOutputFiles = useCallback(() => {
    setIsPollingInProgress(true);
    getOutputFiles({ xWorkspaceId, xErpInstanceId, xRequestId });
    startPolling(() => {
      getOutputFiles({ xWorkspaceId, xErpInstanceId, xRequestId });
    });
  }, [getOutputFiles, startPolling, xRequestId, xErpInstanceId, xWorkspaceId]);

  useEffect(() => {
    fetchOutputFiles();
  }, [fetchOutputFiles]);

  const onClickStartTesting = () => {
    historyPushCb({
      query: {
        step: `${DataQualityStepEnum.SET_UP_SCHEDULER}`,
      },
    });
  };

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-container']}>
      <PageLayoutHeaders headerProps={ConfigureParameterHeaderProps} />
      <Stack direction={StackDirection.TopDown} className={Styles['form-box']}>
        <If condition={isPollingInProgress}>
          <Stack direction={StackDirection.TopDown} className={Styles['full-page-loader']}>
            <Spinner size={SpinnerSize.LARGE} />
            <Text className={Styles['loading-text']}>Preparing your quality report</Text>
          </Stack>
        </If>
        <Unless condition={isPollingInProgress}>
          <Tabs variant='boxed'>
            <TabPane
              tabId={1}
              tab={<CustomHeader headerIcon={<DataQualityIcon width='1rem' height='1rem' />} title='Data Quality' />}
            >
              <DqReportContainer dqReportData={dqReports} />
            </TabPane>
            <TabPane
              tabId={2}
              tab={
                <CustomHeader
                  headerIcon={<DataflowHorizontalIcon width='1rem' height='1rem' />}
                  title='Configurations'
                />
              }
            >
              <SeedFileDownload />
            </TabPane>
            <TabPane
              tabId={3}
              tab={
                <CustomHeader headerIcon={<FileSquareRoundedIcon width='1rem' height='1rem' />} title='Query Config' />
              }
            >
              <QueryConfig />
            </TabPane>
            <TabPane
              tabId={4}
              tab={<CustomHeader headerIcon={<CodeSquareIcon width='1rem' height='1rem' />} title='Code View' />}
              disabled
            />
          </Tabs>
        </Unless>
      </Stack>
      <Stack className={Styles['footer-button-container']}>
        <Button
          hierarchy='filled-primary'
          onClick={onClickStartTesting}
          disabled={!dqReports.length || isPollingInProgress}
          className={Styles['action-button']}
        >
          Start Testing
        </Button>
      </Stack>
    </Stack>
  );
};

export default ConfigureParameter;
