import React, { createContext, PropsWithChildren, useCallback, useContext, useMemo, useReducer } from 'react';
import get from 'lodash/get';

// types
import { DataQualityContextType, HistoryPushCbProps } from './types';

// reducers
import { dataQualityReducer, initialDataQualityState } from './reducers';

// hooks
import { useLocationQuery } from '@cleartax/ui-repo';
import useToastMessage from 'one-integration/hooks/useToastMessage';

const DataQualityContext = createContext<DataQualityContextType>({} as DataQualityContextType);

const DataQualityProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [dataQualityState, dispatchDataQualityState] = useReducer(dataQualityReducer, initialDataQualityState);
  const { query, newQuery, route } = useLocationQuery();
  const { onError, onSuccess } = useToastMessage();

  const xWorkspaceId = sessionStorage.getItem('workspaceId') || (get(query, 'workspaceId', '') as string);
  const xErpInstanceId = get(query, 'erpInstanceId', '') as string;

  const historyPushCb = useCallback(
    ({ path, query: updatedQuery }: HistoryPushCbProps) => {
      route({
        newpathname: path,
        ...(updatedQuery && { query: newQuery(updatedQuery) }),
      });
    },
    [newQuery, route],
  );

  const contextValue: DataQualityContextType = useMemo(
    () => ({
      dataQualityState,
      dispatchDataQualityState,
      historyPushCb,
      xWorkspaceId,
      xErpInstanceId,
      onSuccess,
      onError,
    }),
    [dataQualityState, historyPushCb, onError, onSuccess, xErpInstanceId, xWorkspaceId],
  );

  return <DataQualityContext.Provider value={contextValue}>{children}</DataQualityContext.Provider>;
};

const useDataQualityContext = () => {
  const context = useContext(DataQualityContext);
  if (!context) {
    throw new Error('useDataQualityContext must be used within a DataQualityProvider');
  }
  return context;
};

export { DataQualityProvider, useDataQualityContext };
