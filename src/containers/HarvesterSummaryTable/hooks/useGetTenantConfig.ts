import { useCallback, useMemo } from 'react';

import { useOpenApiV2, useToast } from '@cleartax/mint';
import { AxiosError, AxiosResponse } from 'axios';
import get from 'lodash/get';

import { ResponseTenantProductResponse } from 'clients/ingestion-config-service/models/response-tenant-product-response';
import { TenantProductResponseTenantTypeEnum } from 'clients/ingestion-config-service/models/tenant-product-response';
import { getErrorToastConfig } from 'config/notification';
import {
  GetTenantConfigRequestType,
  PublicTenantConfigApiService,
  PublicTenantConfigApiServiceInstance,
} from 'services/ingestion/public-tenant-config-api';

import { useAuthenticationContext } from '../context/AuthenticationContext';

interface UseGetTenantConfigReturnType {
  fetchTenantConfig: (tenant: TenantProductResponseTenantTypeEnum) => void;
}

export const useGetTenantConfig = (
  onSuccess: (val: ResponseTenantProductResponse) => void,
): UseGetTenantConfigReturnType => {
  const { Toast } = useToast();
  const { orgId, userId, productName, workspaceId } = useAuthenticationContext();

  const onGetTenantConfigSuccess = useCallback(
    (data: ResponseTenantProductResponse) => {
      onSuccess(data);
    },
    [onSuccess],
  );

  const onApiError = useCallback(
    (error: AxiosError | AxiosResponse) => {
      Toast.add(getErrorToastConfig(get(error, 'message')));
    },
    [Toast],
  );

  const { callOpenApi } = useOpenApiV2<
    PublicTenantConfigApiService,
    ResponseTenantProductResponse,
    GetTenantConfigRequestType
  >(
    PublicTenantConfigApiServiceInstance,
    PublicTenantConfigApiServiceInstance.getTenantConfig,
    onGetTenantConfigSuccess,
    onApiError,
  );

  const fetchTenantConfig = useCallback(
    (tenant) => {
      if (orgId && userId && tenant && productName)
        callOpenApi({
          orgUnitId: orgId,
          userId,
          tenant,
          workspaceId,
          options: {
            headers: {
              'x-cleartax-product': productName,
            },
          },
        });
    },
    [callOpenApi, orgId, productName, userId, workspaceId],
  );

  return useMemo(() => ({ fetchTenantConfig }), [fetchTenantConfig]);
};
