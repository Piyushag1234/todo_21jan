export const NODE_TYPES = {
  PAN: 'PAN',
  GSTIN: 'GSTIN',
} as const;

export const AVAILABLE_FIELDS = [
  { label: 'Company Code', value: 'companycode' },
  { label: 'Business Place', value: 'businessplace' },
  { label: 'Profit Center', value: 'profitcenter' },
  { label: 'Cost Center', value: 'costcenter' },
  { label: 'Division', value: 'division' },
];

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
