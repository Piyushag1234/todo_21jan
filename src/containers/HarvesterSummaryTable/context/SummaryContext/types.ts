import React from 'react';

import { DocumentCountSummaryResponse } from 'clients/clear-harvester/models/document-count-summary-response';
import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';

export interface SummaryContextProps {
  children: React.ReactElement;
  templateType: DocumentFilterDTOTemplateTypeEnum;
  refecthDataOnActivityTypes?: string[];
  smartFilterEnabled?: boolean;
}

export interface SummaryContextState {
  fetchingDocumentCountSummary: boolean;
  documentCountSummary?: DocumentCountSummaryResponse;
  sheetName: string;
  totalDocCount?: number;
  refetchData: () => void;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}
