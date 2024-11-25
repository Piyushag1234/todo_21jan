import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { FitlerStateType } from '@cleartax/mint';
import noop from 'lodash/noop';

interface SmartFilterContextType {
  smartFilterState: FitlerStateType | undefined;
  setSmartFilter: (filter: FitlerStateType) => void;
  removeSmartFilter: typeof noop;
  isEnabled: boolean;
}

const SmartFilterStateContext = createContext<SmartFilterContextType>({
  smartFilterState: {},
  setSmartFilter: noop,
  removeSmartFilter: noop,
  isEnabled: false,
});

export const SmartFilterSidebarStateProvider: React.FC<{ isEnabled: boolean }> = ({ isEnabled = false, children }) => {
  const [smartFilterState, setSmartFilterState] = useState<FitlerStateType>({});

  const setSmartFilter = useCallback((filter: FitlerStateType) => {
    setSmartFilterState(filter);
  }, []);

  const removeSmartFilter = useCallback(() => {
    setSmartFilterState({});
  }, []);

  const value = useMemo(
    () => ({
      isEnabled,
      smartFilterState,
      setSmartFilter,
      removeSmartFilter,
    }),
    [isEnabled, removeSmartFilter, setSmartFilter, smartFilterState],
  );

  return <SmartFilterStateContext.Provider value={value}>{children}</SmartFilterStateContext.Provider>;
};

export const useSmartFilterState = (): SmartFilterContextType => {
  const context = useContext(SmartFilterStateContext);
  if (context === undefined) {
    throw new Error('Please use useSmartFilterState inside SmartFilterStateContext');
  }

  return context;
};
