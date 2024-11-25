import React, { createContext, useReducer, useContext } from 'react';
import { initialTableState, dataBrowserTableReducer } from './reducer';
import AxiosInstance,{ setHeader } from 'enterprise-shell-remote/AxiosInstance';
import { TableStateTypes, Actions } from './types';
import { FilterInterface } from 'components/Filter/types';

export interface StateContextType {
  tableState: TableStateTypes;
  dispatchDataBrowserTableState: React.Dispatch<React.SetStateAction<Actions>>;
}

export interface DataBrowserTableProviderProps {
  tableFilter?: FilterInterface[];
}

export const DataBrowserTableContext = createContext<StateContextType>({} as StateContextType);

export const DataBrowserTableProvider: React.FC<DataBrowserTableProviderProps> = ({ tableFilter, children }) => {
  const [tableState, dispatchDataBrowserTableState] = useReducer(dataBrowserTableReducer, {
    ...initialTableState,
    tableFilter,
  });



  const contextValue = {
    tableState,
    dispatchDataBrowserTableState,
  } as StateContextType;

  return <DataBrowserTableContext.Provider value={contextValue}>{children}</DataBrowserTableContext.Provider>;
};

export const useDataBrowserTableState = (): StateContextType => {
  const context = useContext(DataBrowserTableContext);
  if (!context) {
    throw new Error('useDataBrowserTableState must be used within the DataBrowserTableProvider');
  }
  return context;
};
