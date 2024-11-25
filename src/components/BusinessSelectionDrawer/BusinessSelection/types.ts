export enum DATA_PULL_ORCHESTRATOR_TENANT {
  SALES_OVERVIEW = 'SALES_OVERVIEW',
  PURCHASE_OVERVIEW = 'PURCHASE_OVERVIEW',
}

export interface BusinessSelectionProps {
  tenant: DATA_PULL_ORCHESTRATOR_TENANT;
  product: string;
  onSuccess?: (dataPullActivityId: string) => void;
  onFail?: () => void;
  defaultSelectedValues?: {
    returnPeriod: [string, string];
    gstinNodeIds: string[];
  };
}
