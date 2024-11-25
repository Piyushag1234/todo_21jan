import { LaunchPadControllerApi } from '@/clients/ct-orchestrator-api';
import { useQuery } from '@tanstack/react-query';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
const BASE_URL = `${process.env.ENTERPRISE_ORCHESTRATOR_API}`;
export const LaunchPadControllerApiService = new LaunchPadControllerApi(undefined, BASE_URL, AxiosInstance);

// types
export enum LaunchPadCardsCategory {
  GL_RECON = 'GL_RECON',
  GL_DATA_BROWSER = 'GL_DATA_BROWSER',
}

export const useGetLaunchPad1Cards = (category?: LaunchPadCardsCategory) => {
  return useQuery({
    queryKey: ['LaunchPadControllerApi', 'getUserGstins', category],
    queryFn: () => LaunchPadControllerApiService.getLaunchPad1Cards(category as LaunchPadCardsCategory),
    refetchOnWindowFocus: false,
    enabled: Boolean(category),
  });
};
