import { useState } from 'react';
import { DownloadResponse, ExportControllerApi } from 'clients/data-browser-api';
import { Tenant } from '../components/tables/TableContainer/types';
import { exportController } from '../queries/exportController';
import { useOpenApiV2 } from '@cleartax/mint';
import { download } from '../clients/api-wrapper';
import { downloadFile } from '../utils/queryUtils';
import { DownloadReportPayload } from '../clients/api-wrapper/types';
import * as Sentry from '@sentry/browser';
import { ERROR_MESSAGE_MAPPING, S3_LINK_NOT_FOUND } from '../constants/errorCode';

export const useDownload = () => {
  const [loadingFile, setLoadingFile] = useState(false);
  const [downloadError, setDownloadError] = useState<Error | null | unknown>(null);

  const {
    callOpenApi: downloadReport,
    loading: loadingReport,
    error,
  } = useOpenApiV2<ExportControllerApi, DownloadResponse, DownloadReportPayload>(
    exportController,
    download,
    async (response) => {
      const { preSignedUrl: s3Url, fileName } = response || {};
      if (s3Url) {
        setLoadingFile(true);
        try {
          await downloadFile(s3Url, fileName);
        } catch (e) {
          setDownloadError(e);
          Sentry.captureException(e);
        } finally {
          setLoadingFile(false);
        }
      }

      if (!!response && !s3Url) {
        const error = { errorCode: S3_LINK_NOT_FOUND, errorMsg: ERROR_MESSAGE_MAPPING[S3_LINK_NOT_FOUND] };
        setDownloadError(error);
        Sentry.captureException(new Error(error.errorMsg));
      }
    },
  );

  const handleReportDownload = (taskId: string, xOrganisationId: string, xWorkspaceId: string, xTenantName: Tenant) => {
    setDownloadError(null);
    downloadReport({
      taskId,
      xWorkspaceId,
      xOrganisationId,
      xTenantName,
    });
  };

  return {
    handleReportDownload,
    loading: loadingFile || loadingReport,
    generateReportError: error,
    downloadError: downloadError,
  };
};
