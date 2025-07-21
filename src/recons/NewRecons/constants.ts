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
    return {
      matching_status: {
        values: [parentKey],
        filterType: 'checkbox',
      },
      sub_bucket: {
        values: [matchKey],
        filterType: 'checkbox',
      },
    };
  } else {
    return {
      matching_status: {
        values: [matchKey],
        filterType: 'checkbox',
      },
    };
  }
};

export enum NodeType {
  PAN = 'PAN',
  GSTIN = 'GSTIN',
}

export const rhsBusinessFilterKey = 'rhsDocumentFilter-gstinNodeId';
