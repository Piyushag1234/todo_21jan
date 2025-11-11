import { InternalS3TableSyncControllerApi } from '@/clients/ingestion-api';
import { useQuery } from '@tanstack/react-query';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { TemplateType } from './types';
const BASE_URL = `${process.env.INGESTION_API}`;

export const InternalS3TableSyncControllerApiService = new InternalS3TableSyncControllerApi(
  undefined,
  BASE_URL,
  AxiosInstance,
);

export const useGetInternalS3TableSync = (xOrganisationId: string, templateType: TemplateType) => {
  return useQuery({
    queryKey: ['InternalS3TableSyncControllerApi', 'getInternalS3TableSync', xOrganisationId, templateType],
    queryFn: () => InternalS3TableSyncControllerApiService.getSyncCheckStatus1(xOrganisationId, templateType),
    enabled: true,
  });
};
