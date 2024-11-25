import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { TemplateConfig } from 'containers/HarvesterSummaryTable/types';

export interface TabDataContextState {
  tabId: number;
  templateType: DocumentFilterDTOTemplateTypeEnum;
  setTabId: React.Dispatch<React.SetStateAction<number>>;
  templateConfig: TemplateConfig;
}

export interface TabDataContextProps {
  templateConfigs: { [key in DocumentFilterDTOTemplateTypeEnum]?: TemplateConfig };
}
