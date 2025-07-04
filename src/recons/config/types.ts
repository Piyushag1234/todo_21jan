import { useReconViewsProps, CurrentMatchingInfo } from '@cleartax/clear-recon-ui-core';
import { ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';

export interface FilterLabelType {
  [key: string]: {
    label: string;
    priority: number;
  };
}

export interface SelectedBusinessType {
  label: string;
  values: string[];
}
[];

export enum DocumentLevelKeys {
  PURCHASE_LINE = 'PURCHASE_LINE',
  GL = 'GL',
  SALES_LINE = 'SALES_LINE',
  REV_GL_VS_SR_RECON_GL = 'REV_GL_VS_SR_RECON_GL',
  PURCHASE_LINE_TRINO = 'PURCHASE_LINE_TRINO',
  SALES_LINE_TRINO = 'SALES_LINE_TRINO',
}

export enum SectionType {
  summary = 'summary',
  document = 'document',
  document_gl_view = 'document_gl_view',
}

export interface DocumentViewModalPropsParams {
  typedSection: string | string[] | undefined;
  openTotalDoc: any;
  documentData: any;
  handleCloseTotalDoc: () => void;
  handleCloseDocData: () => void;
  typedReconType: ReconRequestDtoMatchTypeEnum | undefined;
  reconViewsConfigs: useReconViewsProps;
  isSalesTrinoEnabled?: boolean;
  isPurchaseTrinoEnabled?: boolean;
  ownerId?: string;
  currentMatchingInfo?: CurrentMatchingInfo;
}
