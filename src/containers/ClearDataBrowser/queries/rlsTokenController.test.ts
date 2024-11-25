import { renderHook } from '@testing-library/react-hooks';
import { useQuery } from '@tanstack/react-query';
import { useRlsToken, rlsTokenControllerService } from './rlsTokenController';
import { GenerateRLSTokenV2RequestTableDataTypesEnum } from 'clients/data-browser-api';
import { Tenant } from '../components/tables/TableContainer/types';

jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn(),
}));

jest.mock('enterprise-shell-remote/AxiosInstance', () => jest.fn());
afterEach(() => {
  jest.clearAllMocks();
});

describe('useRlsToken', () => {
  const xOrganisationId = 'org123';
  const xWorkspaceId = 'workspace123';
  const xTenantName = Tenant.DEFAULT;
  const dataType = GenerateRLSTokenV2RequestTableDataTypesEnum.Gl;
  const enabled = true;

  beforeEach(() => {
    (useQuery as jest.Mock).mockClear();
    rlsTokenControllerService.getPublicRlsToken = jest.fn();
  });

  it('should call useQuery with correct parameters', () => {
    renderHook(() => useRlsToken(xOrganisationId, xWorkspaceId, xTenantName, dataType, enabled));

    expect(useQuery).toHaveBeenCalledWith({
      queryKey: ['getRlsToken', xOrganisationId, xWorkspaceId, xTenantName, dataType],
      queryFn: expect.any(Function),
      refetchOnWindowFocus: false,
      enabled: enabled,
    });
  });

  it('should call getRlsToken with correct parameters', async () => {
    renderHook(() => useRlsToken(xOrganisationId, xWorkspaceId, xTenantName, dataType, enabled));
    const queryFn = (useQuery as jest.Mock).mock.calls[0][0].queryFn;
    await queryFn();

    expect(rlsTokenControllerService.getPublicRlsToken).toHaveBeenCalledWith(xOrganisationId, xWorkspaceId, xTenantName, {
      tableDataTypes: [dataType],
    });
  });

  it('should not call getRlsToken when enabled is false', () => {
    renderHook(() => useRlsToken(xOrganisationId, xWorkspaceId, xTenantName, dataType, false));

    expect(useQuery).toHaveBeenCalledWith({
      queryKey: ['getRlsToken', xOrganisationId, xWorkspaceId, xTenantName, dataType],
      queryFn: expect.any(Function),
      refetchOnWindowFocus: false,
      enabled: false,
    });
  });
});
