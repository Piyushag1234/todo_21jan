const BASE_CLEAR_DATA_BROWSER_URL = `/api/clear/data-browser`;
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { ExecuteV2ControllerApi, RlsTokenV2ControllerApi, TableV2ControllerApi } from 'clients/data-browser-api';
import { apiMetricsTrackerAxiosInstance } from 'utils/apiMetrics/apiMetricsAxiosInstance';

export const ClearDataBrowserExecuteV2ControllerService = new ExecuteV2ControllerApi(
  undefined,
  BASE_CLEAR_DATA_BROWSER_URL,
  apiMetricsTrackerAxiosInstance,
);

export const ClearDataBrowserRlsController = new RlsTokenV2ControllerApi(
  undefined,
  BASE_CLEAR_DATA_BROWSER_URL,
  AxiosInstance,
);
