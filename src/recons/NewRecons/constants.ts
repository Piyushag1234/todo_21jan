import { getDataViewPreFilters } from '../data-viewer/utils';

export enum MatchStatusEnum {
  Exact = 'exact',
  Suggested = 'suggested',
  Mismatch = 'mismatch',
  MissingLhs = 'missing_lhs',
  MissingRhs = 'missing_rhs',
  ManualGroup = 'manual_group',
  Manual = 'manual',
}

export const getViewDetailsNativeFiltes = (matchKey: string, parentKey: string) => {
  if (parentKey?.length && matchKey?.length) {
    return getDataViewPreFilters([
      {
        key: 'matching_status',
        type: 'STRING',
        op: 'EQ',
        value: parentKey as string,
        logicalOp: 'AND',
      },
      { key: 'sub_bucket', type: 'STRING', op: 'EQ', value: matchKey, logicalOp: 'AND' },
    ]);
  } else {
    return getDataViewPreFilters([
      {
        key: 'matching_status',
        type: 'STRING',
        op: 'EQ',
        value: matchKey,
        logicalOp: 'AND',
      },
    ]);
  }
};

export enum NodeType {
  PAN = 'PAN',
  GSTIN = 'GSTIN',
}

export const rhsBusinessFilterKey = 'rhsDocumentFilter-gstinNodeId';
