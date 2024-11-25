import { fetchTableData, download } from './index';
import { ClearDataBrowserExecuteV2ControllerService } from 'services/DatabrowserApiService';
import { exportController } from 'containers/ClearDataBrowser/queries/exportController';
import { RLS_NOT_APPLICABLE, Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { OrderByDirectionEnum, SelectQueryRequest } from 'clients/data-browser-api';
import { mockFilterInterface } from 'containers/ClearDataBrowser/query/mockData';

jest.mock('services/DatabrowserApiService');
jest.mock('containers/ClearDataBrowser/queries/exportController');
afterEach(() => {
  jest.clearAllMocks();
});

describe('api-wrapper', () => {
  describe('fetchTableData', () => {
    it('should call ClearDataBrowserExecuteV2ControllerService.fetch with correct parameters', () => {
      const payload = {
        xOrganisationId: 'org-id',
        xWorkspaceId: 'workspace-id',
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
        xTenantName: Tenant.DEFAULT,
        rlsToken: 'rls-token',
      };

      fetchTableData(payload);

      expect(ClearDataBrowserExecuteV2ControllerService.fetch).toHaveBeenCalledWith(
        payload.xOrganisationId,
        payload.xWorkspaceId,
        payload.xTenantName,
        payload.selectQueryRequest,
        undefined,
        {
          headers: {
            'x-rls-token': payload.rlsToken,
          },
        },
      );
    });

    it('should call ClearDataBrowserExecuteV2ControllerService.fetch without headers when rlsToken is RLS_NOT_APPLICABLE', () => {
      const payload = {
        xOrganisationId: 'org-id',
        xWorkspaceId: 'workspace-id',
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
        xTenantName: Tenant.DEFAULT,
        rlsToken: RLS_NOT_APPLICABLE,
      };

      fetchTableData(payload);

      expect(ClearDataBrowserExecuteV2ControllerService.fetch).toHaveBeenCalledWith(
        payload.xOrganisationId,
        payload.xWorkspaceId,
        payload.xTenantName,
        payload.selectQueryRequest,
        undefined,
        {
          headers: false,
        },
      );
    });
  });

  describe('download', () => {
    it('should call exportController.download with correct parameters', () => {
      const payload = {
        taskId: 'task-id',
        xOrganisationId: 'org-id',
        xWorkspaceId: 'workspace-id',
        xTenantName: Tenant.DEFAULT,
      };

      download(payload);

      expect(exportController.download).toHaveBeenCalledWith(
        payload.taskId,
        payload.xOrganisationId,
        payload.xWorkspaceId,
        payload.xTenantName,
        '',
      );
    });
  });
});
