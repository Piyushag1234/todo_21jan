import { AxiosResponse } from 'axios';

// tanstack query
import { useQuery, UseQueryResult, useMutation, UseMutationResult } from '@tanstack/react-query';

// clients
import {
  ApiResponseObject,
  BackFillDataRequest,
  DownloadRequest,
  GenerateRlsTokenResponse,
  PublicCommandControllerApi,
  PublicOneIntegrationCallerControllerApi,
  PublicRlsControllerApi,
  PublicWorkflowControllerApi,
} from '@/clients/one-integration-api';

// AxiosInstance
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';

// base url
const BASE_URL = `${process.env.ONE_INTEGRATION_API}`;

// types
import {
  OneIntegrationAbortTriggerParams,
  OneIntegrationCommandPresignedUrlParams,
  OneIntegrationRequestLevelDownloadParams,
  OneIntegrationTableType,
  OneIntegrationTriggerManualCommandParams,
  OneIntegrationWorkflowStatusParams,
} from './types';

// services
export const OneIntegrationPublicRlsControllerApiService = new PublicRlsControllerApi(
  undefined,
  BASE_URL,
  AxiosInstance,
);

export const OneIntegrationPublicCommandControllerApiService = new PublicCommandControllerApi(
  undefined,
  BASE_URL,
  AxiosInstance,
);

export const OneIntegrationPublicWorkflowControllerApiService = new PublicWorkflowControllerApi(
  undefined,
  BASE_URL,
  AxiosInstance,
);

export const OneIntegrationPublicOneIntegrationCallerControllerApiService = new PublicOneIntegrationCallerControllerApi(
  undefined,
  BASE_URL,
  AxiosInstance,
);

// queries
export const useGetOneIntegrationRlsToken = (
  cookie: string,
  xWorkspaceId: string,
  xCleartaxOrgunit: string,
  tableType: OneIntegrationTableType,
  enabled: boolean,
): UseQueryResult<AxiosResponse<GenerateRlsTokenResponse, any>, unknown> => {
  return useQuery({
    queryKey: ['PublicRlsControllerApi', 'getRLSToken'],
    queryFn: () =>
      OneIntegrationPublicRlsControllerApiService.getRLSToken(cookie, xWorkspaceId, xCleartaxOrgunit, tableType),
    refetchOnWindowFocus: false,
    enabled,
  });
};

export const useGetOneIntegrationCommandPresignedUrl = ({
  cookie,
  xWorkspaceId,
  onSuccess,
  onError,
}: OneIntegrationCommandPresignedUrlParams): UseMutationResult<
  AxiosResponse<string, any>,
  unknown,
  { xErpInstanceId: string; commandId: string },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, commandId }) => {
      return OneIntegrationPublicCommandControllerApiService.getPresignedUrl(
        cookie,
        xWorkspaceId,
        xErpInstanceId,
        commandId,
      );
    },
    onSuccess: (response) => {
      if (response?.status >= 400) {
        onError?.(response);
      } else {
        onSuccess?.(response?.data);
      }
    },
    onError: (error) => {
      onError?.(error);
    },
  });
};

export const useGetOneIntegrationRequestLevelDownload = ({
  cookie,
  xWorkspaceId,
  onSuccess,
  onError,
}: OneIntegrationRequestLevelDownloadParams): UseMutationResult<
  AxiosResponse<string, any>,
  unknown,
  { xErpInstanceId: string; downloadRequest: DownloadRequest },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, downloadRequest }) => {
      return OneIntegrationPublicCommandControllerApiService.getZipFiles(
        cookie,
        xWorkspaceId,
        xErpInstanceId,
        downloadRequest,
      );
    },
    onSuccess: (response) => {
      if (response?.status >= 400) {
        onError?.(response);
      } else {
        onSuccess?.(response?.data);
      }
    },
    onError: (error) => {
      onError?.(error);
    },
  });
};

export const useGetOneIntegrationWorkflowStatus = ({
  cookie,
  xWorkspaceId,
  onSuccess,
  onError,
}: OneIntegrationWorkflowStatusParams): UseMutationResult<
  AxiosResponse<ApiResponseObject, any>,
  unknown,
  { xErpInstanceId: string; taskId: string },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, taskId }) => {
      return OneIntegrationPublicWorkflowControllerApiService.getWorkflowStatus(
        cookie,
        xWorkspaceId,
        xErpInstanceId,
        taskId,
      );
    },
    onSuccess: (response) => {
      if (response?.status >= 400) {
        onError?.(response);
      } else {
        onSuccess?.(response?.data);
      }
    },
  });
};

export const useTriggerManualCommand = ({
  cookie,
  xWorkspaceId,
  xUserId,
  onSuccess,
  onError,
}: OneIntegrationTriggerManualCommandParams): UseMutationResult<
  AxiosResponse<ApiResponseObject, any>,
  unknown,
  { xErpInstanceId: string; commandId: string },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, commandId }) => {
      return OneIntegrationPublicOneIntegrationCallerControllerApiService.triggerManualCommand(
        cookie,
        xErpInstanceId,
        xWorkspaceId,
        xUserId,
        commandId,
      );
    },
    onSuccess: (response) => {
      if (response?.status >= 400) {
        onError?.(response);
      } else {
        onSuccess?.(response?.data);
      }
    },
  });
};

export const useAbortTrigger = ({
  cookie,
  xWorkspaceId,
  onSuccess,
  onError,
}: OneIntegrationAbortTriggerParams): UseMutationResult<
  AxiosResponse<ApiResponseObject, any>,
  unknown,
  { xErpInstanceId: string; requestId: string },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, requestId }) => {
      return OneIntegrationPublicOneIntegrationCallerControllerApiService.discard(
        xErpInstanceId,
        xWorkspaceId,
        cookie,
        requestId,
        true,
      );
    },
    onSuccess: (response) => {
      if (response?.status >= 400) {
        onError?.(response);
      } else {
        onSuccess?.(response?.data);
      }
    },
  });
};

export const useCreateNewActivity = ({
  cookie,
  xWorkspaceId,
  onSuccess,
  onError,
}: OneIntegrationAbortTriggerParams): UseMutationResult<
  AxiosResponse<ApiResponseObject, any>,
  unknown,
  { xErpInstanceId: string; backFillDataRequest: BackFillDataRequest },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, backFillDataRequest }) => {
      return OneIntegrationPublicOneIntegrationCallerControllerApiService.backfill(
        xErpInstanceId,
        xWorkspaceId,
        cookie,
        backFillDataRequest,
        true,
      );
    },
    onSuccess: (response) => {
      if (response?.status >= 400) {
        onError?.(response);
      } else {
        onSuccess?.(response?.data);
      }
    },
  });
};
