import * as Sentry from '@sentry/browser';
import axiosInstance from 'enterprise-shell-remote/AxiosInstance';
export const downloadFile = async (s3Url: string, fileName?: string, headers?: Record<string, any>) => {
  try {
    axiosInstance
      .get(s3Url, {
        headers: headers,
        responseType: 'blob',
      })
      .then((response: any) => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', fileName ?? `FileName.xlsx`);

        document.body.appendChild(link);
        link?.click();
        link?.parentNode?.removeChild?.(link);
      });
  } catch (e) {
    Sentry.captureException(e);
    return e;
  }
};
