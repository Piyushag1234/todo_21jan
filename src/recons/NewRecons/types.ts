import { ReconRequestDtoMatchTypeEnum, CurrentMatchingInfo } from '@cleartax/clear-recon-ui-core';

export interface DocumentViewModalPropsParams {
  typedSection: string | string[] | undefined;
  openTotalDoc: any;
  documentData: any;
  handleCloseTotalDoc: () => void;
  handleCloseDocData: () => void;
  typedReconType: ReconRequestDtoMatchTypeEnum | undefined;
  isSalesTrinoEnabled?: boolean;
  isPurchaseTrinoEnabled?: boolean;
  currentMatchingInfo?: CurrentMatchingInfo;
}

export enum CUSTOM_ROW_LEVEL_DATA_BROWSER_ACTIONS {
  ROUTE_TO_DOCUMENT_VIEW = 'ROUTE_TO_DOCUMENT_VIEW',
}
