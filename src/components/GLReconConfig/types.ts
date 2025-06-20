import { ResponseActivityResponseDto } from '@/clients/ingestion-iceberg-api';
import { UseMutateFunction } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';

export interface UseGLReconConfigResponse {
  models: {
    isFetchingRlsToken: boolean;
    rlsTokenData: any;
    glReconSettingsCustomActions: {
      customTableActions: any[];
    };
    aliasMap: any;
    initialFilters: any[];
  };
  actions: {
    handleBackButtonClick: () => void;
    handleBulkUpdateCallback: (updatedBulkUpdateRequest: any, filtersFromWhereClause: any) => void;
    getActivityStatus: UseMutateFunction<
      AxiosResponse<ResponseActivityResponseDto, any>,
      unknown,
      {
        id: string;
      },
      unknown
    >;
    onCloseBulkUpdateDrawer: () => void;
  };
}

export interface GLReconConfigHeaderProps {
  onBack: () => void;
}

export type DataBrowserCustomRenderer = Record<string, (info: any) => React.ReactNode>;

export interface InitialFilter {
  column: string;
  comparisonOp: string;
  value: boolean;
  logicalOp: string;
}

export interface BulkUpdateDrawerProps {
  onCloseDrawer: () => void;
  onBulkUpdate: (updatedBulkUpdateRequest: any, filtersFromWhereClause: any) => void;
  aliasMap: any;
  isActivityStatusAvailableAndInTerminalState: boolean;
}
