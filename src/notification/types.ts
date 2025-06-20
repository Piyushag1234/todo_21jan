import { ReactNode } from 'react';

export interface PullsNotification {
  activityType: EventTypes;
  activityStatus: NotificationType;
  id: string;
  meta: Record<string, any>; // any as type cannot be determined here
}
export enum NotificationType {
  SUCCESS = 'SUCCESS',
  FAILURE = 'FAILURE',
  IN_PROGRESS = 'IN_PROGRESS',
  INFO = 'INFO',
  WARNING = 'WARNING',
  PROCESSING = 'PROCESSING',
  FAILED = 'FAILED',
  CREATED = 'CREATED',
}

export enum EventTypes {
  PULL_DOWNLOAD = 'PULL_DOWNLOAD',
  ACTIVITY_CREATED = 'ACTIVITY_CREATED',
  ACTIVITY_COMPLETED = 'ACTIVITY_COMPLETED',
  PULL_TRIGGER = 'PULL_TRIGGER',
  MATCHING_TRIGGER = 'MATCHING_TRIGGER',
  MATCHING = 'MATCHING',
  ACTIVITY_DISCARDED = 'ACTIVITY_DISCARDED',
  VENDOR_CREATE = 'VENDOR_CREATE',
  VENDOR_EDIT = 'VENDOR_EDIT',
  VENDOR_DELETE = 'VENDOR_DELETE',
  VENDOR_DOWNLOAD = 'VENDOR_DOWNLOAD',
  DATA_OVERVIEW_REPORT_DOWNLOAD = 'DATA_OVERVIEW_REPORT_DOWNLOAD',
  REPORT_DOWNLOAD = 'REPORT_DOWNLOAD',
  DISCARD_RECORDS_COMPLETED = 'DISCARD_RECORDS_COMPLETED',
  RECOVER_DOCS_COMPLETED = 'RECOVER_DOCS_COMPLETED',
  DATA_BROWSER_GL_DOWNLOAD = 'DATA_BROWSER_GL_DOWNLOAD',
  INGESTION_ERROR_REPORT_DOWNLOAD = 'INGESTION_ERROR_REPORT_DOWNLOAD',
  ONE_INTEGRATION_BULK_COMMAND_DOWNLOAD = 'ONE_INTEGRATION_BULK_COMMAND_DOWNLOAD',
  DATA_BROWSER_GL_RECON_CONFIG_SETTINGS_DOWNLOAD = 'DATA_BROWSER_GL_RECON_CONFIG_SETTINGS_DOWNLOAD',
}

export interface NotificationPayload {
  activityType: EventTypes;
  activityStatus: NotificationType;
  id: string;
  meta: Record<string, any>; // any as type cannot be determined here
}

export type Message = {
  [key: string]: Record<string, string>;
};

export interface NotificationConfig {
  title: string;
  content?: ReactNode;
  heading?: ReactNode;
  headingIcon?: ReactNode;
  type: keyof typeof NotificationType;
  action?: ReactNode;
  duration?: number;
}
