import { PublicS3TableSyncControllerApi } from '@/clients/ingestion-config-service';
import { useQuery } from '@tanstack/react-query';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { TemplateType } from './types';
const BASE_URL = `${process.env.INGESTION_API}`;

export const PublicS3TableSyncControllerApiService = new PublicS3TableSyncControllerApi(
  undefined,
  BASE_URL,
  AxiosInstance,
);

export const useGetPublicS3TableSync = (
  xOrganisationId: string,
  templateType: TemplateType,
  gstinNodeIds?: string[],
) => {
  return useQuery({
    queryKey: ['PublicS3TableSyncControllerApi', 'getPublicS3TableSync', xOrganisationId, templateType],
    queryFn: () =>
      PublicS3TableSyncControllerApiService.getSyncCheckStatus(xOrganisationId, templateType, gstinNodeIds),
    enabled: true,
  });
};
