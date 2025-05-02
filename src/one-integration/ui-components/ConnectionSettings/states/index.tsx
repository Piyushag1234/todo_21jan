import React, { createContext, useContext } from 'react';
// types
import { ConnectionSettingsContextType, ConnectionSettingsProviderProps } from './types';
// hooks
import useTranslation from '../hooks/useTranslation';

const ConnectionSettingsContext = createContext<ConnectionSettingsContextType>({} as ConnectionSettingsContextType);

const ConnectionSettingsProvider: React.FC<ConnectionSettingsProviderProps> = (props) => {
  const { children } = props;
  const { t } = useTranslation('connectionSettings');
  const contextValue: ConnectionSettingsContextType = {
    ...props,
    t,
  };
  return <ConnectionSettingsContext.Provider value={contextValue}>{children}</ConnectionSettingsContext.Provider>;
};

const useConnectionSettingsContext = (): ConnectionSettingsContextType => {
  const context = useContext(ConnectionSettingsContext);
  if (!context) {
    throw new Error('useConnectionSettingsContext must be used within a ConnectionSettingsProvider');
  }
  return context;
};

export { ConnectionSettingsProvider, useConnectionSettingsContext };
