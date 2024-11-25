import { useMutation, UseMutationResult, useQuery, UseQueryResult } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import {
  CreateDefaultSchemaForOrgRequest,
  PublicSchemaDetailsControllerWebMvcApi,
  SchemaCheckResponse,
  SchemaDetail,
} from 'clients/ingestion-config-service';
import axiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { API_BASE_PATHS } from 'services/constants';
export const publicSchemaDetailsControllerApi = new PublicSchemaDetailsControllerWebMvcApi(
  undefined,
  API_BASE_PATHS.INGESTION_CONFIG,
  axiosInstance,
);

export function useGetCheckSchemaCreated(
  xWorkspaceId: string,
  xCleartaxOrgunit: string,
  xCleartaxProduct: string,
  templateType: any,
  isEnabled: boolean,
): UseQueryResult<AxiosResponse<SchemaCheckResponse, any>, unknown> {
  return useQuery(
    ['check-schema-created', templateType],
    () =>
      publicSchemaDetailsControllerApi.checkSchemaCreated2(
        xWorkspaceId,
        xCleartaxOrgunit,
        xCleartaxProduct,
        templateType,
      ),
    {
      refetchOnWindowFocus: false,
      enabled: isEnabled,
    },
  );
}

export function useCreateDefaultSchema(
  xWorkspaceId: string,
  xCleartaxOrgunit: string,
  onSuccess?: (data: AxiosResponse<SchemaDetail, any>) => Promise<unknown> | unknown,
  onError?: (error: unknown) => Promise<unknown> | unknown,
): UseMutationResult<AxiosResponse<SchemaDetail, any>, unknown, CreateDefaultSchemaForOrgRequest, unknown> {
  return useMutation(
    (req: CreateDefaultSchemaForOrgRequest) =>
      publicSchemaDetailsControllerApi.createDefaultSchema2(xWorkspaceId, xCleartaxOrgunit, req),
    {
      onSuccess: (data: any) => {
        if (data?.response?.status >= 400) {
          if (onError) {
            onError(data?.response?.data);
          }
        } else {
          if (onSuccess) {
            onSuccess(data);
          }
        }
      },
      onError: (error) => {
        if (onError) {
          onError(error);
        }
      },
    },
  );
}
