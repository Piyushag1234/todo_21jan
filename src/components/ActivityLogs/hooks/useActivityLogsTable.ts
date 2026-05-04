import { useCallback, useEffect } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import get from 'lodash/get';

// queries
import {
  useAbortTrigger,
  useCreateNewActivity,
  useGetDbtLogsByCommand,
  useGetOneIntegrationCommandPresignedUrl,
  useGetOneIntegrationRequestLevelDownload,
  useGetOneIntegrationRlsToken,
  useTriggerManualCommand,
} from '@/queries/oneIntegrationController';

// utils
import { getOrgIdFromStorage, getUserIdFromStorage, getWorkspaceIdFromStorage } from '@/utils/common';

// store
import useActivityLogsStore from '@/components/ActivityLogs/store';

// hooks
import { useToast } from 'enterprise-shell-remote/ToastService';
import { useQuery } from '@/shared/hooks/useQuery';

// constants
import {
  ABORT_TRIGGER_ERROR_NOTIFICATION_MESSAGE,
  ABORT_TRIGGER_SUCCESS_NOTIFICATION_MESSAGE,
  CREATE_NEW_ACTIVITY_ERROR_NOTIFICATION_MESSAGE,
  GET_DBT_LOGS_BY_COMMAND_ERROR_NOTIFICATION_MESSAGE,
  GET_DBT_LOGS_BY_COMMAND_NO_CONTENT_NOTIFICATION_MESSAGE,
  GET_PRESIGNED_URL_ERROR_NOTIFICATION_MESSAGE,
  GET_PRESIGNED_URL_NO_CONTENT_NOTIFICATION_MESSAGE,
  TRIGGER_BULK_DOWNLOAD_FAILED_NOTIFICATION_MESSAGE,
  TRIGGER_MANUAL_COMMAND_ERROR_NOTIFICATION_MESSAGE,
  TRIGGER_MANUAL_COMMAND_SUCCESS_NOTIFICATION_MESSAGE,
} from '@/components/ActivityLogs/constants';
import { ActivityLogsTableActionTypes } from '@/components/ActivityLogs/components/ActivityLogsTable/constants';

// config
import { getErrorToastConfig, getSuccessToastConfig, getWarningToastConfig } from '@/config/notificationConfig';

// types
import { GenerateRlsTokenResponse } from '@/clients/one-integration-api';
import { UseActivityLogsTableResponse } from '@/components/ActivityLogs/types';

