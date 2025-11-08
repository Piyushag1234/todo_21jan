export enum DataViewerViews {
  'TRIAL_BALANCE' = 'trialBalance',
  'GENERAL_LEDGER' = 'generalLedger',
  'PURCHASE_REGISTER' = 'purchaseRegister',
  'SALES_REGISTER' = 'salesRegister',
  'SALES_REGISTER_DOC_LEVEL' = 'salesRegisterDocLevel',
}
export enum DATA_BROWSER_DATA_TYPES {
  'GL' = 'GL',
  'GL_VS_PR_MATCHING_DOCUMENT' = 'GL_VS_PR_MATCHING_DOCUMENT',
  'GL_VS_SR_MATCHING_DOCUMENT' = 'GL_VS_SR_MATCHING_DOCUMENT',
  'GL_VS_PR_MATCHING_SUMMARY' = 'GL_VS_PR_MATCHING_SUMMARY',
  'GL_VS_SR_MATCHING_SUMMARY' = 'GL_VS_SR_MATCHING_SUMMARY',
  'SALES_LINE' = 'SALES_LINE',
  'PURCHASE_LINE' = 'PURCHASE_LINE',
}

export enum DATA_BROWSER_VIEW_TYPES {
  'GL' = 'GL',
  'TRAIL_BALANCE' = 'TRAIL_BALANCE',
  'SUMMARY' = 'SUMMARY',
  'DOCUMENT' = 'DOCUMENT',
}

// It will be moved to a separate repo
export enum Product {
  'GL_STREAM' = 'GL_STREAM',
}
