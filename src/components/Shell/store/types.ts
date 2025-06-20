import { GenerateRlsTokenResponse } from '@/clients/one-integration-api';

export interface ShellStore {
  rlsTokenData: GenerateRlsTokenResponse | null;
  isFetchingRlsToken: boolean;
  isReconSettingsDataLoading: boolean;
  isReconSettingsConfigLoading: boolean;
  reconSettingsData: any;
  reconSettingsConfigData: any;

  // state setters
  setRlsTokenData: (updatedRlsTokenData: GenerateRlsTokenResponse) => void;
  setIsFetchingRlsToken: (updatedIsFetchingRlsToken: boolean) => void;
  setIsReconSettingsDataLoading: (updatedIsReconSettingsDataLoading: boolean) => void;
  setIsReconSettingsConfigLoading: (updatedIsReconSettingsConfigLoading: boolean) => void;
  setReconSettingsData: (updatedReconSettingsData: any) => void;
  setReconSettingsConfigData: (updatedReconSettingsConfigData: any) => void;
}
