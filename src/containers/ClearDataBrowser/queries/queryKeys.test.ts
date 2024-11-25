import { EXPORT_QUERY_KEY, GET_RLS_KEY, FILTER_QUERY_KEY, TABLE_CONFIG_QUERY_KEY } from './queryKeys';

describe('queryKeys', () => {
  it('should have the correct value for EXPORT_QUERY_KEY', () => {
    expect(EXPORT_QUERY_KEY).toBe('exportReport');
  });

  it('should have the correct value for GET_RLS_KEY', () => {
    expect(GET_RLS_KEY).toBe('getRlsToken');
  });

  it('should have the correct value for FILTER_QUERY_KEY', () => {
    expect(FILTER_QUERY_KEY).toBe('filterConfig');
  });

  it('should have the correct value for TABLE_CONFIG_QUERY_KEY', () => {
    expect(TABLE_CONFIG_QUERY_KEY).toBe('tableConfig');
  });
});
