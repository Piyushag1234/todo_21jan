// clients
import {
  BackFillDataRequestIngestionTemplatesEnum,
  BackFillDataRequestPreferredExtractionDateTypeEnum,
} from '@/clients/one-integration-api';

export const ReverseDatePreferenceMap: Record<BackFillDataRequestPreferredExtractionDateTypeEnum, string> = {
  [BackFillDataRequestPreferredExtractionDateTypeEnum.CreatedAt]: 'Created/Modified date',
  [BackFillDataRequestPreferredExtractionDateTypeEnum.PostingDate]: 'Posting date',
};

export const ReverseDatePreferenceOptions = Object.values(ReverseDatePreferenceMap);

export const DatePreferenceMap: Record<string, BackFillDataRequestPreferredExtractionDateTypeEnum> = {
  'Created/Modified date': BackFillDataRequestPreferredExtractionDateTypeEnum.CreatedAt,
  'Posting date': BackFillDataRequestPreferredExtractionDateTypeEnum.PostingDate,
};

export const ActivityLogsAssetTypeOptions = [
  {
    value: BackFillDataRequestIngestionTemplatesEnum.Purchase,
    label: 'Purchase',
  },
  {
    value: BackFillDataRequestIngestionTemplatesEnum.Sales,
    label: 'Sales',
  },
  {
    value: BackFillDataRequestIngestionTemplatesEnum.GeneralLedger,
    label: 'General Ledger',
  },
  {
    value: BackFillDataRequestIngestionTemplatesEnum.Tdsv2Payable,
    label: 'TDS Payable',
  },
];
