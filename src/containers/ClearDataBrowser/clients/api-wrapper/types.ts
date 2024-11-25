import { GenerateRLSTokenV2Request, SelectQueryRequest } from 'clients/data-browser-api';
import { columnType } from 'components/Filter/types';
import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { RendererType } from 'containers/ClearDataBrowser/renderer/types';

export interface GetTablePayload {
  xWorkspaceId: string;
  xOrganisationId: string;
  dataType?: string;
  viewType?: string;
}

export interface DownloadReportPayload {
  taskId: string;
  xWorkspaceId: string;
  xOrganisationId: string;
  xTenantName: Tenant;
}

export interface GetTableV2Payload {
  xWorkspaceId: string;
  xOrganisationId: string;
  xTenantName: Tenant;
  componentType: 'SUMMARY' | 'VIEW';
  dataType?:
    | 'GL'
    | 'SALES_LINE'
    | 'PURCHASE_LINE'
    | 'GL_VS_SR_MATCHING'
    | 'GL_VS_PR_MATCHING'
    | 'REV_GL_VS_SR_MATCHING'
    | 'EXP_GL_VS_PR_MATCHING'
    | 'GL_VS_TDP_MATCHING'
    | 'TABLE_4_GLOBAL'
    | 'TABLE_4_SNAPSHOT'
    | 'TDS_26AS'
    | 'TDS_TRL';
}

export interface FetchTableDataPayload {
  xWorkspaceId: string;
  xOrganisationId: string;
  xTenantName: Tenant;
  selectQueryRequest: SelectQueryRequest;
  rlsToken: string;
}

export interface GetTableResponse {
  status: string;
  value: ResponseObject[];
  requestId: string;
}

export interface ColumnMetadata {
  displayName: string;
  columnType: columnType;
}

export interface ColumnConfig {
  displayName: string;
  icon: string | null;
  columnWidth: string | null;
  order: number;
  horizontalAlign: string;
  hidden: boolean;
  clickable: boolean;
  checkbox: boolean;
  fixed: 'left' | 'right' | undefined;
  numeric: boolean;
  rendererType: RendererType;
}

interface Schema {
  columnIndices: { [key: string]: number };
  dialect: string;
  columnMetadata: { [key: string]: ColumnMetadata };
  columns: string[];
  _sortedColumns: string | null;
}

interface View {
  id: string;
  name: string;
  viewType: string;
  displayColumns: string[];
  pivotColumns: string[];
  sortKeys: string[];
  filters: string | null;
  aggregations: { [key: string]: string };
  baseQueryType: string | null;
  sqlQuery: string | null;
}

interface ResponseObject {
  id: string;
  displayName: string;
  ingestionTenant: string;
  schema: Schema;
  defaultView: string | null;
  views: View[];
  rowLimit: number;
  columnConfig: { [key: string]: ColumnConfig };
}

export interface GetRlsRequest {
  xWorkspaceId: string;
  xOrganisationId: string;
  RlsRequest: GenerateRLSTokenV2Request;
  xClearNodeId?: string;
  xClearNodeType?: string;
  xTenantName: Tenant;
}

export const rlsHeaderName = 'x-rls-token';
