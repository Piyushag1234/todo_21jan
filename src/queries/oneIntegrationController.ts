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
} from '@/clients/one-integration-api';

// AxiosInstance
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';

// base url
const BASE_URL = `${process.env.ONE_INTEGRATION_API}`;

// helper: build an axios-options object injecting the x-integration-id header when provided
const withIntegrationHeader = (xIntegrationId?: string) =>
  xIntegrationId ? { headers: { 'x-integration-id': xIntegrationId } } : undefined;

// types
import {
  OneIntegrationAbortTriggerParams,
  OneIntegrationCommandPresignedUrlParams,
  OneIntegrationCreateNewActivityParams,
  OneIntegrationDbtLogsByCommandParams,
  OneIntegrationRequestLevelDownloadParams,
  OneIntegrationTableType,
  OneIntegrationTriggerManualCommandParams,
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
  { xErpInstanceId: string; xIntegrationId?: string; commandId: string },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, xIntegrationId, commandId }) => {
      return OneIntegrationPublicCommandControllerApiService.getPresignedUrl(
        cookie,
        xWorkspaceId,
        xErpInstanceId,
        commandId,
        withIntegrationHeader(xIntegrationId),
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
  { xErpInstanceId: string; xIntegrationId?: string; downloadRequest: DownloadRequest },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, xIntegrationId, downloadRequest }) => {
      return OneIntegrationPublicCommandControllerApiService.getZipFiles(
        cookie,
        xWorkspaceId,
        xErpInstanceId,
        downloadRequest,
        withIntegrationHeader(xIntegrationId),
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

export const useTriggerManualCommand = ({
  cookie,
  xWorkspaceId,
  xUserId,
  onSuccess,
  onError,
}: OneIntegrationTriggerManualCommandParams): UseMutationResult<
  AxiosResponse<ApiResponseObject, any>,
  unknown,
  { xErpInstanceId: string; xIntegrationId?: string; commandId: string },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, xIntegrationId, commandId }) => {
      return OneIntegrationPublicOneIntegrationCallerControllerApiService.triggerManualCommand(
        cookie,
        xErpInstanceId,
        xWorkspaceId,
        xUserId,
        commandId,
        withIntegrationHeader(xIntegrationId),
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
  { xErpInstanceId: string; xIntegrationId?: string; requestId: string },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, xIntegrationId, requestId }) => {
      return OneIntegrationPublicOneIntegrationCallerControllerApiService.discard(
        xErpInstanceId,
        xWorkspaceId,
        cookie,
        requestId,
        true,
        withIntegrationHeader(xIntegrationId),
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
}: OneIntegrationCreateNewActivityParams): UseMutationResult<
  AxiosResponse<ApiResponseObject, any>,
  unknown,
  { xErpInstanceId: string; xIntegrationId?: string; backFillDataRequest: BackFillDataRequest },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, xIntegrationId, backFillDataRequest }) => {
      return OneIntegrationPublicOneIntegrationCallerControllerApiService.backfill(
        xErpInstanceId,
        xWorkspaceId,
        cookie,
        backFillDataRequest,
        withIntegrationHeader(xIntegrationId),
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

export const useGetDbtLogsByCommand = ({
  cookie,
  xWorkspaceId,
  xUserId,
  onSuccess,
  onError,
}: OneIntegrationDbtLogsByCommandParams): UseMutationResult<
  AxiosResponse<ApiResponseObject, any>,
  unknown,
  { xErpInstanceId: string; xIntegrationId?: string; commandId: string },
  unknown
> => {
  return useMutation({
    mutationFn: async ({ xErpInstanceId, xIntegrationId, commandId }) => {
      return OneIntegrationPublicCommandControllerApiService.getDbtLogsByCommand(
        cookie,
        xErpInstanceId,
        xWorkspaceId,
        xUserId,
        commandId,
        withIntegrationHeader(xIntegrationId),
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
