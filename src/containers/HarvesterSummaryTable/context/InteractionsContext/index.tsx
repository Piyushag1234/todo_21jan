import React, { createContext, useContext, useMemo, useReducer } from 'react';

import { InteractionContextType } from './types';
import { InteractionStateReducer } from './reducer';

/**
 * Interactions context
 */
export const InteractionContext = createContext<InteractionContextType>({
  state: {},
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  dispatch: () => {},
});

const InteractionsContextProvider: React.FC = ({ children }) => {
  const [state, dispatch] = useReducer(InteractionStateReducer, {});

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <InteractionContext.Provider value={value}>{children}</InteractionContext.Provider>;
};

export const useInteractionsContext = (): InteractionContextType => {
  const ctx = useContext(InteractionContext);
  if (!ctx) {
    throw new Error('useInteractionsContext must be used within the InteractionsContextProvider');
  }

  return ctx;
};

export default InteractionsContextProvider;

InteractionsContextProvider.displayName = 'InteractionsContextProvider';
