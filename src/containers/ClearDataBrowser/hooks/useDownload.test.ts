import { renderHook, act } from '@testing-library/react-hooks';
import { useDownload } from './useDownload';
import { useOpenApiV2 } from '@cleartax/mint';
import { downloadFile } from '../utils/queryUtils';
import { Tenant } from '../components/tables/TableContainer/types';

jest.mock('@cleartax/mint');
jest.mock('../utils/queryUtils');
afterEach(() => {
  jest.clearAllMocks();
});

describe('useDownload', () => {
  const mockDownloadFile = downloadFile as jest.Mock;
  const mockUseOpenApiV2 = useOpenApiV2 as jest.Mock;

  const mockResponse = {
    preSignedUrl:
      'https://assets.clear.in/cleartax/images/1728635200_gstr2bvspr_clearsharptechnologyprivatelimited_12ab99d4d1c54d578124e238f4a6fc81.xlsx',
    fileName: '1728635200_gstr2bvspr_clearsharptechnologyprivatelimited_12ab99d4d1c54d578124e238f4a6fc81.xlsx',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should handle successful download', async () => {
    mockUseOpenApiV2.mockReturnValue({
      callOpenApi: jest.fn(() => Promise.resolve(mockResponse)),
      loading: false,
      error: null,
    });
    mockDownloadFile.mockResolvedValueOnce(undefined);

    const { result } = renderHook(() => useDownload());

    await act(async () => {
      result.current.handleReportDownload('taskId', 'orgId', 'workspaceId', Tenant.DEFAULT);
    });

    expect(result.current.loading).toBe(false);
    expect(result.current.downloadError).toBeNull();
  });

  it('should handle API error', async () => {
    const mockApiError = new Error('API error');
    mockUseOpenApiV2.mockReturnValue({
      callOpenApi: jest.fn(),
      loading: false,
      error: mockApiError,
    });

    const { result } = renderHook(() => useDownload());

    await act(async () => {
      result.current.handleReportDownload('taskId', 'orgId', 'workspaceId', Tenant.DEFAULT);
    });

    expect(result.current.generateReportError).toBe(mockApiError);
  });
});
