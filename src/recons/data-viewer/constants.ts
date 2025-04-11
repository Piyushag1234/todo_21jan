export enum ComponentType {
  SUMMARY = 'SUMMARY',
  VIEW = 'VIEW',
}

export enum DataBrowserTableIdempotentKey {
  DOCUMENT = 'DOCUMENT',
  SUMMARY = 'SUMMARY',
}

export enum DataBrowserTableTenant {
  GL_STREAM = 'GL_STREAM',
}

export enum IngestionErrorReportDownloadType {
  GL_VS_PR_MATCHING = 'GL_VS_PR_INGESTION_ERROR',
  GL_VS_SR_MATCHING = 'GL_VS_SR_INGESTION_ERROR',
  REV_GL_VS_SR_MATCHING = 'REV_GL_VS_SR_INGESTION_ERROR',
}

export const DOWNLOAD_CONFIG = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'INGESTION_ERROR_REPORT_DOWNLOAD',
      product: 'GL_STREAM',
      tenant: 'GL_STREAM',
      orgId: sessionStorage.getItem('orgId'),
      workspaceId: sessionStorage.getItem('workspaceId'),
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'INGESTION_ERROR_REPORT_DOWNLOAD',
      product: 'GL_STREAM',
      tenant: 'GL_STREAM',
      orgId: sessionStorage.getItem('orgId'),
      workspaceId: sessionStorage.getItem('workspaceId'),
    },
  },
};
