export interface DqReportDataType {
  s3Url?: string;
  name?: string;
}

export interface DqReportContainerProps {
  dqReportData: Array<DqReportDataType>;
}

export interface ShowDqReportProps {
  s3UrlToDownloadHtml: DqReportDataType;
}
