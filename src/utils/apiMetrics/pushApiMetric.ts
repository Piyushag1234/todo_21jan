import { nanoid } from 'nanoid';
import { calculateJsonSize } from './apiMetricUtils';
import { ApiMetricsPayload } from './types';

export const trackRequestMetrics = async (requestConfig: Record<string, any>) => {
  const reqSize = calculateJsonSize(requestConfig.data);
  const payload = {
    ...getBasePayload(requestConfig),
    payloadSize: reqSize,
  };
  sendEvent(payload);
};

export const trackSuccessResponseMetrics = async (responseConfig: any, duration: number) => {
  const resSize = calculateJsonSize(responseConfig.data);
  const reqConfig = responseConfig.config;
  const reqSize = calculateJsonSize(reqConfig.data);
  const payload = {
    ...getBasePayload(reqConfig),
    payloadSize: reqSize,
    uncompressedResponseSize: resSize,
    compressedResponseSize: 0,
    status: responseConfig.status,
    duration: duration,
  };
  sendEvent(payload);
};

export const trackErrorResponseMetrics = async (errResponseConfig: any, duration: number) => {
  const resSize = calculateJsonSize(errResponseConfig?.response?.data ?? '');
  const reqConfig = errResponseConfig.config;
  const reqSize = calculateJsonSize(reqConfig.data);
  const payload = {
    ...getBasePayload(reqConfig),
    payloadSize: reqSize,
    uncompressedResponseSize: resSize,
    compressedResponseSize: resSize,
    status: errResponseConfig.status,
    errorMessage: JSON.stringify(errResponseConfig?.response?.data ?? ''),
    duration,
  };
  sendEvent(payload);
};

// DEFAULT VALUE
const defaultValue: ApiMetricsPayload = {
  orgId: '',
  userId: '',
  workspaceId: '',
  country: '',
  username: '',
  product: '',
  tenant: '',
  source: '',
  status: 0,
  duration: 0,
  url: '',
  _id: nanoid(),
  created_at: new Date().toISOString(),
  requestId: '',
  payloadSize: 0,
  compressedResponseSize: 0,
  uncompressedResponseSize: 0,
  errorMessage: '',
  pageUrl: '',
};

const getBasePayload = (requestConfig: Record<string, any>) => {
  return {
    ...defaultValue,
    ...getBaseParametersFromUserSession(),
    ...getParametersFromRequestHeaders(requestConfig),
  };
};
const getBaseParametersFromUserSession = () => {
  return {
    _id: nanoid(),
    created_at: new Date().toISOString(),
    orgId: sessionStorage.getItem('orgId') ?? '',
    userId: sessionStorage.getItem('userId') ?? '',
    workspaceId: sessionStorage.getItem('workspaceId') ?? '',
    country: sessionStorage.getItem('country') ?? '',
    username: sessionStorage.getItem('username') ?? '',
    pageUrl: window.location.href,
  };
};

const getParametersFromRequestHeaders = (config: any) => {
  const headers = config.headers ?? {};
  return {
    requestId: headers['x-request-id'],
    product: headers['x-cleartax-product'],
    tenant: headers['x-tenant-name'],
    source: headers['x-cleartax-source'],
    url: config.url,
  };
};

const sendEvent = (payload: ApiMetricsPayload) => {
  fetch('/api/analytics/events', {
    method: 'POST',
    body: JSON.stringify([
      {
        analyticsId: nanoid(),
        tableId: process.env.API_METRICS_TABLE_ID,
        data: JSON.stringify(payload),
      },
    ]),
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
