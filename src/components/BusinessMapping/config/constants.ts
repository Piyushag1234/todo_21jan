export const NODE_TYPES = {
  PAN: 'PAN',
  GSTIN: 'GSTIN',
} as const;

export const TABLE_HEADER_ROW_HEIGHT = 44;
export const TABLE_TOP_PADDING = 16;
export const BOTTOM_PADDING = 16;

export const AVAILABLE_FIELDS = [
  { label: 'Company Code', value: 'companycode' },
  { label: 'Business Place', value: 'businessplace' },
  { label: 'Profit Center', value: 'profitcenter' },
  { label: 'Business Area', value: 'businessarea' },
];

export const FIELD_LABEL_MAP: Record<string, string> = {
  companycode: 'Company Code',
  businessplace: 'Business Place',
  profitcenter: 'Profit Center',
  businessarea: 'Business Area',
  company_code: 'Company Code',
  business_place: 'Business Place',
  profit_center: 'Profit Center',
  business_area: 'Business Area',
};

export const OPERATOR_LABEL_MAP: Record<string, string> = {
  EQ: '=',
  NEQ: '!=',
  GT: '>',
  LT: '<',
  GTE: '>=',
  LTE: '<=',
};
