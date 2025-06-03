import { UpdateRequestStatusEnum } from '@/clients/one-integration-api';

export const DATE_TYPE_MAPPER = {
  POSTING_DATE: {
    value: 'Posting Date',
  },
  CREATED_AT: {
    value: 'Created/Modified Date',
  },
};

export const TRIGGER_TYPE_MAPPER = {
  MANUAL: {
    value: 'Manual',
  },
  SYSTEM: {
    value: 'System',
  },
};

export const DATA_TYPE_MAPPER = {
  DATA_EXTRACTION: {
    value: 'Data Extraction',
  },
  DATA_QUALITY: {
    value: 'Data Quality',
  },
  TRANSFORMATION_ONLY: {
    value: 'Transformation Only',
  },
};

export const ARTEFACT_MAPPER = {
  PURCHASE: {
    value: 'PR',
    tagVariant: 'purple',
  },
  SALES: {
    value: 'SR',
    tagVariant: 'primary',
  },
  GENERAL_LEDGER: {
    value: 'GL',
    tagVariant: 'primary',
  },
  TDSV2_PAYABLE: {
    value: 'TDS-Payable',
    tagVariant: 'rose',
  },
  TDSV2_PR: {
    value: 'TDS-PR',
    tagVariant: 'rose',
  },
  AP_INDIA_PROFIT_CENTER: {
    value: 'Profit Center',
    tagVariant: 'blue-grey',
  },
  AP_INDIA_INTERNAL_ORDER: {
    value: 'Internal Order',
    tagVariant: 'orange',
  },
  AP_INDIA_GL_ACCOUNT: {
    value: 'GL',
    tagVariant: 'blue-aqua',
  },
  AP_INDIA_COST_CENTER: {
    value: 'Cost Center',
    tagVariant: 'indigo',
  },
};

export const NON_MONEY_NUMERIC_COLS = [''];

export const ACTIVITY_LOGS_COLUMNS = ['type', 'triggerType', 'artefacts', 'dateType', 'action'];

export const enum TagVariants {
  'primary' = 'primary',
  'success' = 'success',
  'warning' = 'warning',
  'critical' = 'critical',
  'blue_grey' = 'blue-grey',
}

export const enum ActivityLogsStatusKeys {
  STARTED = 'STARTED',
  COMMAND_ENQUEUED = 'COMMAND_ENQUEUED',
  QUEUED = 'QUEUED',
  ADVANCE_INGESTION_TRIGGERED = 'ADVANCE_INGESTION_TRIGGERED',
  AIRFLOW_TRIGGERED = 'AIRFLOW_TRIGGERED',
  FAILED = 'FAILED',
  COMPLETED = 'COMPLETED',
  DISCARDED = 'DISCARDED',
  IN_PROGRESS = 'IN_PROGRESS',
  PICKED = 'PICKED',
  TIMED_OUT = 'TIMED_OUT',
  NOT_PICKED = 'NOT_PICKED',
  RETRY_MAX_REACHED = 'RETRY_MAX_REACHED',
  DATA_FETCH_COMPLETED = 'DATA_FETCH_COMPLETED',
  TRANSFORMATION_STARTED = 'TRANSFORMATION_STARTED',
  TRANSFORMATION_COMPLETED = 'TRANSFORMATION_COMPLETED',
  INGESTION_STARTED = 'INGESTION_STARTED',
  INGESTION_COMPLETED = 'INGESTION_COMPLETED',
}

export const ActivityLogsStatusConfig = {
  [ActivityLogsStatusKeys.STARTED]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
  [ActivityLogsStatusKeys.COMMAND_ENQUEUED]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
  [ActivityLogsStatusKeys.QUEUED]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
  [ActivityLogsStatusKeys.ADVANCE_INGESTION_TRIGGERED]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
  [ActivityLogsStatusKeys.AIRFLOW_TRIGGERED]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
  [ActivityLogsStatusKeys.FAILED]: {
    value: 'Failed',
    variant: TagVariants.critical,
  },
  [ActivityLogsStatusKeys.COMPLETED]: {
    value: 'Completed',
    variant: TagVariants.success,
  },
  [ActivityLogsStatusKeys.DISCARDED]: {
    value: 'Discarded',
    variant: TagVariants.warning,
  },
  [ActivityLogsStatusKeys.IN_PROGRESS]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
  [ActivityLogsStatusKeys.PICKED]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
  [ActivityLogsStatusKeys.TIMED_OUT]: {
    value: 'Timed Out',
    variant: TagVariants.critical,
  },
  [ActivityLogsStatusKeys.NOT_PICKED]: {
    value: 'Not Picked',
    variant: TagVariants.warning,
  },
  [ActivityLogsStatusKeys.RETRY_MAX_REACHED]: {
    value: 'Failed',
    variant: TagVariants.critical,
  },
  [ActivityLogsStatusKeys.DATA_FETCH_COMPLETED]: {
    value: 'Completed',
    variant: TagVariants.success,
  },
  [ActivityLogsStatusKeys.TRANSFORMATION_STARTED]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
  [ActivityLogsStatusKeys.TRANSFORMATION_COMPLETED]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
  [ActivityLogsStatusKeys.INGESTION_STARTED]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
  [ActivityLogsStatusKeys.INGESTION_COMPLETED]: {
    value: 'Processing',
    variant: TagVariants.primary,
  },
} as const;

export const getStatusTagRenderConfig = () => {
  return new Map(
    Object.entries(ActivityLogsStatusConfig).map(([key, config]) => [
      key as ActivityLogsStatusKeys,
      {
        label: config.value,
        variant: config.variant,
      },
    ]),
  );
};

export const enum ActivityLogsBreakdownStatusKeys {
  COMPLETED = 'COMPLETED',
  NA = 'NA',
  FAILED = 'FAILED',
  'IN PROGRESS' = 'IN PROGRESS',
}

export const ActivityLogsBreakdownStatusConfig = {
  [ActivityLogsBreakdownStatusKeys.COMPLETED]: {
    value: 'Completed',
    tagVariant: 'success',
  },
  [ActivityLogsBreakdownStatusKeys.NA]: {
    value: 'N/A',
    tagVariant: 'primary',
  },
  [ActivityLogsBreakdownStatusKeys.FAILED]: {
    value: 'Failed',
    tagVariant: 'critical',
  },
  [ActivityLogsBreakdownStatusKeys['IN PROGRESS']]: {
    value: 'Processing',
    tagVariant: 'primary',
  },
};

export const getBreakdownStatusTagRenderConfig = () => {
  return new Map(
    Object.entries(ActivityLogsBreakdownStatusConfig).map(([key, config]) => [
      key as ActivityLogsBreakdownStatusKeys,
      {
        label: config.value,
        variant: config.tagVariant,
      },
    ]),
  );
};

export const ViewOrDownloadDataZipEnabledStatuses = [
  UpdateRequestStatusEnum.DataFetchCompleted,
  UpdateRequestStatusEnum.TransformationStarted,
  UpdateRequestStatusEnum.TransformationCompleted,
  UpdateRequestStatusEnum.IngestionStarted,
  UpdateRequestStatusEnum.IngestionCompleted,
  UpdateRequestStatusEnum.Completed,
  UpdateRequestStatusEnum.Failed,
  UpdateRequestStatusEnum.RetryMaxReached,
];