const useActivityLogsTable = (): UseActivityLogsTableResponse => {
  const { setRlsTokenData, setRemountActivityLogsTable, setIsCreateActivityModalOpen } = useActivityLogsStore();
  const history = useHistory();
  const location = useLocation();
  const { pathname, query } = useQuery();
  const { Toast } = useToast();
  const erpInstanceId = get(query, 'erpInstanceId', '') as string;
  const integrationId = get(query, 'integrationId', '') as string;

  const hadleFetchRlsTokenSuccess = useCallback(
    (data: GenerateRlsTokenResponse) => {
      setRlsTokenData(data);
    },
    [setRlsTokenData],
  );

  const { data: rlsTokenData, isFetching: isFetchingRlsToken } = useGetOneIntegrationRlsToken(
    '',
    getWorkspaceIdFromStorage(),
    getOrgIdFromStorage(),
    ['ONE_INTEGRATION_REQUEST'] as any,
    true,
  );

  const { mutate: getPresignedUrl } = useGetOneIntegrationCommandPresignedUrl({
    cookie: '',
    xWorkspaceId: getWorkspaceIdFromStorage(),
    onSuccess: (data) => {
      if (data?.status === 200 && data?.result?.status === 'NO_CONTENT') {
        Toast.add(getWarningToastConfig(GET_PRESIGNED_URL_NO_CONTENT_NOTIFICATION_MESSAGE));
      }
      if (data?.status === 200 && data?.result?.status === 'OK') {
        window.open(data?.result?.payload, '_blank');
      }
    },
    onError: () => {
      Toast.add(getErrorToastConfig(GET_PRESIGNED_URL_ERROR_NOTIFICATION_MESSAGE));
    },
  });

  const { mutate: getRequestLevelDownload } = useGetOneIntegrationRequestLevelDownload({
    cookie: '',
    xWorkspaceId: getWorkspaceIdFromStorage(),
    onSuccess: (data) => {
      if (data?.status === 'FAILED') {
        Toast.add(
          getErrorToastConfig({
            ...TRIGGER_BULK_DOWNLOAD_FAILED_NOTIFICATION_MESSAGE,
            description: data?.errorMsg || '',
          }),
        );
      }
    },
  });

  const { mutate: triggerManualCommand } = useTriggerManualCommand({
    cookie: '',
    xWorkspaceId: getWorkspaceIdFromStorage(),
    xUserId: getUserIdFromStorage(),
    onSuccess: () => {
      Toast.add(getSuccessToastConfig(TRIGGER_MANUAL_COMMAND_SUCCESS_NOTIFICATION_MESSAGE));
    },
    onError: () => {
      Toast.add(getErrorToastConfig(TRIGGER_MANUAL_COMMAND_ERROR_NOTIFICATION_MESSAGE));
    },
  });

  const { mutate: abortTrigger } = useAbortTrigger({
    cookie: '',
    xWorkspaceId: getWorkspaceIdFromStorage(),
    onSuccess: () => {
      Toast.add(getSuccessToastConfig(ABORT_TRIGGER_SUCCESS_NOTIFICATION_MESSAGE));
    },
    onError: () => {
      Toast.add(getErrorToastConfig(ABORT_TRIGGER_ERROR_NOTIFICATION_MESSAGE));
    },
  });

  const { mutate: createNewActivity } = useCreateNewActivity({
    cookie: '',
    xWorkspaceId: getWorkspaceIdFromStorage(),
    onSuccess: () => {
      setRemountActivityLogsTable();
      Toast.add(getSuccessToastConfig({ message: 'Activity created successfully', description: 'Your activity has been created.' }));
    },
    onError: ({ response }) => {
      if (response?.data?.message === 'ERROR' && response?.status === 406) {
        const errorMessage = response?.data?.error?.message || response?.data?.result || CREATE_NEW_ACTIVITY_ERROR_NOTIFICATION_MESSAGE.description;
        Toast.add(
          getErrorToastConfig({
            ...CREATE_NEW_ACTIVITY_ERROR_NOTIFICATION_MESSAGE,
            description: errorMessage,
          }),
        );
      } else {
        Toast.add(getErrorToastConfig(CREATE_NEW_ACTIVITY_ERROR_NOTIFICATION_MESSAGE));
      }
    },
  });

  const { mutate: getDbtLogsByCommand } = useGetDbtLogsByCommand({
    cookie: '',
    xWorkspaceId: getWorkspaceIdFromStorage(),
    xUserId: getUserIdFromStorage(),
    onSuccess: (data) => {
      if (data?.status === 200) {
        if (!data?.result) {
          Toast.add(getWarningToastConfig(GET_DBT_LOGS_BY_COMMAND_NO_CONTENT_NOTIFICATION_MESSAGE));
        } else {
          window.open(data?.result, '_blank');
        }
      }
    },
    onError: () => {
      Toast.add(getErrorToastConfig(GET_DBT_LOGS_BY_COMMAND_ERROR_NOTIFICATION_MESSAGE));
    },
  });

  const handleCellClick = useCallback(
    (actionType: string, info: any) => {
      if (actionType === ActivityLogsTableActionTypes.DOWNLOAD_DATA_ZIP) {
        if (info?.row?.subRows?.length === 0) {
          getPresignedUrl({
            xErpInstanceId: erpInstanceId,
            xIntegrationId: integrationId,
            commandId: String(info?.row?.original?.childId),
          });
        } else {
          getRequestLevelDownload({
            xErpInstanceId: erpInstanceId,
            xIntegrationId: integrationId,
            downloadRequest: {
              dslFilters: [],
              requestIds: [info?.row?.original?.id],
            },
          });
        }
      }
      if (actionType === ActivityLogsTableActionTypes.TRIGGER_MANUAL_RUN) {
        triggerManualCommand({
          xErpInstanceId: erpInstanceId,
          xIntegrationId: integrationId,
          commandId:
            info?.row?.subRows?.length === 0 ? String(info?.row?.original?.childId) : String(info?.row?.original?.id),
        });
      }
      if (actionType === ActivityLogsTableActionTypes.ABORT_TRIGGER) {
        abortTrigger({
          xErpInstanceId: erpInstanceId,
          xIntegrationId: integrationId,
          requestId:
            info?.row?.subRows?.length === 0 ? String(info?.row?.original?.childId) : String(info?.row?.original?.id),
        });
      }
      if (actionType === ActivityLogsTableActionTypes.GET_DBT_LOGS_BY_COMMAND) {
        getDbtLogsByCommand({
          xErpInstanceId: erpInstanceId,
          xIntegrationId: integrationId,
          commandId:
            info?.row?.subRows?.length === 0 ? String(info?.row?.original?.childId) : String(info?.row?.original?.id),
        });
      }
    },
    [getPresignedUrl, erpInstanceId, integrationId, getRequestLevelDownload, triggerManualCommand, abortTrigger, getDbtLogsByCommand],
  );

  const handleCreateActivity = () => {
    setIsCreateActivityModalOpen(true);
  };

  const handleCloseCreateActivityModal = () => {
    setIsCreateActivityModalOpen(false);
  };

  const handleBackButtonClick = () => {
    const params = new URLSearchParams(location.search);
    params.delete('actionType');
    params.delete('erpInstanceId');
    params.delete('integrationId');
    history.push({
      pathname: pathname,
      search: params.toString(),
    });
  };

  useEffect(() => {
    if (rlsTokenData) {
      hadleFetchRlsTokenSuccess(rlsTokenData?.data as GenerateRlsTokenResponse);
    }
  }, [hadleFetchRlsTokenSuccess, rlsTokenData]);

  return {
    models: {
      isFetchingRlsToken,
      rlsTokenData,
    },
    actions: {
      getPresignedUrl,
      getRequestLevelDownload,
      triggerManualCommand,
      abortTrigger,
      createNewActivity,
      handleCreateActivity,
      handleCloseCreateActivityModal,
      handleBackButtonClick,
      handleCellClick,
      getDbtLogsByCommand,
    },
  };
};

export default useActivityLogsTable;
