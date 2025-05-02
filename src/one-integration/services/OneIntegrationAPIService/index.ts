import { Configuration, PublicCodeManagerControllerApi } from 'one-integration/clients/one-integration-api-client';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';

const BASE_URL = `${process.env.ONE_INTEGRATION_API_URL}`;

export const PublicCodeManagerControllerService = new PublicCodeManagerControllerApi(
  {
    baseOptions: {
      responseType: 'blob',
    },
  } as unknown as Configuration,
  BASE_URL,
  AxiosInstance,
);
