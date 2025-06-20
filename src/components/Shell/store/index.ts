import { create } from 'zustand';

// types
import { ShellStore } from '@/components/Shell/store/types';
import { GenerateRlsTokenResponse } from '@/clients/one-integration-api';

const useShellStore = create<ShellStore>((set) => ({
  // Initial state
  rlsTokenData: null,
  isFetchingRlsToken: false,
  isReconSettingsDataLoading: false,
  isReconSettingsConfigLoading: false,
  reconSettingsData: null,
  reconSettingsConfigData: null,

  // Actions
  setRlsTokenData: (updatedRlsTokenData: GenerateRlsTokenResponse) => {
    set({
      rlsTokenData: updatedRlsTokenData,
    });
  },
  setIsFetchingRlsToken: (updatedIsFetchingRlsToken: boolean) => {
    set({
      isFetchingRlsToken: updatedIsFetchingRlsToken,
    });
  },
  setIsReconSettingsDataLoading: (updatedIsReconSettingsDataLoading: boolean) => {
    set({
      isReconSettingsDataLoading: updatedIsReconSettingsDataLoading,
    });
  },
  setIsReconSettingsConfigLoading: (updatedIsReconSettingsConfigLoading: boolean) => {
    set({
      isReconSettingsConfigLoading: updatedIsReconSettingsConfigLoading,
    });
  },
  setReconSettingsData: (updatedReconSettingsData: any) => {
    set({
      reconSettingsData: updatedReconSettingsData,
    });
  },
  setReconSettingsConfigData: (updatedReconSettingsConfigData: any) => {
    set({
      reconSettingsConfigData: updatedReconSettingsConfigData,
    });
  },
}));

export default useShellStore;
