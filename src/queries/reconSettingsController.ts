import { AxiosResponse } from 'axios';

// tanstack query
import { useMutation, UseMutationResult } from '@tanstack/react-query';

// clients
import { ApiResponseObject } from '@/clients/one-integration-api';

// AxiosInstance
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';

// base url
const BASE_URL = `${process.env.INGESTION_GL_ICEBERG_API}`;

// types
import {
  BulkUpdateRequest,
  PublicActivityControllerApi,
  PublicDocumentWriteControllerV2Api,
  ResponseActivityResponseDto,
  ResponseString,
} from '@/clients/ingestion-iceberg-api';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from '@/utils/common';

// services
export const IngestionIcebergPublicDocumentWriteControllerApiService = new PublicDocumentWriteControllerV2Api(
  undefined,
  BASE_URL,
  AxiosInstance,
);

export const IngestionIcebergPublicActivityControllerApiService = new PublicActivityControllerApi(
  undefined,
  BASE_URL,
  AxiosInstance,
);

export const useBulkUpdate = ({
  cookie,
  xWorkspaceId,
  onSuccess,
  onError,
}: {
  cookie: string;
  xWorkspaceId: string;
  onSuccess: (response: AxiosResponse<ResponseString, any>) => void;
  onError: (error: unknown) => void;
}): UseMutationResult<
  AxiosResponse<ResponseString, any>,
  unknown,
  {
    xCleartaxOrgunit: string;
    xCleartaxUser: string;
    bulkUpdateRequest: BulkUpdateRequest;
    xCleartaxProduct: string;
    xClearNodeType:
      | 'WORKSPACE'
      | 'ORGANISATION'
      | 'PAN'
      | 'TIN'
      | 'GSTIN'
      | 'VAT'
      | 'BRANCH'
      | 'TAN'
      | 'BRANCH_L2'
      | 'URP'
      | 'PARTY'
      | 'CONTACT'
      | 'EMAIL_TEMPLATE'
      | 'IMAGE';
    xClearNodeId: string;
  },
  unknown
> => {
  return useMutation({
    mutationFn: async ({
      xCleartaxOrgunit,
      xCleartaxUser,
      bulkUpdateRequest,
      xCleartaxProduct,
      xClearNodeType,
      xClearNodeId,
    }) => {
      return IngestionIcebergPublicDocumentWriteControllerApiService.bulkUpdate(
        'gl-iceberg',
        'RECON_SETTINGS',
        xCleartaxOrgunit,
        xCleartaxUser,
        bulkUpdateRequest,
        cookie,
        xWorkspaceId,
        xCleartaxProduct,
        xClearNodeType,
        xClearNodeId,
      );
    },
    onSuccess: (response) => {
      if (response?.status >= 400) {
        onError?.(response as unknown as AxiosResponse<ApiResponseObject, any>);
      } else {
        onSuccess?.(response);
      }
    },
    onError: (error) => {
      onError?.(error);
    },
  });
};

export const useGetActivityForReconSettings = ({
  onSuccess,
  onError,
}: {
  onSuccess: (response: AxiosResponse<ResponseActivityResponseDto, any>) => void;
  onError: (error: unknown) => void;
}): UseMutationResult<AxiosResponse<ResponseActivityResponseDto, any>, unknown, { id: string }, unknown> => {
  return useMutation({
    mutationFn: async ({ id }) => {
      return IngestionIcebergPublicActivityControllerApiService.getActivity(
        'gl-iceberg',
        id,
        '',
        'RECONSETTINGS',
        '',
        'RECONSETTINGS',
        getWorkspaceIdFromStorage(),
        'GL_STREAM',
        'ORGANISATION',
        getOrgIdFromStorage(),
        '',
        getOrgIdFromStorage(),
      );
    },
    onSuccess: (response) => {
      if (response?.status >= 400) {
        onError?.(response as unknown as AxiosResponse<ApiResponseObject, any>);
      } else {
        onSuccess?.(response);
      }
    },
    onError: (error) => {
      onError?.(error);
    },
  });
};
