import { NotificationType } from '@cleartax/mint';
import { Action, ActionListType } from '@cleartax/mint/lib/types/DropdownMenu/types';
import { FitlerStateType, SideBarFilterVariants } from '@cleartax/mint/lib/types/FilterSidebar/types';

import { DocumentCountSummaryResponse } from 'clients/clear-harvester/models/document-count-summary-response';
import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { DocumentSummaryResponseDTO } from 'clients/clear-harvester/models/document-summary-response-dto';
import { FilterMetaData } from 'clients/clear-harvester/models/filter-meta-data';
import { TenantProductResponseTenantTypeEnum } from 'clients/ingestion-config-service/models/tenant-product-response';
import { HeaderTimePayloadType } from 'utils/common';

export interface AppliedAndSmartFilters {
  appliedFilterState: FitlerStateType;
  smartFilterState: FitlerStateType | undefined;
}
export interface SelectedRecordsAndFiltersArgs {
  selectedRecords: Map<string, DocumentSummaryResponseDTO>;
  areAllRecordsSelected: boolean;
  filters: AppliedAndSmartFilters;
}

export interface ButtonConfig {
  handler: (args: SelectedRecordsAndFiltersArgs) => void;
  label: string;
  disabled: boolean;
}

export interface MetricCardsConfig {
  totalCountKey: string;
  buttonMap?: Record<string, ButtonConfig>;
}

export interface TCallbacks {
  [key: string]: TAction;
}

export interface ActionValue {
  index?: number;
  record?: DocumentSummaryResponseDTO;
  selectedRecords?: Map<string, DocumentSummaryResponseDTO>;
  areAllRecordsSelected?: boolean;
  filterState?: FilterMetaData[];
  documentCountSummary?: DocumentCountSummaryResponse;
  tenant?: TenantProductResponseTenantTypeEnum;
  templateType?: DocumentFilterDTOTemplateTypeEnum;
  sheetName?: string;
  mode?: string;
  actionId?: string;
  /** Callbacks */
  clearRowSelection?: () => void;
  refetchData?: () => void;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TAction = (value?: ActionValue, e?: any) => void;

export interface ButtonProps {
  key?: string;
  hierarchy?:
    | 'filled-primary'
    | 'filled-critical'
    | 'outlined-primary'
    | 'outlined-secondary'
    | 'outlined-critical'
    | 'text-primary'
    | 'text-tertiary'
    | 'text-critical';
  text: string;
  onClickCallbackKey: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  isAccessible?: boolean;
  disabled?: boolean;
  disabledWhenNoSelection?: boolean;
  disabledTooltip?: string;
}

export interface NoDataPresentProps {
  img?: string;
  noDataImg?: {
    src?: string;
    width: number;
    height: number;
  };
  title?: string;
  description?: string;
  primaryButton?: ButtonProps;
  secondaryButton?: ButtonProps;
}

export interface ActionType extends ActionListType {
  actionCallbackKey?: string;
  disabledWhenNoSelection?: boolean;
  subAction?: ActionDropdownConfig;
}

export interface ActionDropdownConfig extends Action {
  actions: ActionType[];
}

export interface TemplateActions {
  harvesterReport?: {
    button?: ButtonProps;
    onSuccess?: (res: string) => void;
    onFailure?: () => void;
  };
  buttons?: ButtonProps[];
  actionDropdownConfig?: ActionDropdownConfig[];
}

export interface TemplateConfig {
  templateType: DocumentFilterDTOTemplateTypeEnum;
  showSelection?: boolean;
  actions?: TemplateActions;
  noDataPresent?: NoDataPresentProps;
  initialFilterState?: FitlerStateType;
  notClosableFilters?: string[];
}

export type TemplateConfigType = { [key in DocumentFilterDTOTemplateTypeEnum]?: TemplateConfig };
export type FeatureFlagResponseType = { metadata?: { [key: string]: any } };

export type FeatureConfigType = { [key: string]: FeatureFlagResponseType };

export interface HarvesterSummaryTableWrapperProps {
  workspaceId: string;
  orgId: string;
  userId: string;
  productName: string;
  tenant: TenantProductResponseTenantTypeEnum;
  mode: string;
  pageHeader: {
    heading: {
      text: string;
      icon?: React.ReactNode;
      backCta?: {
        text?: string;
        onClick?: () => void;
      };
    };
  };
  smartFilterEnabled?: boolean;
  metricCardsConfig?: MetricCardsConfig;
  businessHierarchyNodeIdList: string[];
  businessHierarchyNodeType: string;
  businessNodeIdentifiersList?: string[];
  year?: HeaderTimePayloadType;
  quarter?: HeaderTimePayloadType;
  t?: TranslateFunc;
  filterVariant?: SideBarFilterVariants;
  interactionCallbacks?: TCallbacks;
  refecthDataOnActivityTypes?: string[];
  templateConfigs?: TemplateConfigType;
  featureFlags?: any;
}

export type TranslateFunc = (key: string, fallback: string) => string;

export interface HarvesterSummaryTableProps extends HarvesterSummaryTableWrapperProps {
  t: TranslateFunc;
}

export interface NotificationPayload {
  activityType: string;
  activityStatus: NotificationType;
}
