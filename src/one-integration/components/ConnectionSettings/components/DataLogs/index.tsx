import React, { useCallback, useEffect, useMemo } from 'react';
import get from 'lodash/get';
// components
import { MaxTable, PageLayoutHeaders, Stack, StackDirection, useOpenApiV2 } from '@cleartax/mint';
// config
import { getDataLogsTableConfig } from './columnConfig';
// services
import { PublicCommandControllerService } from 'one-integration/services/OneIntegrationService';
import { getErpCommandsOutput, getPublicErpCommands } from 'one-integration/clients/api-wrapper';
import { PublicCommandControllerApi } from 'one-integration/clients/one-integration-api-client';
// types
import {
  GetErpCommandsOutputRequestProps,
  GetPublicErpCommandsRequestProps,
} from 'one-integration/clients/api-wrapper/types';
// hooks
import { useQuery } from 'one-integration/hooks/useQuery';
import { useToast } from 'enterprise-shell-remote/ToastService';
import { usePolling } from 'one-integration/hooks/usePolling';
// utils
import { getErrorToastConfig, getSuccessToastConfig } from 'one-integration/utils/toast/toastConfig';
// types
import { OutputFileProps, TableRowData } from './types';
// styles
import * as Styles from './DataLogs.module.scss';

export const DataLogs: React.FC = () => {
  const [tableData, setTableData] = React.useState<TableRowData[]>([]);
  const [selectedCommandOutputFiles, setSelectedCommandOutputFiles] = React.useState<Array<OutputFileProps>>([]);
  const { query } = useQuery();
  const workspaceId = sessionStorage.getItem('workspaceId') || (get(query, 'workspaceId', '') as string);
  const erpInstanceId = get(query, 'erpInstanceId', '') as string;
  const { Toast } = useToast();
  const { startPolling, stopPolling } = usePolling(10000);

  const onSuccess = useCallback(
    (msg: string) => {
      Toast.add(getSuccessToastConfig(msg));
    },
    [Toast],
  );

  const onError = useCallback(
    (msg: string) => {
      Toast.add(getErrorToastConfig(msg));
    },
    [Toast],
  );

  const onSuccessFullFetchErpCommands = useCallback((data: any) => {
    setTableData(get(data, 'result', []));
  }, []);

  const { callOpenApi: getPublicCommands } = useOpenApiV2<
    PublicCommandControllerApi,
    string,
    GetPublicErpCommandsRequestProps
  >(PublicCommandControllerService, getPublicErpCommands, onSuccessFullFetchErpCommands);

  const onSuccessFullFetchErpCommandsOutput = useCallback((data: any) => {
    setSelectedCommandOutputFiles(get(data, 'result', []));
  }, []);

  const { callOpenApi: getOutputFiles } = useOpenApiV2<
    PublicCommandControllerApi,
    string,
    GetErpCommandsOutputRequestProps
  >(PublicCommandControllerService, getErpCommandsOutput, onSuccessFullFetchErpCommandsOutput);

  const handleListDownload = (commandId: string) => {
    getOutputFiles({
      xWorkspaceId: workspaceId,
      xErpInstanceId: erpInstanceId,
      xCommandId: commandId,
    });
  };

  const handleDownload = async (url: string) => {
    try {
      const response = await fetch(url, {
        method: 'GET',
      });
      const blob = await response.blob();

      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;

      // Manually set the filename
      const urlObject = new URL(url);
      const pathname = urlObject.pathname;
      const filename = pathname.split('/').pop();

      if (filename) {
        link.download = filename;
      }

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.log(error);
    }
  };

  const copyText = (value: string) => {
    if (navigator?.clipboard) {
      try {
        navigator.clipboard?.writeText(value);
        onSuccess('Copied to clipboard');
      } catch (error) {
        onError('Failed to copy to clipboard');
      }
    } else {
      onError('Clipboard not supported');
    }
  };

  const tableColumnConfig = useMemo(
    () =>
      getDataLogsTableConfig({
        handleListDownload,
        listOfFiles: selectedCommandOutputFiles,
        handleDownload,
        copyText,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedCommandOutputFiles],
  );

  useEffect(() => {
    if (erpInstanceId) {
      getPublicCommands({
        xWorkspaceId: workspaceId,
        xErpInstanceId: erpInstanceId,
      });
      startPolling(() => {
        getPublicCommands({
          xWorkspaceId: workspaceId,
          xErpInstanceId: erpInstanceId,
        });
      });
    }
    return () => {
      stopPolling();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [erpInstanceId, workspaceId]);
  return (
    <div className={Styles['container']}>
      <Stack direction={StackDirection.TopDown} className={Styles['settings-content-container']}>
        <PageLayoutHeaders
          headerProps={{
            heading: { text: 'Activity Logs' },
            subHeading: 'Log of all activities, including extracted data and incremental Tax GL reconciliations',
          }}
        />
        <MaxTable
          columns={tableColumnConfig}
          data={tableData}
          configuration={{
            scroll: { x: '100%' },
            className: Styles['connections-list-table'],
            rowKey: 'erpInstanceId',
          }}
        />
      </Stack>
    </div>
  );
};

export default DataLogs;
