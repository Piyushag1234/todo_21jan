// CLEAR_DATA_PULLS = /api/aadt - pull;

import { Query, useMutation, UseMutationResult, useQuery, UseQueryResult } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import {
  DataPullControllerApi,
  DataPullRequest,
  PullRequestDownloadStatusEnumEnum,
  PullStatusResponse,
} from 'clients/clear-pull-orchestrator-api';
import { getDownloadStatusFromPullStatus } from 'components/BusinessSelectionDrawer/utils';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';

// const BASE_URL = `${process.env.GST_ORCHESTRATOR_API}`;
const BASE_URL = `${process.env.DATA_PULL_ORCHESTRATOR_API}`;

export const DataPullControllerApiService = new DataPullControllerApi(undefined, BASE_URL, AxiosInstance);

export function useTriggerDataPull(
  xCleartaxProduct: string,
  xOrganisationId: string,
  xWorkspaceId: string,
  tenant: 'SALES_OVERVIEW' | 'PURCHASE_OVERVIEW',
  onSuccess?: (data: AxiosResponse<PullStatusResponse, any>) => void,
  onError?: (request: DataPullRequest) => void,
): UseMutationResult<AxiosResponse<PullStatusResponse, any>, unknown, DataPullRequest, unknown> {
  return useMutation(
    (req: DataPullRequest) =>
      DataPullControllerApiService.triggerDataPullV2(xWorkspaceId, xOrganisationId, xCleartaxProduct, '', req, tenant),
    {
      onSuccess: (data) => {
        if (onSuccess) {
          onSuccess(data);
        }
      },
      onError: (e, request) => {
        if (onError) {
          onError(request);
        }
      },
    },
  );
}

export function useGetPullStatus(
  xOrganisationId: string,
  xWorkspaceId: string,
  xTenantName: 'SALES_OVERVIEW' | 'PURCHASE_OVERVIEW',
  product: string,
  requestId?: string,
  onPollSuccess?: () => void,
  onPollFail?: () => void,
  refetchInterval?:
    | number
    | false
    | ((
        data: AxiosResponse<PullStatusResponse, any> | undefined,
        query: Query<AxiosResponse<PullStatusResponse, any>, unknown, AxiosResponse<any>, (string | undefined)[]>,
      ) => number | false),
): UseQueryResult<AxiosResponse<PullStatusResponse, any>, unknown> {
  return useQuery(
    ['DataPullControllerApiService', 'getPullStatus', xOrganisationId, xWorkspaceId, xTenantName, product, requestId],
    () =>
      DataPullControllerApiService.getPullStatus(xWorkspaceId, xOrganisationId, product, xTenantName, requestId ?? ''),
    {
      refetchOnWindowFocus: false,
      enabled: Boolean(requestId),

      refetchInterval: refetchInterval,
      onSuccess: (data) => {
        if (
          getDownloadStatusFromPullStatus(data?.data) === PullRequestDownloadStatusEnumEnum.Downloaded &&
          onPollSuccess
        ) {
          onPollSuccess();
        }
        if (getDownloadStatusFromPullStatus(data?.data) === PullRequestDownloadStatusEnumEnum.Failed && onPollFail) {
          onPollFail();
        }
      },
      onError: () => {
        if (onPollFail) {
          onPollFail();
        }
      },
    },
  );
}
