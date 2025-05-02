import React, { createContext, PropsWithChildren, useContext, useReducer } from 'react';
// reducers
import { initialCreateConnectionState, reducerCreateConnection } from './reducers';
// types
import { CreateConnectionContextType } from './types';

const CreateConnectionsContext = createContext<CreateConnectionContextType>({} as CreateConnectionContextType);

const CreateConnectionsProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [createConnectionState, dispatchCreateConnectionState] = useReducer(
    reducerCreateConnection,
    initialCreateConnectionState,
  );
  const contextValue: CreateConnectionContextType = {
    createConnectionState,
    dispatchCreateConnectionState,
  };
  return <CreateConnectionsContext.Provider value={contextValue}>{children}</CreateConnectionsContext.Provider>;
};

const useCreateConnectionsContext = () => {
  const context = useContext(CreateConnectionsContext);
  if (!context) {
    throw new Error('useCreateConnectionsContext must be used within a CreateConnectionsProvider');
  }
  return context;
};

export { CreateConnectionsProvider, useCreateConnectionsContext };
