import { AxiosPromise } from 'axios';

//types
import { DownloadResponse, FetchRecordsResponse } from 'clients/data-browser-api';
import { RLS_NOT_APPLICABLE } from 'containers/ClearDataBrowser/components/tables/TableContainer/types';
import { exportController } from 'containers/ClearDataBrowser/queries/exportController';
import { ClearDataBrowserExecuteV2ControllerService } from 'services/DatabrowserApiService';
import { DownloadReportPayload, FetchTableDataPayload } from './types';

export const fetchTableData = ({
  xOrganisationId,
  xWorkspaceId,
  selectQueryRequest,
  xTenantName,
  rlsToken,
}: FetchTableDataPayload): AxiosPromise<FetchRecordsResponse> => {
  return ClearDataBrowserExecuteV2ControllerService.fetch(
    xOrganisationId,
    xWorkspaceId,
    xTenantName,
    selectQueryRequest,
    undefined,
    {
      headers: rlsToken !== RLS_NOT_APPLICABLE && {
        'x-rls-token': rlsToken,
      },
    },
  );
};

export const download = ({
  taskId,
  xOrganisationId,
  xWorkspaceId,
  xTenantName,
}: DownloadReportPayload): AxiosPromise<DownloadResponse> => {
  return exportController.download(taskId, xOrganisationId, xWorkspaceId, xTenantName, '');
};
