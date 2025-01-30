// types
import { CurrentMatchingInfoNodeTypeEnum } from '@cleartax/clear-recon-ui-core';

export interface IngestionDrawerProps {
  setIsIngestionDrawerOpen: (value: boolean) => void;
  ingestionTenant: string;
  orgId?: string;
  externalNodeId?: string;
  externalNodeType?: CurrentMatchingInfoNodeTypeEnum;
  product?: string;
  multiGstin?: boolean;
  ingestionAxiosHeader?: { [key: string]: string | undefined };
  returnPeriodStart?: string;
  returnPeriodEnd?: string;
}
