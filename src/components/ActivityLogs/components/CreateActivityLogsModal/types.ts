import { AxiosResponse } from 'axios';

// types
import {
  ApiResponseObject,
  BackFillDataRequest,
  BackFillDataRequestIngestionTemplatesEnum,
  BackFillDataRequestPreferredExtractionDateTypeEnum,
} from '@/clients/one-integration-api';
import { UseMutateFunction } from '@tanstack/react-query';

export interface CreateActivityLogsModalProps {
  ingestionTemplates: string[];
  onClose: () => void;
  createNewActivity: UseMutateFunction<
    AxiosResponse<ApiResponseObject, any>,
    unknown,
    {
      xErpInstanceId: string;
      xIntegrationId?: string;
      backFillDataRequest: BackFillDataRequest;
    },
    unknown
  >;
  limitEnabled?: boolean;
}

export interface ActivityLogsFormState {
  datePreference: BackFillDataRequestPreferredExtractionDateTypeEnum;
  fromDateTime: string;
  toDateTime: string;
  offsetValue: string;
  offsetUnit: 'Days' | 'Hours' | 'Minutes';
  isTransformationSelected: boolean;
  assetType2?: Array<BackFillDataRequestIngestionTemplatesEnum>;
  dataOverwriteConsent: boolean;
}

export interface UseActivityLogsFormResponse {
  activityLogsFormState: ActivityLogsFormState;
  handleDatePreferenceChange: (val: string) => void;
  handleDateChange: (val: [string, string]) => void;
  handleOffsetValueChange: (val: string) => void;
  handleOffsetUnitChange: (val: 'Days' | 'Hours' | 'Minutes') => void;
  handleTransformationChange: (val: string) => void;
  handleAssetTypeChange: (val: Array<string>) => void;
  handleDataOverwriteConsentChange: (val: boolean) => void;
  isSubmitEnabled: boolean;
  disableDatesForCreateActivityLogsModal: [string, string];
}
