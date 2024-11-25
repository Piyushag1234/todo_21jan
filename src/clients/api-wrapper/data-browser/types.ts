export interface GetTablePayload {
  xWorkspaceId: string;
  xOrganisationId: string;
  dataType?: string;
  viewType?: string;
}

export interface TableViewsPayload {
  tableId: string;
  xWorkspaceId: string;
  xOrganisationId: string;
}
