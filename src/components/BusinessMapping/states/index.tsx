import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { businessMappingReducer, initialBusinessMappingState } from './reducers';
import { BusinessMappingContextValue, BusinessMappingStateType } from './types';
import { getBusinessMappingTableColumnConfig } from '../config/in/columnConfig';
import { BusinessMappingActionType } from './types';

const BusinessMappingContext = createContext<BusinessMappingContextValue | undefined>(undefined);

export const BusinessMappingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [businessMappingState, dispatchBusinessMappingState] = useReducer(
    businessMappingReducer,
    initialBusinessMappingState
  );

  const columnConfig = useMemo(() => getBusinessMappingTableColumnConfig(), []);

  const contextValue: BusinessMappingContextValue = useMemo(
    () => ({
      businessMappingState,
      dispatchBusinessMappingState,
      columnConfig,
    }),
    [businessMappingState, columnConfig]
  );

  return (
    <BusinessMappingContext.Provider value={contextValue}>
      {children}
    </BusinessMappingContext.Provider>
  );
};

export const useBusinessMappingContext = (): BusinessMappingContextValue => {
  const context = useContext(BusinessMappingContext);
  if (context === undefined) {
    throw new Error('useBusinessMappingContext must be used within a BusinessMappingProvider');
  }
  return context;
};

BusinessMappingProvider.displayName = 'BusinessMappingProvider';
BusinessMappingContext.displayName = 'BusinessMappingContext';
