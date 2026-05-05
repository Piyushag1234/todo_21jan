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
    label: 'PURCHASE',
  },
  {
    value: BackFillDataRequestIngestionTemplatesEnum.Sales,
    label: 'SALES',
  },
  {
    value: BackFillDataRequestIngestionTemplatesEnum.GeneralLedger,
    label: 'GENERAL LEDGER',
  },
  {
    value: BackFillDataRequestIngestionTemplatesEnum.Tdsv2Pr,
    label: 'TDS PR',
  },
];

export const OFFSET_UNITS_FOR_CREATED_AT = ['Minutes', 'Hours', 'Days'];
export const OFFSET_UNITS_FOR_POSTING_DATE = ['Days'];
