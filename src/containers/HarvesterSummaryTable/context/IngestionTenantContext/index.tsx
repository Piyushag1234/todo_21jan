import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { ResponseTenantProductResponse } from 'clients/ingestion-config-service/models/response-tenant-product-response';

import { useGetTenantConfig } from '../../hooks/useGetTenantConfig';
import { IngestionTenantContextProps, IngestionTenantState } from './types';

const IngestionTenantContext = createContext<IngestionTenantState>({
  fetchingTenantConfig: true,
} as IngestionTenantState);

const IngestionTenantProvider: React.FC<IngestionTenantContextProps> = React.memo(({ children, tenant }) => {
  const [fetchingTenantConfig, setFetchingTenantConfig] = useState<boolean>(true);
  const [tenantConfig, setTenantConfig] = useState<ResponseTenantProductResponse>();

  const onSuccessFetchTenantConfig = useCallback((response: ResponseTenantProductResponse) => {
    setTenantConfig(response);
    setFetchingTenantConfig(false);
  }, []);

  const { fetchTenantConfig } = useGetTenantConfig(onSuccessFetchTenantConfig);

  useEffect(() => {
    fetchTenantConfig(tenant);
  }, [fetchTenantConfig, tenant]);

  const value = useMemo(
    () => ({ tenant, fetchingTenantConfig, tenantConfig: tenantConfig || {} }),
    [fetchingTenantConfig, tenant, tenantConfig],
  );

  return <IngestionTenantContext.Provider value={value}>{children}</IngestionTenantContext.Provider>;
});

export const useIngestionTenantContext = (): IngestionTenantState => {
  const context = useContext(IngestionTenantContext);
  if (context === undefined) {
    throw new Error('Please use useIngestionTenantContext inside IngestionTenantProvider');
  }

  return context;
};

export default IngestionTenantProvider;
IngestionTenantProvider.displayName = 'IngestionTenantProvider';
