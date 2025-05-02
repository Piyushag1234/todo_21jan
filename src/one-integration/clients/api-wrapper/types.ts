import {
  CreateErpConfigRequest,
  OneIntegrationCallerEnqueueRequest,
  SchedulerRequest,
} from 'one-integration/clients/one-integration-api-client';

export type CodeManagerParams = {
  xErpInstanceId: string;
  xWorkspaceId: string;
};

export type CodeManagerUploadParams = CodeManagerParams & {
  file: any;
};
export interface GetPublicErpCommandsRequestProps {
  xWorkspaceId: string;
  xErpInstanceId: string;
}

export interface GetErpCommandsOutputRequestProps {
  xWorkspaceId: string;
  xErpInstanceId: string;
  xCommandId: string;
}

export interface CreateErpConnectionProps {
  xWorkspaceId: string;
  xErpInstanceId?: string;
  data: any;
}

export enum ErpType {
  SAP = 'SAP',
  MICROSOFT = 'MICROSOFT',
}
export enum ErpSubType {
  SAP_ECC = 'SAP_ECC',
  SAP_HANA = 'SAP_HANA',
}
export interface GetErpContentRequestProps {
  xWorkspaceId: string;
  erpType: ErpType;
  erpSubType: ErpSubType;
}

export interface GetErpConnectionDetailsProps {
  xWorkspaceId: string;
  xErpInstanceId: string;
}

export interface UpdateCallerEnqueueProps {
  xWorkspaceId: string;
  xErpInstanceId: string;
  data: OneIntegrationCallerEnqueueRequest;
}

export interface GetCallerEnqueueStatusProps {
  xWorkspaceId: string;
  xErpInstanceId: string;
  xRequestId: string;
}

export interface GetOffsetListProps {
  xWorkspaceId: string;
  xErpInstanceId: string;
}

export interface GetSuggestedOffsetProps {
  xWorkspaceId: string;
  xErpInstanceId: string;
}

export interface UpdateSchedulerProps {
  xWorkspaceId: string;
  xErpInstanceId: string;
  data: SchedulerRequest;
}

export interface GetERPQueryConfigProps {
  xWorkspaceId: string;
  xErpInstanceId: string;
}

export interface UpdateERPQueryConfigProps {
  xWorkspaceId: string;
  xErpInstanceId: string;
  data: CreateErpConfigRequest;
}
