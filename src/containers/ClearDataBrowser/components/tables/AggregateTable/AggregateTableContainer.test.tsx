import React from 'react';
import { render, screen } from '@testing-library/react';
import AggregateTableContainer from './AggregateTableContainer';
import { useTableConfig } from 'containers/ClearDataBrowser/queries/tableV2Controller';
import { useFetchData } from 'containers/ClearDataBrowser/queries/executeV2Controller';
import { Tenant } from '../TableContainer/types';
import { UITableConfigDataTypeEnum } from 'clients/data-browser-api';

// Mock dependencies
jest.mock('containers/ClearDataBrowser/queries/tableV2Controller', () => ({
  useTableConfig: jest.fn(),
}));

jest.mock('containers/ClearDataBrowser/queries/executeV2Controller', () => ({
  useSummary: jest.fn(),
}));

jest.mock('containers/ClearDataBrowser/query/QueryGenerator', () => ({
  getSelectQueryStatement: jest.fn(),
}));

jest.mock('utils/common', () => ({
  getOrgIdFromStorage: jest.fn(() => 'orgId'),
  getWorkspaceIdFromStorage: jest.fn(() => 'workspaceId'),
}));

jest.mock('containers/ClearDataBrowser/utils/tableConfigUtils', () => ({
  getColumnConfig: jest.fn(() => []),
  getColumnConfigurations: jest.fn(() => ({ columnConfig: [] })),
}));
afterEach(() => {
  jest.clearAllMocks();
});

const defaultProps = {
  filterState: [],
  aggTableCustomRenderers: {},
  tenant: Tenant.DEFAULT,
  dataType: UITableConfigDataTypeEnum.Gl,
  rlsToken: 'rlsToken',
  baseFilters: [],
  idempotentKey: 'idempotentKey',
  containerClassname: '',
  reloadData: false,
};

const renderComponent = (props = {}) => {
  return render(<AggregateTableContainer {...defaultProps} {...props} />);
};

describe('AggregateTableContainer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', () => {
    const { container } = renderComponent();
    expect(container).toBeInTheDocument();
  });

  // it('should call refetch when reloadData is true', () => {
  //   const refetchMock = jest.fn();
  //   (useTableConfig as jest.Mock).mockReturnValue({ data: { data: { columnConfigs: [] } }, isFetching: false });
  //   (useSummary as jest.Mock).mockReturnValue({
  //     data: { data: { rows: [] } },
  //     isFetching: false,
  //     refetch: refetchMock,
  //   });

  //   renderComponent({ reloadData: true });

  //   expect(refetchMock).toHaveBeenCalled();
  // });
});
