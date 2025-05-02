import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import {
  PublicCommandControllerApi,
  PublicErpConnectionControllerApi,
  PublicErpContentControllerApi,
  PublicErpQueryConfigControllerApi,
  PublicOneIntegrationCallerControllerApi,
  PublicSchedulerControllerApi,
} from 'one-integration/clients/one-integration-api-client';

const BASE_PATH = `${window.location.origin}/api/one-integration`;
export const PublicErpControllerService = new PublicErpConnectionControllerApi(undefined, BASE_PATH, AxiosInstance);
export const PublicCommandControllerService = new PublicCommandControllerApi(undefined, BASE_PATH, AxiosInstance);
export const PublicErpContentControllerService = new PublicErpContentControllerApi(undefined, BASE_PATH, AxiosInstance);
export const PublicOneIntegrationCallerControllerService = new PublicOneIntegrationCallerControllerApi(
  undefined,
  BASE_PATH,
  AxiosInstance,
);
export const PublicSchedulerControllerService = new PublicSchedulerControllerApi(undefined, BASE_PATH, AxiosInstance);
export const PublicErpQueryConfigControllerService = new PublicErpQueryConfigControllerApi(
  undefined,
  BASE_PATH,
  AxiosInstance,
);
