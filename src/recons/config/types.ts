import { useReconViewsProps } from '@cleartax/clear-recon-ui-core';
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
}

export enum SectionType {
  summary = 'summary',
  document = 'document',
}

export interface DocumentViewModalPropsParams {
  typedSection: string | string[] | undefined;
  openTotalDoc: any;
  documentData: any;
  handleCloseTotalDoc: () => void;
  handleCloseDocData: () => void;
  typedReconType: ReconRequestDtoMatchTypeEnum | undefined;
  reconViewsConfigs: useReconViewsProps;
}
