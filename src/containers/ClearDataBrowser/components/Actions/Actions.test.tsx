import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { useExport } from 'containers/ClearDataBrowser/queries/exportController';
import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import Actions from './Actions';
import { DropDownPosition } from '@cleartax/mint';
import { DownloadConfig, RLS_NOT_APPLICABLE } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { ColumnSchema, FilterInterface } from 'components/Filter/types';
import { Tenant } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import {
  CallbackDetails,
  CallbackDetailsCallbackTypeEnum,
  ExportDataRequestV2FileTypeEnum,
  UITableConfigTemplateTypeEnum,
} from 'clients/data-browser-api';
import { Column } from 'clients/data-browser-api/models/column';
import { mockFilterInterface } from 'containers/ClearDataBrowser/query/mockData';

// Mock dependencies
jest.mock('containers/ClearDataBrowser/queries/exportController', () => ({
  useExport: jest.fn(),
}));
jest.mock('containers/ClearDataBrowser/state', () => ({
  useDataBrowserTableState: jest.fn(),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('Actions', () => {
  const mockDownloadReport = jest.fn();
  const mockTableState = {
    tableState: {
      columnConfig: {},
      tableSort: [],
      tableFilter: [],
      selectedRows: [],
      allRowsSelected: false,
    },
  };

  beforeEach(() => {
    (useExport as jest.Mock).mockReturnValue({ refetch: mockDownloadReport });
    (useDataBrowserTableState as jest.Mock).mockReturnValue(mockTableState);
  });

  const renderComponent = (props = {}) => {
    const defaultProps = {
      showTableActions: true,
      showActionDropdown: true,
      customTableActions: [],
      buttonText: 'Actions',
      icon: undefined,
      position: 'bottom' as DropDownPosition,
      columnSchema: {} as ColumnSchema,
      downloadConfig: {
        onStart: {
          callbackType: CallbackDetailsCallbackTypeEnum.Kramer,
        },
        onFinish: {
          callbackType: CallbackDetailsCallbackTypeEnum.Kramer,
        },
        metadata: { key: 'value' },
        staticRowData: { key: 'value' },
        fileType: ExportDataRequestV2FileTypeEnum.Xlsx,
        filename: 'test.xlsx',
      } as DownloadConfig,
      tableId: 'table1',
      tenant: { id: 'tenant1', name: 'Tenant 1' } as unknown as Tenant,
      rlsToken: RLS_NOT_APPLICABLE,
      templateType: UITableConfigTemplateTypeEnum.View,
      baseFilters: [] as FilterInterface[],
      sortBlockedColumns: [],
      columnFields: {
        name: 'sampleColumn',
        type: 'string',
      } as Column,
      tableActionsConfig: {},
      groupConfigs: [],
      uniqueColumnKey: 'uniqueColumnKey',
      ...props,
    };

    return render(<Actions {...defaultProps} />);
  };

  it('should render correctly', () => {
    const { getByText } = renderComponent();
    expect(getByText('Actions')).toBeInTheDocument();
  });

  it('should display dropdown menu with actions', () => {
    const { getByText } = renderComponent();
    fireEvent.click(getByText('Actions'));
    expect(getByText('Download')).toBeInTheDocument();
  });

  it('should call downloadReport on download action click', () => {
    const { getByText } = renderComponent();
    fireEvent.click(getByText('Actions'));
    fireEvent.click(getByText('Download'));
    expect(mockDownloadReport).toHaveBeenCalled();
  });
});
