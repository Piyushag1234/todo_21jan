import { useQuery } from '@tanstack/react-query';
import { SelectQueryRequest } from 'clients/data-browser-api';
import { exportController, useExport } from './exportController';
import { Tenant } from '../components/tables/TableContainer/types';

jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn().mockReturnValue({ data: {} }),
}));

jest.mock('clients/data-browser-api', () => ({
  ExportControllerApi: jest.fn().mockImplementation(() => ({
    exportV3: jest.fn(),
  })),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('useExport', () => {
  const xOrganisationId = 'org1';
  const xWorkspaceId = 'workspace1';
  const xTenantName = Tenant.DEFAULT;
  const queryReq = {} as SelectQueryRequest;
  const rlsToken = 'rls-token';
  const isEnabled = true;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call useQuery with correct parameters', () => {
    useExport(xOrganisationId, xWorkspaceId, xTenantName, queryReq, rlsToken, isEnabled);

    expect(useQuery).toHaveBeenCalledWith({
      queryKey: ['exportReport', xOrganisationId, xWorkspaceId, xTenantName, rlsToken, JSON.stringify(queryReq)],
      queryFn: expect.any(Function),
      refetchOnWindowFocus: false,
      enabled: false,
    });
  });

  it('should handle headers correctly when rlsToken is provided', () => {
    useExport(xOrganisationId, xWorkspaceId, xTenantName, queryReq, rlsToken, isEnabled);

    const queryFn = (useQuery as jest.Mock).mock.calls[0][0].queryFn;
    queryFn();

    expect(exportController.exportV3).toHaveBeenCalledWith(xOrganisationId, xWorkspaceId, xTenantName, queryReq, {
      headers: { 'x-rls-token': rlsToken },
    });
  });

  it('should handle headers correctly when rlsToken is not provided', () => {
    useExport(xOrganisationId, xWorkspaceId, xTenantName, queryReq, '', isEnabled);

    const queryFn = (useQuery as jest.Mock).mock.calls[0][0].queryFn;
    queryFn();

    expect(exportController.exportV3).toHaveBeenCalledWith(
      xOrganisationId,
      xWorkspaceId,
      xTenantName,
      queryReq,
      undefined,
    );
  });

  it('should return the expected result', () => {
    const result = useExport(xOrganisationId, xWorkspaceId, xTenantName, queryReq, rlsToken, isEnabled);

    expect(result).toEqual(expect.any(Object));
  });
});
