import { renderHook } from '@testing-library/react-hooks';
import { useQuery } from '@tanstack/react-query';
import { SelectQueryRequest } from 'clients/data-browser-api';
import {  useFetchData } from './executeV2Controller';
import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';

jest.mock('clients/data-browser-api');
jest.mock('@tanstack/react-query');
beforeEach(() => {
  jest.clearAllMocks();
});
afterEach(() => {
  jest.clearAllMocks();
});

describe('useSummary', () => {
  const xOrganisationId = 'org-id';
  const xWorkspaceId = 'workspace-id';
  const xTenantName = Tenant.DEFAULT;
  const queryReq: SelectQueryRequest = {};
  const rlsToken = 'rls-token';

  it('should call useQuery with correct parameters when isEnabled is true', () => {
    (useQuery as jest.Mock).mockImplementation(({ queryFn, enabled }) => {
      if (enabled) {
        queryFn();
        return {
          data: null,
          isLoading: false,
          error: null,
        };
      }
      return {
        data: null,
        isLoading: false,
        error: null,
      };
    });
    renderHook(() => useFetchData(xOrganisationId, xWorkspaceId, xTenantName, queryReq, rlsToken, true));

    expect(useQuery).toHaveBeenCalledWith(
      ['getSummary', xOrganisationId, xWorkspaceId, xTenantName, rlsToken, JSON.stringify(queryReq)],
      expect.any(Function),
      {
        refetchOnWindowFocus: false,
        enabled: true,
      },
    );
  });

  it('should call useQuery with correct parameters when isEnabled is false', () => {
    renderHook(() => useFetchData(xOrganisationId, xWorkspaceId, xTenantName, queryReq, rlsToken, false));

    expect(useQuery).toHaveBeenCalledWith(
      ['getSummary', xOrganisationId, xWorkspaceId, xTenantName, rlsToken, JSON.stringify(queryReq)],
      expect.any(Function),
      {
        refetchOnWindowFocus: false,
        enabled: false,
      },
    );
  });

  it('should include headers when rlsToken is provided', () => {
    renderHook(() => useFetchData(xOrganisationId, xWorkspaceId, xTenantName, queryReq, rlsToken, true));

    expect(useQuery).toHaveBeenCalledWith(
      ['getSummary', xOrganisationId, xWorkspaceId, xTenantName, rlsToken, JSON.stringify(queryReq)],
      expect.any(Function),
      {
        refetchOnWindowFocus: false,
        enabled: true,
      },
    );
  });
  it('should not include headers when rlsToken is not provided', () => {
    renderHook(() => useFetchData(xOrganisationId, xWorkspaceId, xTenantName, queryReq, '', true));

    expect(useQuery).toHaveBeenCalledWith(
      ['getSummary', xOrganisationId, xWorkspaceId, xTenantName, '', JSON.stringify(queryReq)],
      expect.any(Function),
      {
        refetchOnWindowFocus: false,
        enabled: true,
      },
    );
  });
});
