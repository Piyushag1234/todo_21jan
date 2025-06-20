export type TableType =
  | 'GL'
  | 'SALES_LINE'
  | 'SALES_LINE_TRINO'
  | 'PURCHASE_LINE'
  | 'PURCHASE_LINE_TRINO'
  | 'GL_VS_SR_MATCHING'
  | 'GL_VS_PR_MATCHING'
  | 'REV_GL_VS_SR_MATCHING'
  | 'EXP_GL_VS_PR_MATCHING'
  | 'GL_VS_TDP_MATCHING'
  | 'TABLE_4_GLOBAL'
  | 'TABLE_4_SNAPSHOT'
  | 'TDS_26AS'
  | 'TDS_TRL'
  | 'TDS_PR'
  | 'GOVT_GSTR1_DOCS'
  | 'GOVT_GSTR1_SUMMARY'
  | 'GOVT_GSTR3B_SUMMARY'
  | 'TDS_26AS_VS_TRL_MATCHING_SUMMARY'
  | 'TDS_26AS_VS_TRL_MATCHING_DOCUMENT'
  | 'TDS_26AS_VS_TRL_MATCHING_SUMMARY_EXCEL'
  | 'TDS_26AS_VS_TRL_DEDUCTOR'
  | 'GOVT_GSTR9_8A_DOCS'
  | 'GOVT_GSTR2B_DOCS'
  | 'GOVT_GSTR2B_SUMMARY'
  | 'GOVT_GSTR2A_SUMMARY'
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
  | 'RECON_2B_VS_PR_MATCHING_METRICS'
  | 'IMS_DOCUMENT'
  | 'G1_HSN_SUMMARY'
  | 'RECON_IMS_VS_PR_MATCHING'
  | 'VENDOR_DETAILS'
  | 'PB_DOCUMENT'
  | 'G1_SECTION_LEVEL_SUMMARY'
  | 'GOVT_CASH_LEDGER'
  | 'GOVT_CREDIT_LEDGER'
  | 'G2A_SECTION_LEVEL_SUMMARY'
  | 'GOVT_GSTR4A_DOCS'
  | 'GOVT_ELECTRONIC_LEDGER'
  | 'MY_ERROR_REPORT'
  | 'GOVT_GSTR6_LINE'
  | 'GOVT_GSTR6A_LINE'
  | 'G2B_SECTION_LEVEL_SUMMARY'
  | 'KSA_EINV_VS_SR'
  | 'PB_INVOICE'
  | 'EWB_VS_SR_RECON'
  | 'EWB_VS_G1_RECON'
  | 'IND_IMS_RECON_SUB_BUCKET'
  | 'VENDOR_TRACKING'
  | 'RECON_IND_EWB_MATCHING_METRICS'
  | 'RECON_G1EINV_SR_METRICS'
  | 'IMS_SUPPLIER_DOCUMENT'
  | 'SALES_DATA_OVERVIEW'
  | 'TABLE_4_MERGED_EXCEL'
  | 'TDS_VENDOR_OVERRIDE'
  | 'TDS_KEYWORD_OVERRIDE'
  | 'TDS_GLCODE_BASE'
  | 'TDS_GLCODE_VENDOR_BASE'
  | 'TDS_VENDOR_BASE'
  | 'TDS_SECTION_THRESHOLD_SETTING'
  | 'TDS_USER_SECTION_THRESHOLD_SETTING'
  | 'TDS_RATIONALISATION_RECOMMENDATIONS'
  | 'TDS_SECTION_CODE_MAPPING'
  | 'TDS_LOWER_DEDUCTION_MAPPING'
  | 'TDS_NATURE_OF_REMITTANCE_MAPPING'
  | 'TDS_TAN_PAN_MAPPING'
  | 'TDS_APPLICABILTY_OF_RATE_MAPPING'
  | 'TDS_LDC'
  | 'TDS_PAN_INFO'
  | 'TDS_SECTION_PREDICTIONS'
  | 'RECON_2A_VS_PR_MATCHING_DOCUMENT'
  | 'RECON_8A_VS_PR_MATCHING_DOCUMENT'
  | 'RECON_6A_VS_PR_MATCHING_DOCUMENT'
  | 'RECON_2A_VS_PR_VENDOR_SUMMARY'
  | 'RECON_8A_VS_PR_VENDOR_SUMMARY'
  | 'RECON_6A_VS_PR_VENDOR_SUMMARY'
  | 'G1_GSTN_SUMMARY'
  | 'G2A_GSTN_SUMMARY'
  | 'GOVT_GSTR4A_LINE'
  | 'VENDOR_PREFERENCE'
  | 'GL_VS_PR_INGESTION_ERROR'
  | 'REV_GL_VS_SR_INGESTION_ERROR'
  | 'GL_VS_SR_INGESTION_ERROR'
  | 'VAT_SUMMARY'
  | 'VAT_SUMMARY_DETAIL'
  | 'GL_RECON_SETTINGS';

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
