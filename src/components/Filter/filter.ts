import { Expression } from 'containers/ClearDataBrowser/types/Expression';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';
import { opIsBoolean, opIsUnary, textSearchBinaryOpsSet } from './filterExp';
import { CombinedOp, FilterInterface } from './types';
import { FieldDataTypeEnum } from 'clients/data-browser-api';

export const MATCH_CASE_BY_DEFAULT_ENABLED = true;
export const getDefaultFilter = (op?: LogicalOp) => {
  return {
    exp: Expression.FILTER,
    logicalOp: op || LogicalOp.AND,
    lhs: {
      type: FieldDataTypeEnum.String,
      columnName: '',
    },
    rhs: {
      value: '',
    },
    comparisonOp: 'EQ',
    config: undefined,
  };
};

export const isFilterValid = (filter: FilterInterface) => {
  if (!(filter.comparisonOp && filter.lhs.columnName)) {
    return false;
  }
  if (!(opIsUnary(filter.comparisonOp) || opIsBoolean(filter.comparisonOp)) && filter.rhs == undefined) {
    return false;
  }
  return true;
};



export const isColumnTypeText = (columnType?: FieldDataTypeEnum) => {
  return columnType && [FieldDataTypeEnum.String, FieldDataTypeEnum.ArrayString].includes(columnType);
};

export const getConfigForOperators = (op: CombinedOp,matchCaseByDefault:boolean=true,columnType?: FieldDataTypeEnum) => {
  if (textSearchBinaryOpsSet.has(op)) return { isMatchingCase: matchCaseByDefault };
  if(isColumnTypeText(columnType)){
    if((op==='EQ'||op==='NE' )){
      return { isMatchingCase: matchCaseByDefault };
    }
  }
  return undefined;
};
