import { AxiosPromise } from 'axios';
import { BusinessHierarchyControllerService } from 'one-integration/services/EnterpriseOrchestratorService';

// types
import { GetUserGstinsApiParams } from './types';
import { UserGstinListDto } from '@/clients/ct-orchestrator-api';

export const getUserGstins = (params: GetUserGstinsApiParams): AxiosPromise<UserGstinListDto> => {
  return BusinessHierarchyControllerService.getUserGstins(
    params.xCleartaxProduct,
    params.xOrganisationId,
    params.isTaxpayerTypeRequired,
    params.isTokenInfoRequired,
    params.xWorkspaceId,
    params.xCleartaxAuthToken,
    params.cookie,
    params.requirePassword,
    params.pageId,
  );
};
