import { ButtonProps } from '@cleartax/mint/lib/types/Button';

import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { DocumentSummaryResponseDTO } from 'clients/clear-harvester/models/document-summary-response-dto';
import { ViewColumnOptions } from 'clients/ingestion-config-service/models/view-column-options';

import { TCallbacks } from '../../types';

export interface CustomRendererProps {
  value: string;
  record: DocumentSummaryResponseDTO;
  columnConfig: ViewColumnOptions;
  index: number;
  totalDataLength: number;
  setRowRef: (ele: HTMLElement | null, isTop: boolean) => void;
  interactionCallbacks?: TCallbacks;
  templateType: DocumentFilterDTOTemplateTypeEnum;
  refetchData?: () => void;
}

export enum RenderComponentType {
  TAG = 'TAG',
  BUTTON = 'BUTTON',
  CURRENCY = 'CURRENCY',
}

export interface TagComponentProps {
  variantMapping: Record<string, string>;
}

export interface ButtonComponentProps extends ButtonProps {
  callbackKey?: string;
}

export interface CurrencyComponentProps {
  currencyID?: string;
  locales?: string;
}

export interface ColumnRenderProps {
  renderComponent?: string;
  componentProps?: TagComponentProps | ButtonComponentProps | CurrencyComponentProps;
  setPaginationRef?: boolean;
  displayType?: string;
}
