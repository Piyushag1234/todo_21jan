export const API_BASE_URL = '/api/recon/ultimatum/public/business_hierarchy/v2';

export const COMMON_HEADERS = {
  'x-clear-node-type': 'WORKSPACE',
  'x-cleartax-country': 'in',
  'x-cleartax-product': 'GL_STREAM',
  'x-cleartax-source': 'APPCLEAR',
  'x-recon-mode': 'GL_STREAM',
};

export const NODE_TYPES = {
  PAN: 'PAN',
  GSTIN: 'GSTIN',
} as const;

export const FIELD_LABEL_MAP: Record<string, string> = {
  companycode: 'Company Code',
  businessplace: 'Business Place',
  profitcenter: 'Profit Center',
  costcenter: 'Cost Center',
  division: 'Division',
  company_code: 'Company Code',
  business_place: 'Business Place',
  profit_center: 'Profit Center',
  cost_center: 'Cost Center',
};

export const OPERATOR_LABEL_MAP: Record<string, string> = {
  EQ: '=',
  NEQ: '!=',
  GT: '>',
  LT: '<',
  GTE: '>=',
  LTE: '<=',
};
