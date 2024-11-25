import React, { createContext, memo, useContext, useMemo, useState } from 'react';

import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { TemplateConfig } from 'containers/HarvesterSummaryTable/types';

import { TabDataContextProps, TabDataContextState } from './types';

const TabDataContext = createContext<TabDataContextState>({
  tabId: 0,
} as TabDataContextState);

const TabDataProvider: React.FC<TabDataContextProps> = memo(({ children, templateConfigs = {} }) => {
  const [tabId, setTabId] = useState<number>(0);

  const templateType = useMemo(
    () => Object.keys(templateConfigs)[tabId] as DocumentFilterDTOTemplateTypeEnum,

    [tabId, templateConfigs],
  );

  const value = useMemo(
    () => ({ tabId, templateType, setTabId, templateConfig: templateConfigs[templateType] as TemplateConfig }),
    [tabId, templateConfigs, templateType],
  );

  return <TabDataContext.Provider value={value}>{children}</TabDataContext.Provider>;
});

export const useTabDataContext = (): TabDataContextState => {
  const context = useContext(TabDataContext);
  if (context === undefined) {
    throw new Error('Please use useTabDataContext inside TabDataProvider');
  }

  return context;
};

export default TabDataProvider;
TabDataProvider.displayName = 'TabDataProvider';
