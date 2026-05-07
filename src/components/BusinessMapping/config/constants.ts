export const NODE_TYPES = {
  PAN: 'PAN',
  GSTIN: 'GSTIN',
} as const;

export const TABLE_HEADER_ROW_HEIGHT = 44;
export const TABLE_TOP_PADDING = 16;
export const BOTTOM_PADDING = 16;

export const OPERATOR_LABEL_MAP: Record<string, string> = {
  EQ: '=',
  NEQ: '!=',
  GT: '>',
  LT: '<',
  GTE: '>=',
  LTE: '<=',
};
