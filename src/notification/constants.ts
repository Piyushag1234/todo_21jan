import { Message, EventTypes, NotificationType } from './types';

export const Tenant = {
  RECONSETTINGS: 'RECONSETTINGS',
};

export const title: Message = {
  [EventTypes.PULL_DOWNLOAD]: {
    [NotificationType.SUCCESS]: 'Downloading data completed',
    [NotificationType.FAILURE]: 'Downloading data failed',
    [NotificationType.FAILED]: 'Downloading data failed',
  },
  [EventTypes.PULL_TRIGGER]: {
    [NotificationType.IN_PROGRESS]: 'Downloading data in progress',
  },
  [EventTypes.ACTIVITY_CREATED]: {
    [NotificationType.SUCCESS]: 'Importing General ledger',
    [NotificationType.IN_PROGRESS]: 'Importing General ledger',
  },
  [EventTypes.ACTIVITY_COMPLETED]: {
    [NotificationType.SUCCESS]: 'General ledger imported',
    [NotificationType.FAILURE]: 'General ledger import failed. Try again.',
    [NotificationType.FAILED]: 'General ledger import failed. Try again.',
  },
  [EventTypes.DATA_OVERVIEW_REPORT_DOWNLOAD]: {
    [NotificationType.SUCCESS]: 'Data overview report generated',
    [NotificationType.FAILURE]: 'Unable to generate data overview report',
    [NotificationType.FAILED]: 'Unable to generate data overview report',
    [NotificationType.IN_PROGRESS]: 'Generating Data overview report',
  },
  [EventTypes.REPORT_DOWNLOAD]: {
    [NotificationType.SUCCESS]: 'Bulk report generated',
    [NotificationType.FAILURE]: 'Download failed please try again',
    [NotificationType.FAILED]: 'Download failed please try again',
    [NotificationType.IN_PROGRESS]: 'Generating bulk report',
  },
  [EventTypes.DISCARD_RECORDS_COMPLETED]: {
    [NotificationType.SUCCESS]: 'Documents deleted',
    [NotificationType.FAILURE]: 'Documents could not be deleted',
    [NotificationType.FAILED]: 'Documents could not be deleted',
    [NotificationType.IN_PROGRESS]: 'Deleting documents',
  },
  [EventTypes.RECOVER_DOCS_COMPLETED]: {
    [NotificationType.SUCCESS]: 'Documents restored',
    [NotificationType.FAILURE]: 'Documents could not be restored, please try again',
    [NotificationType.FAILED]: 'Documents could not be restored, please try again',
    [NotificationType.IN_PROGRESS]: 'Restoring documents',
  },
  [EventTypes.DATA_BROWSER_GL_DOWNLOAD]: {
    [NotificationType.IN_PROGRESS]: 'Downloading file',
    [NotificationType.PROCESSING]: 'Downloading file',
    [NotificationType.SUCCESS]: 'Ready to download',
    [NotificationType.FAILED]: 'File could not be downloaded',
  },
  [EventTypes.DATA_BROWSER_GL_RECON_CONFIG_SETTINGS_DOWNLOAD]: {
    [NotificationType.IN_PROGRESS]: 'Downloading file',
    [NotificationType.PROCESSING]: 'Downloading file',
    [NotificationType.SUCCESS]: 'Ready to download',
    [NotificationType.FAILED]: 'File could not be downloaded',
  },
  [EventTypes.INGESTION_ERROR_REPORT_DOWNLOAD]: {
    [NotificationType.SUCCESS]: 'Ingestion error report downloaded',
    [NotificationType.FAILURE]: 'Ingestion error report could not be downloaded',
    [NotificationType.FAILED]: 'Ingestion error report could not be downloaded',
    [NotificationType.IN_PROGRESS]: 'Downloading ingestion error report',
  },
  [EventTypes.ONE_INTEGRATION_BULK_COMMAND_DOWNLOAD]: {
    [NotificationType.IN_PROGRESS]: 'Downloading bulk download report',
    [NotificationType.SUCCESS]: 'Bulk download report downloaded',
    [NotificationType.FAILURE]: 'Bulk download report could not be downloaded',
  },
};

export const reconSettingsTitle: Message = {
  [EventTypes.ACTIVITY_CREATED]: {
    [NotificationType.SUCCESS]: 'Importing GL Recon Settings',
    [NotificationType.IN_PROGRESS]: 'Importing GL Recon Settings',
  },
  [EventTypes.ACTIVITY_COMPLETED]: {
    [NotificationType.SUCCESS]: 'GL Recon Settings imported',
    [NotificationType.FAILURE]: 'GL Recon Settings import failed. Try again.',
    [NotificationType.FAILED]: 'GL Recon Settings import failed. Try again.',
  },
};

export const hasAction: Record<string, Record<string, boolean>> = {
  [EventTypes.PULL_DOWNLOAD]: {
    [NotificationType.SUCCESS]: true,
    [NotificationType.FAILURE]: true,
    [NotificationType.FAILED]: true,
  },
  [EventTypes.PULL_TRIGGER]: {
    [NotificationType.IN_PROGRESS]: true,
  },
  [EventTypes.ACTIVITY_CREATED]: {
    [NotificationType.SUCCESS]: false,
    [NotificationType.IN_PROGRESS]: false,
  },
  [EventTypes.ACTIVITY_COMPLETED]: {
    [NotificationType.SUCCESS]: false,
    [NotificationType.FAILURE]: false,
    [NotificationType.FAILED]: false,
  },
  [EventTypes.DATA_OVERVIEW_REPORT_DOWNLOAD]: {
    [NotificationType.SUCCESS]: true,
    [NotificationType.FAILURE]: false,
    [NotificationType.FAILED]: false,
  },
  [EventTypes.REPORT_DOWNLOAD]: {
    [NotificationType.SUCCESS]: true,
    [NotificationType.FAILURE]: false,
    [NotificationType.FAILED]: false,
  },
  [EventTypes.DATA_BROWSER_GL_DOWNLOAD]: {
    [NotificationType.SUCCESS]: true,
    [NotificationType.FAILED]: false,
  },
  [EventTypes.INGESTION_ERROR_REPORT_DOWNLOAD]: {
    [NotificationType.SUCCESS]: true,
    [NotificationType.FAILED]: false,
  },
  [EventTypes.ONE_INTEGRATION_BULK_COMMAND_DOWNLOAD]: {
    [NotificationType.SUCCESS]: true,
    [NotificationType.FAILED]: false,
  },
  [EventTypes.DATA_BROWSER_GL_RECON_CONFIG_SETTINGS_DOWNLOAD]: {
    [NotificationType.SUCCESS]: true,
    [NotificationType.FAILED]: false,
  },
};
