import { GST_LP } from '@/constants/pageIds';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { PublicBusinessHierarchyControllerApi } from 'clients/ct-orchestrator-api';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { useMemo } from 'react';

const BASE_URL = `${process.env.ENTERPRISE_ORCHESTRATOR_API}`;
export const PublicBusinessHierarchyControllerApiService = new PublicBusinessHierarchyControllerApi(
  undefined,
  BASE_URL,
  AxiosInstance,
);

export const useGetUserGstins = (
  xCleartaxProduct: string,
  xOrganisationId: string,
  xWorkspaceId: string,
  pageId = GST_LP,
  isTaxpayerTypeRequired = false,
  isTokenInfoRequired = false,
) => {
  const query = useQuery({
    queryKey: [
      'PublicBusinessHierarchyControllerApi',
      'getUserGstins',
      xCleartaxProduct,
      xOrganisationId,
      isTaxpayerTypeRequired,
      isTokenInfoRequired,
      xWorkspaceId,
    ],
    queryFn: () =>
      PublicBusinessHierarchyControllerApiService.getUserGstins(
        xCleartaxProduct,
        xOrganisationId,
        isTaxpayerTypeRequired,
        isTokenInfoRequired,
        xWorkspaceId,
        undefined,
        undefined,
        undefined,
        pageId,
      ),
    refetchOnWindowFocus: false,
    enabled: Boolean(xCleartaxProduct && xOrganisationId && xCleartaxProduct),
  });
  return {
    ...query,
    data: useMemo(() => query.data?.data, [query.data]),
  };
};
