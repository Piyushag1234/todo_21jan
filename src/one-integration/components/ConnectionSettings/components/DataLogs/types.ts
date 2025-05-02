import { tagVariant } from '@cleartax/mint';

export interface TableRowData {
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
  commandId?: string;
  commandType?: string;
  erpInstanceId?: string;
  metadata?: { [key: string]: string };
  status?: string;
  outputFiles?: Array<OutputFileProps>;
}
export interface OutputFileProps {
  name: string;
  s3Url: string;
}
export interface StatusDetailsResponse {
  variant: tagVariant;
  text: string;
}
export interface DataLogTableColumnConfigProps {
  listOfFiles: Array<OutputFileProps>;
  handleListDownload: (commandId: string) => void;
  handleDownload: (url: string) => void;
  copyText: (msg: string) => void;
}
