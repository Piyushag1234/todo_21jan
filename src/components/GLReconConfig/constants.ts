export const GLReconConfigTenant = 'GL_STREAM';
export const GLReconConfigDataType = 'GL_RECON_SETTINGS';
export const GLReconConfigTableIdempotencyKey = 'GL_RECON_SETTINGS_VIEW';
export const GLReconConfigSettingsTemplateType = 'RECON_SETTINGS';
export const GLReconConfigSettingsTenantType = 'RECONSETTINGS';

export const GL_RECON_CONFIG_SETTINGS_DOWNLOAD_CONFIG = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_RECON_CONFIG_SETTINGS_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_RECON_CONFIG_SETTINGS_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
  exportName: 'RECON_SETTINGS',
};

export const BULK_UPDATE_ACTIVITY_ERROR_NOTIFICATION_MESSAGE = {
  message: 'Bulk update activity failed',
  description: 'Please try again.',
};

export const BULK_UPDATE_ERROR_NOTIFICATION_MESSAGE = {
  message: 'Bulk update failed',
  description: 'Please try again.',
};
