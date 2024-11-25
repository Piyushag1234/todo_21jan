import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { FieldDataTypeEnum, OrderByDirectionEnum, SelectQueryRequest } from 'clients/data-browser-api';
import { columnType } from 'components/Filter/types';
import { RendererType } from 'containers/ClearDataBrowser/renderer/types';
import {
  GetTablePayload,
  DownloadReportPayload,
  GetTableV2Payload,
  FetchTableDataPayload,
  GetTableResponse,
  ColumnMetadata,
  ColumnConfig,
  rlsHeaderName,
} from './types';
import { mockFilterInterface } from 'containers/ClearDataBrowser/query/mockData';
import { ComparisonOp } from 'containers/ClearDataBrowser/types/ComparisonOp';
import { Expression } from 'containers/ClearDataBrowser/types/Expression';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';

describe('API Wrapper Types', () => {
  it('should define GetTablePayload correctly', () => {
    const payload: GetTablePayload = {
      xWorkspaceId: 'workspace1',
      xOrganisationId: 'org1',
      dataType: 'GL',
      viewType: 'VIEW',
    };
    expect(payload.xWorkspaceId).toBe('workspace1');
    expect(payload.xOrganisationId).toBe('org1');
    expect(payload.dataType).toBe('GL');
    expect(payload.viewType).toBe('VIEW');
  });

  it('should define DownloadReportPayload correctly', () => {
    const payload: DownloadReportPayload = {
      taskId: 'task1',
      xWorkspaceId: 'workspace1',
      xOrganisationId: 'org1',
      xTenantName: Tenant.DEFAULT,
    };
    expect(payload.taskId).toBe('task1');
    expect(payload.xWorkspaceId).toBe('workspace1');
    expect(payload.xOrganisationId).toBe('org1');
    expect(payload.xTenantName).toBe('DEFAULT');
  });

  it('should define GetTableV2Payload correctly', () => {
    const payload: GetTableV2Payload = {
      xWorkspaceId: 'workspace1',
      xOrganisationId: 'org1',
      xTenantName: Tenant.DEFAULT,
      componentType: 'SUMMARY',
      dataType: 'GL',
    };
    expect(payload.xWorkspaceId).toBe('workspace1');
    expect(payload.xOrganisationId).toBe('org1');
    expect(payload.xTenantName).toBe('DEFAULT');
    expect(payload.componentType).toBe('SUMMARY');
    expect(payload.dataType).toBe('GL');
  });

  it('should define FetchTableDataPayload correctly', () => {
    const payload: FetchTableDataPayload = {
      xWorkspaceId: 'workspace1',
      xOrganisationId: 'org1',
      xTenantName: Tenant.DEFAULT,
      selectQueryRequest: {
        from: {
          source: '$TEMPLATE',
        },
        where: {
          clause: '$WHERE',
          filter: mockFilterInterface,
        },
        groupBy: null,
        orderBy: [
          {
            clause: '$ORDER_BY',
            field: {
              type: '$COLUMN',
            },
            direction: OrderByDirectionEnum.Desc,
          },
        ],
        limit: 512,
        offset: 0,
      } as SelectQueryRequest,
      rlsToken: 'token',
    };
    expect(payload.xWorkspaceId).toBe('workspace1');
    expect(payload.xOrganisationId).toBe('org1');
    expect(payload.xTenantName).toBe('DEFAULT');
    expect(payload.selectQueryRequest).toEqual({
      from: {
        source: '$TEMPLATE',
      },
      where: {
        clause: '$WHERE',
        filter: {
          comparisonOp: ComparisonOp.IS_NULL,
          exp: Expression.FILTER,
          lhs: {
            columnName: 'column1',
            type: FieldDataTypeEnum.String,
          },
          logicalOp: LogicalOp.AND,
          rhs: {
            value: '',
          },
        },
      },
      groupBy: null,
      orderBy: [
        {
          clause: '$ORDER_BY',
          field: {
            type: '$COLUMN',
          },
          direction: OrderByDirectionEnum.Desc,
        },
      ],
      limit: 512,
      offset: 0,
    });
    expect(payload.rlsToken).toBe('token');
  });

  it('should define GetTableResponse correctly', () => {
    const response: GetTableResponse = {
      status: 'success',
      value: [],
      requestId: 'req1',
    };
    expect(response.status).toBe('success');
    expect(response.value).toEqual([]);
    expect(response.requestId).toBe('req1');
  });

  it('should define ColumnMetadata correctly', () => {
    const metadata: ColumnMetadata = {
      displayName: 'Column1',
      columnType: 'STRING' as columnType,
    };
    expect(metadata.displayName).toBe('Column1');
    expect(metadata.columnType).toBe('STRING');
  });

  it('should define ColumnConfig correctly', () => {
    const config: ColumnConfig = {
      displayName: 'Column1',
      icon: null,
      columnWidth: null,
      order: 1,
      horizontalAlign: 'left',
      hidden: false,
      clickable: true,
      checkbox: false,
      fixed: 'left',
      numeric: false,
      rendererType: RendererType.Default,
    };
    expect(config.displayName).toBe('Column1');
    expect(config.icon).toBeNull();
    expect(config.columnWidth).toBeNull();
    expect(config.order).toBe(1);
    expect(config.horizontalAlign).toBe('left');
    expect(config.hidden).toBe(false);
    expect(config.clickable).toBe(true);
    expect(config.checkbox).toBe(false);
    expect(config.fixed).toBe('left');
    expect(config.numeric).toBe(false);
    expect(config.rendererType).toBe('default');
  });

  it('should define rlsHeaderName correctly', () => {
    expect(rlsHeaderName).toBe('x-rls-token');
  });
});
