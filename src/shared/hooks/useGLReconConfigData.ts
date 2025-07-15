import { useCallback, useEffect, useMemo } from 'react';

// hooks
import { useFetchData, useTableConfig } from 'clear-data-viewer-remote/Hooks';
import { useGetPublicRlsToken } from '@/queries/publicRlsController';

// store
import useShellStore from '@/components/Shell/store';

// utils
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from '@/utils/common';
import { getQueryFieldsFromTableConfig } from '@/recons/data-viewer/utils';

// types
import { GenerateRlsTokenResponse } from '@/clients/ingestion-iceberg-api';
import { Tenant } from '@/queries/types';

const useGLReconConfigData = () => {
  const {
    rlsTokenData,
    setRlsTokenData,
    setReconSettingsData,
    setReconSettingsConfigData,
    setIsReconSettingsDataLoading,
    setIsReconSettingsConfigLoading,
  } = useShellStore();

  const hadleFetchRlsTokenSuccess = useCallback(
    (data: GenerateRlsTokenResponse) => {
      setRlsTokenData(data);
    },
    [setRlsTokenData],
  );

  const { data: rlsTokenDataFromApi } = useGetPublicRlsToken(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    Tenant.GL_STREAM,
    'GL_RECON_SETTINGS' as any,
    true,
  );

  useEffect(() => {
    if (rlsTokenDataFromApi) {
      hadleFetchRlsTokenSuccess(rlsTokenDataFromApi?.data as GenerateRlsTokenResponse);
    }
  }, [hadleFetchRlsTokenSuccess, rlsTokenDataFromApi]);

  const { data: reconSettingsConfigData, isFetching: isReconSettingsConfigLoading } = useTableConfig(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    'GL_STREAM',
    'VIEW',
    'GL_RECON_SETTINGS',
    'GL_RECON_SETTINGS_VIEW',
  );

  const aliasMap = reconSettingsConfigData?.data?.columnConfigs?.reduce((map: Record<string, any>, item: any) => {
    const alias = item.column.alias;
    map[alias] = item;
    return map;
  }, {});

  const aggregateQueryStatement = useMemo(() => {
    if (!isReconSettingsConfigLoading) {
      return ClearDataBrowserUtils?.getSelectQueryStatement({
        tableId: reconSettingsConfigData?.data?.id,
        templateType: reconSettingsConfigData?.data?.templateType,
        fields: getQueryFieldsFromTableConfig(reconSettingsConfigData?.data?.columnConfigs ?? []),
        sorting: [],
        filterState: null,
        baseFilters: [],
        size: reconSettingsConfigData?.data?.maxPageSize,
        columnConfigMap: aliasMap,
      });
    }
  }, [
    isReconSettingsConfigLoading,
    reconSettingsConfigData?.data?.id,
    reconSettingsConfigData?.data?.templateType,
    reconSettingsConfigData?.data?.columnConfigs,
    reconSettingsConfigData?.data?.maxPageSize,
    aliasMap,
  ]);

  const { data: reconSettingsData, isFetching: isReconSettingsDataLoading } = useFetchData(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    Tenant.GL_STREAM,
    aggregateQueryStatement,
    reconSettingsConfigData?.data?.rlsEnabled ? rlsTokenData?.token : '',
    !!rlsTokenData?.token,
  );

  useEffect(() => {
    if (rlsTokenDataFromApi) {
      setRlsTokenData(rlsTokenDataFromApi?.data as GenerateRlsTokenResponse);
    }
  }, [rlsTokenDataFromApi, setRlsTokenData]);

  useEffect(() => {
    if (reconSettingsData) {
      setReconSettingsData(reconSettingsData);
    }
  }, [reconSettingsData, setReconSettingsData]);

  useEffect(() => {
    if (reconSettingsConfigData) {
      setReconSettingsConfigData(reconSettingsConfigData);
    }
  }, [reconSettingsConfigData, setReconSettingsConfigData]);

  useEffect(() => {
    setIsReconSettingsDataLoading(isReconSettingsDataLoading);
  }, [isReconSettingsDataLoading, setIsReconSettingsDataLoading]);

  useEffect(() => {
    setIsReconSettingsConfigLoading(isReconSettingsConfigLoading);
  }, [isReconSettingsConfigLoading, setIsReconSettingsConfigLoading]);

  return {
    models: {
      isReconSettingsDataLoading,
      isReconSettingsConfigLoading,
      reconSettingsData,
      reconSettingsConfigData,
    },
  };
};

export default useGLReconConfigData;
