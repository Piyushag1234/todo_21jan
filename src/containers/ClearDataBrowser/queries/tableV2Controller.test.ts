import { useQuery } from '@tanstack/react-query';
import { UITableConfigDataTypeEnum } from 'clients/data-browser-api';
import { useTableConfig, useFilterConfig } from './tableV2Controller';
import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';

jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn().mockReturnValue({ data: {} }),
}));

jest.mock('clients/data-browser-api', () => ({
  TableV2ControllerApi: jest.fn().mockImplementation(() => ({
    getConfig: jest.fn(),
    getFilterConfig: jest.fn(),
  })),
  UITableConfigDataTypeEnum: {
    Gl: 'Gl',
  },
}));
afterEach(() => {
  jest.clearAllMocks();
});

// Test for useTableConfig Component

describe('useTableConfig', () => {
  const xOrganisationId = 'org1';
  const xWorkspaceId = 'workspace1';
  const xTenantName = Tenant.DEFAULT;
  const componentType = 'SUMMARY';
  const dataType = UITableConfigDataTypeEnum.Gl;
  const idempotentKey = 'idempotent-key';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call useQuery with correct parameters', () => {
    useTableConfig(xOrganisationId, xWorkspaceId, xTenantName, componentType, dataType, idempotentKey);

    expect(useQuery).toHaveBeenCalledWith({
      queryKey: ['tableConfig', xOrganisationId, xWorkspaceId, xTenantName, dataType, componentType, idempotentKey],
      queryFn: expect.any(Function),
      refetchOnWindowFocus: false,
      enabled: true,
    });
  });

  it('should return the expected result', () => {
    const result = useTableConfig(xOrganisationId, xWorkspaceId, xTenantName, componentType, dataType, idempotentKey);

    expect(result).toEqual(expect.any(Object));
  });
});

// Test for useFilterConfig Component

describe('useFilterConfig', () => {
  const xOrganisationId = 'org1';
  const xWorkspaceId = 'workspace1';
  const xTenantName = Tenant.DEFAULT;
  const dataType = UITableConfigDataTypeEnum.SalesLine;
  const idempotentKey = 'idempotent-key';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call useQuery with correct parameters', () => {
    useFilterConfig({ xOrganisationId, xWorkspaceId, xTenantName, dataType, idempotentKey });

    expect(useQuery).toHaveBeenCalledWith({
      queryKey: ['filterConfig', xOrganisationId, xWorkspaceId, xTenantName, dataType, idempotentKey],
      queryFn: expect.any(Function),
      refetchOnWindowFocus: false,
      enabled: true,
    });
  });

  it('should return the expected result', () => {
    const result = useFilterConfig({ xOrganisationId, xWorkspaceId, xTenantName, dataType, idempotentKey });

    expect(result).toEqual(expect.any(Object));
  });
});
