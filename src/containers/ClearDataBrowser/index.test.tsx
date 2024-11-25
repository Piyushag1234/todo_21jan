import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ClearDataBrowser from 'containers/ClearDataBrowser';
import { useFeatureFlags } from 'enterprise-shell-remote/FeatureFlagsService';
import { getFilterMapping } from 'containers/ClearDataBrowser/components/NativeFilterSidebar/filterMapping';
import React from 'react';
import { TableVariant, Tenant } from './components/tables/TableContainer/types';
import { CallbackDetailsCallbackTypeEnum, UITableConfigDataTypeEnum } from 'clients/data-browser-api';

jest.mock('enterprise-shell-remote/FeatureFlagsService', () => ({
  useFeatureFlags: jest.fn(),
}));
jest.mock('containers/ClearDataBrowser/components/NativeFilterSidebar/filterMapping', () => ({
  getFilterMapping: jest.fn(),
}));

afterEach(() => {
  jest.clearAllMocks();
});

const mockUseFeatureFlags = useFeatureFlags as jest.Mock;
const mockGetFilterMapping = getFilterMapping as jest.Mock;

describe('ClearDataBrowser', () => {
  const defaultProps = {
    preFilter: [],
    tenant: Tenant.DEFAULT,
    dataType: UITableConfigDataTypeEnum.Gl,
    rls: { token: 'testToken', expiry: '2025-01-01' },
    tableConfig: {
      showNativeFilters: false,
      showAggregateTable: false,
      showFilters: false,
      showAppliedFilters: false,
    },
    customTimeComponent: null,
    customColumnConfig: undefined,
    downloadConfig: {
      onStart: {
        callbackType: CallbackDetailsCallbackTypeEnum.Kramer,
      },
      onFinish: {
        callbackType: CallbackDetailsCallbackTypeEnum.Kramer,
      },
    },
    baseFilters: [],
    tableClassName: 'testClassName',
    idempotentKey: 'testKey',
    tableVariant: TableVariant.Base,
    reloadData: false,
    nativeFilterState: {},
  };

  beforeEach(() => {
    mockUseFeatureFlags.mockReturnValue({
      actions: { getFeatureFlagsResponse: jest.fn() },
    });
    mockGetFilterMapping.mockReturnValue([]);
  });

  it('should call getFeatureFlagsResponse on mount', () => {
    const {
      actions: { getFeatureFlagsResponse },
    } = mockUseFeatureFlags();
    render(<ClearDataBrowser {...defaultProps} />);
    expect(getFeatureFlagsResponse).toHaveBeenCalled();
  });

  it('should use preFilter if showNativeFilters is false', () => {
    render(<ClearDataBrowser {...defaultProps} />);
    expect(mockGetFilterMapping).not.toHaveBeenCalled();
  });

  it('should use getFilterMapping if showNativeFilters is true', () => {
    const props = {
      ...defaultProps,
      tableConfig: {
        ...defaultProps.tableConfig,
        showNativeFilters: true,
      },
    };
    render(<ClearDataBrowser {...props} />);
    expect(mockGetFilterMapping).toHaveBeenCalledWith(props.nativeFilterState);
  });
});
