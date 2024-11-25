import { FitlerStateType } from '@cleartax/mint/lib/types/FilterSidebar';
import React, { createContext, useContext, useMemo } from 'react';
import { getHeaderYearQuarterFilter, HeaderTimePayloadType } from '../../../utils/common';

interface HeaderTimeFilterContextType {
  year?: HeaderTimePayloadType;
  quarter?: HeaderTimePayloadType;
  headerTimeFilter?: FitlerStateType;
}

const HeaderTimeFilterStateContext = createContext<HeaderTimeFilterContextType>({
  year: {} as HeaderTimePayloadType,
  quarter: {} as HeaderTimePayloadType,
});

export const HeaderTimeFilterSidebarStateProvider: React.FC<{
  year?: HeaderTimePayloadType;
  quarter?: HeaderTimePayloadType;
}> = ({ children, year, quarter }) => {
  const headerTimeFilter = useMemo(() => getHeaderYearQuarterFilter({ year, quarter }), [quarter, year]);

  const value = useMemo(
    () => ({
      year,
      quarter,
      headerTimeFilter,
    }),
    [year, quarter, headerTimeFilter],
  );

  return <HeaderTimeFilterStateContext.Provider value={value}>{children}</HeaderTimeFilterStateContext.Provider>;
};

export const useHeaderTimeFilterState = (): HeaderTimeFilterContextType => {
  const context = useContext(HeaderTimeFilterStateContext);
  if (context === undefined) {
    throw new Error('Please use useHeaderTimeFilterState inside HeaderTimeFilterStateContext');
  }

  return context;
};
