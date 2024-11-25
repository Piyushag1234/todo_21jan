import { FieldConfigDataTypeEnum } from 'clients/data-browser-api';
import { CombinedOp } from './types';

const textOnlyBinaryOps: CombinedOp[] = [
  'IN',
  'NOT_IN',
  'BEGINS',
  'NOTBEGINS',
  'ENDS',
  'NOTENDS',
  'CONTAINS',
  'NOT_CONTAINS',
];

export const textSearchBinaryOpsSet = new Set(textOnlyBinaryOps);
const commonBinaryOps: CombinedOp[] = ['EQ', 'NE', 'GT', 'GTE', 'LT', 'LTE'];
const operatorWithArrayValues = ['IN', 'NOT_IN'];

const textOnlyOpsSet = new Set(textOnlyBinaryOps);
const binaryOps = commonBinaryOps.concat(textOnlyBinaryOps);
const binaryOpsSet = new Set(binaryOps);
export const unaryOps: CombinedOp[] = ['IS_NULL', 'NOT_NULL'];
const unaryOpsSet = new Set(unaryOps);

export const booleanOps: CombinedOp[] = ['IS_FALSE', 'IS_TRUE'];
const booleanOpsSet = new Set(booleanOps);
const ppOpMap = {
  EQ: '=',
  NE: '<>',
  GT: '>',
  GTE: '>=',
  LT: '<',
  LTE: '<=',
  IS_FALSE: 'is False',
  IS_TRUE: 'is True',
  IS_NULL: 'is empty',
  NOT_NULL: 'is not empty',
  BEGINS: 'starts with',
  NOTBEGINS: 'does not start with',
  ENDS: 'ends with',
  NOTENDS: 'does not end with',
  CONTAINS: 'contains',
  NOT_CONTAINS: 'does not contain',
  IN: 'in',
  NOT_IN: 'not in',
};

export const opWithArrayValues = (op: CombinedOp): boolean => {
  return operatorWithArrayValues.includes(op);
};

export const opIsTextOnly = (op: CombinedOp): boolean => {
  return textOnlyOpsSet.has(op);
};
export const opIsUnary = (op: CombinedOp): boolean => {
  return unaryOpsSet.has(op);
};
export const opIsBinary = (op: CombinedOp): boolean => {
  return binaryOpsSet.has(op);
};

export const opIsBoolean = (op: CombinedOp): boolean => {
  return booleanOpsSet.has(op);
};
const textOps = textOnlyBinaryOps.concat(commonBinaryOps).concat(unaryOps);
const numOps = commonBinaryOps.concat(unaryOps);
const booleanOpsList = booleanOps.concat(unaryOps);

export const columnTypeOps = (ct: FieldConfigDataTypeEnum): Array<CombinedOp> => {
  if (ct === FieldConfigDataTypeEnum.String || ct === FieldConfigDataTypeEnum.ArrayString) {
    return textOps;
  }
  if (ct === FieldConfigDataTypeEnum.Boolean) {
    return booleanOpsList;
  }

  return numOps;
};
export const opDisplayName = (op: CombinedOp): string => {
  return ppOpMap[op];
};
