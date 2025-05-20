export type TableType =
  | 'GL'
  | 'SALES_LINE'
  | 'PURCHASE_LINE'
  | 'GL_VS_SR_MATCHING'
  | 'GL_VS_PR_MATCHING'
  | 'REV_GL_VS_SR_MATCHING'
  | 'EXP_GL_VS_PR_MATCHING'
  | 'GL_VS_TDP_MATCHING'
  | 'TABLE_4_GLOBAL'
  | 'TABLE_4_SNAPSHOT'
  | 'TDS_26AS'
  | 'TDS_TRL'
  | 'GOVT_GSTR1_DOCS'
  | 'GOVT_GSTR1_SUMMARY'
  | 'GOVT_GSTR3B_SUMMARY'
  | 'TDS_26AS_VS_TRL_MATCHING_SUMMARY'
  | 'TDS_26AS_VS_TRL_MATCHING_DOCUMENT'
  | 'TDS_26AS_VS_TRL_DEDUCTOR'
  | 'GOVT_GSTR9_8A_DOCS'
  | 'GOVT_GSTR2B_DOCS'
  | 'GOVT_GSTR2B_SUMMARY'
  | 'GOVT_GSTR2A_DOCS'
  | 'GOVT_GSTR1_LINE'
  | 'GOVT_GSTR2A_LINE'
  | 'GOVT_GSTR2B_LINE'
  | 'G1_VS_3B_BOOKS'
  | 'G2B_VS_3B_BOOKS'
  | 'G2A_VS_3B_BOOKS'
  | 'MY_SALES'
  | 'MY_EINV_VS_SR'
  | 'MY_PURCHASE'
  | 'MY_EINV_VS_PR'
  | 'GOVT_IMS_DOCS'
  | 'GOVT_IMS_SUMMARY'
  | 'RECON_2B_VS_PR_MATCHING_DOCUMENT'
  | 'RECON_2B_VS_PR_MATCHING_SUMMARY'
  | 'RECON_2B_VS_PR_VENDOR_VIEW'
  | 'IMS_DOCUMENT'
  | 'G1_HSN_SUMMARY';

export enum Tenant {
  GL_STREAM = 'GL_STREAM',
}

export type NodeType =
  | 'WORKSPACE'
  | 'ORGANISATION'
  | 'PAN'
  | 'TIN'
  | 'GSTIN'
  | 'URP'
  | 'TAN'
  | 'VAT'
  | 'BRANCH_L2'
  | 'BRANCH'
  | 'PARTY'
  | 'CONTACT'
  | 'COMMUNICATION_TEMPLATE'
  | 'PAYMENT_DETAIL';

export type OneIntegrationTableType = 'ONE_INTEGRATION_REQUEST' | 'ONE_INTEGRATION_COMMAND';

export type OneIntegrationCommandPresignedUrlParams = {
  cookie: string;
  xWorkspaceId: string;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
};

export type OneIntegrationRequestLevelDownloadParams = {
  cookie: string;
  xWorkspaceId: string;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
};

export type OneIntegrationTriggerManualCommandParams = {
  cookie: string;
  xWorkspaceId: string;
  xUserId: string;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
};

export type OneIntegrationAbortTriggerParams = {
  cookie: string;
  xWorkspaceId: string;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
};

export type OneIntegrationCreateNewActivityParams = {
  cookie: string;
  xWorkspaceId: string;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
};

export type OneIntegrationDbtLogsByCommandParams = {
  cookie: string;
  xWorkspaceId: string;
  xUserId: string;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
};
