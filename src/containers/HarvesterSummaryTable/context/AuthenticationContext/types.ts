import { TranslateFunc } from 'containers/HarvesterSummaryTable/types';

export interface AuthenticationContextState {
  workspaceId: string;
  orgId: string;
  userId: string;
  mode: string;
  productName: string;
  businessHierarchyNodeIdList: string[];
  businessHierarchyNodeType: string;
  businessNodeIdentifiersList?: string[];
  t: TranslateFunc;
}

export interface AuthenticationContextProps extends AuthenticationContextState {
  children: React.ReactElement;
}
