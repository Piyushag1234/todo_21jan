export interface BusinessNode {
  nodeId: string;
  nodeType: string;
  nodeName: string;
  pan?: string;
  gstin?: string;
  branchCode?: string;
  dataType: string;
  mappings?: Record<string, any>;
  children?: BusinessNode[];
}

export interface TableRowData {
  key: string;
  nodeId: string;
  nodeType: string;
  name: string;
  pan?: string;
  gstin?: string;
  branchCode?: string;
  dataType: string;
  mappings?: Record<string, any>;
  children?: TableRowData[];
}

export interface EditState {
  isOpen: boolean;
  record: TableRowData | null;
}
