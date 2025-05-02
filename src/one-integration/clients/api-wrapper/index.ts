import { AxiosPromise } from 'axios';
import { PublicCodeManagerControllerService } from 'one-integration/services/OneIntegrationAPIService';
import {
  CodeManagerParams,
  CodeManagerUploadParams,
  CreateErpConnectionProps,
  GetCallerEnqueueStatusProps,
  GetERPQueryConfigProps,
  GetErpConnectionDetailsProps,
  GetErpContentRequestProps,
  GetOffsetListProps,
  GetSuggestedOffsetProps,
  UpdateCallerEnqueueProps,
  UpdateERPQueryConfigProps,
  UpdateSchedulerProps,
} from './types';
import {
  PublicCommandControllerService,
  PublicErpContentControllerService,
  PublicErpControllerService,
  PublicErpQueryConfigControllerService,
  PublicOneIntegrationCallerControllerService,
  PublicSchedulerControllerService,
} from 'one-integration/services/OneIntegrationService';
import { GetErpCommandsOutputRequestProps, GetPublicErpCommandsRequestProps } from './types';
import { ApiResponseObject } from 'one-integration/clients/one-integration-api-client';

export const downloadCode = (params: CodeManagerParams): AxiosPromise => {
  return PublicCodeManagerControllerService.downloadCode(document.cookie, params.xErpInstanceId, params.xWorkspaceId);
};

export const uploadCode = (params: CodeManagerUploadParams): AxiosPromise => {
  return PublicCodeManagerControllerService.uploadCode(
    document.cookie,
    params.xErpInstanceId,
    params.xWorkspaceId,
    params.file,
  );
};

export const getPublicErpCommands = ({ xWorkspaceId, xErpInstanceId }: GetPublicErpCommandsRequestProps) => {
  return PublicCommandControllerService.getCommands('', xWorkspaceId, xErpInstanceId);
};

export const getErpCommandsOutput = ({
  xWorkspaceId,
  xErpInstanceId,
  xCommandId,
}: GetErpCommandsOutputRequestProps) => {
  return PublicCommandControllerService.getCommandOutput('', xWorkspaceId, xErpInstanceId, xCommandId);
};

export const createErpConnections = ({ xWorkspaceId, data }: CreateErpConnectionProps): AxiosPromise => {
  return PublicErpControllerService.create('', xWorkspaceId, data);
};

export const updateErpConnections = ({
  xWorkspaceId,
  xErpInstanceId = '',
  data,
}: CreateErpConnectionProps): AxiosPromise => {
  return PublicErpControllerService.update('', xWorkspaceId, xErpInstanceId, data);
};

export const getErpContent = ({ xWorkspaceId, erpType, erpSubType }: GetErpContentRequestProps): AxiosPromise => {
  return PublicErpContentControllerService.get('', xWorkspaceId, erpType, erpSubType);
};

export const getErpConnectionDetails = ({
  xErpInstanceId,
  xWorkspaceId,
}: GetErpConnectionDetailsProps): AxiosPromise => {
  return PublicErpControllerService.getFromErpInstanceId('', xWorkspaceId, xErpInstanceId);
};

export const updateCallerEnqueue = ({
  xWorkspaceId,
  xErpInstanceId,
  data,
}: UpdateCallerEnqueueProps): AxiosPromise<ApiResponseObject> => {
  return PublicOneIntegrationCallerControllerService.enqueue('', xWorkspaceId, xErpInstanceId, data);
};

export const getCallerEnqueueStatus = ({
  xWorkspaceId,
  xErpInstanceId,
  xRequestId,
}: GetCallerEnqueueStatusProps): AxiosPromise<ApiResponseObject> => {
  return PublicOneIntegrationCallerControllerService.enqueueStatus('', xWorkspaceId, xErpInstanceId, xRequestId);
};

export const getOffsetList = ({
  xWorkspaceId,
  xErpInstanceId,
}: GetOffsetListProps): AxiosPromise<ApiResponseObject> => {
  return PublicSchedulerControllerService.offset('', xWorkspaceId, xErpInstanceId);
};

export const getSuggestedOffset = ({
  xWorkspaceId,
  xErpInstanceId,
}: GetSuggestedOffsetProps): AxiosPromise<ApiResponseObject> => {
  return PublicSchedulerControllerService.suggestedOffset('', xWorkspaceId, xErpInstanceId);
};

export const updateSchedulerDetails = ({
  xWorkspaceId,
  xErpInstanceId,
  data,
}: UpdateSchedulerProps): AxiosPromise<ApiResponseObject> => {
  return PublicSchedulerControllerService.setupScheduler('', xWorkspaceId, xErpInstanceId, data);
};

export const getERPQueryConfig = ({ xWorkspaceId, xErpInstanceId }: GetERPQueryConfigProps): AxiosPromise => {
  return PublicErpQueryConfigControllerService.getErpConfig('', xWorkspaceId, xErpInstanceId);
};

export const updateERPQueryConfig = ({
  xWorkspaceId,
  xErpInstanceId,
  data,
}: UpdateERPQueryConfigProps): AxiosPromise => {
  return PublicErpQueryConfigControllerService.updateErpConfig('', xWorkspaceId, xErpInstanceId, data);
};
