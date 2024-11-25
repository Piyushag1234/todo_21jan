import axios from 'axios';
import { log } from 'containers/ClearDataBrowser/utils/logUtils';
import AxiosInstance, { setHeader } from 'enterprise-shell-remote/AxiosInstance';
import { nanoid } from 'nanoid';
import { createReqIdUtil, xRequestId } from './apiMetricUtils';
import { trackErrorResponseMetrics, trackRequestMetrics, trackSuccessResponseMetrics } from './pushApiMetric';

export const apiMetricsTrackerAxiosInstance = axios.create({
  ...AxiosInstance.defaults, // Inherit all the default app shell defaults
});

export const setAxiosHeader = (headerName: string, headerValue: string) => {
  setHeader(headerName, headerValue);
  apiMetricsTrackerAxiosInstance.defaults.headers.common[headerName] = headerValue;
};

apiMetricsTrackerAxiosInstance.interceptors.request.use(
  (config) => {
    if (config.headers) {
      const reqId = nanoid();
      config.headers[xRequestId] = reqId;
      createReqIdUtil(reqId).startMark();
    }
    // trackRequestMetrics(config);

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add a response interceptor to calculate the duration
apiMetricsTrackerAxiosInstance.interceptors.response.use(
  (response: any) => {
    onFinish(response);
    return response;
  },
  (error: any) => {
    onFinish(error, true);
    return Promise.reject(error);
  },
);

const onFinish = async (res: any, isError?: boolean) => {
  try {
    const reqId = res.config.headers[xRequestId];
    const reqIdMarksData = createReqIdUtil(reqId);
    reqIdMarksData.endMark();
    const duration = reqIdMarksData.getDuration();
    reqIdMarksData.clearMarks();
    if (isError) {
      trackErrorResponseMetrics(res, duration?.duration ?? -1);
    } else {
      trackSuccessResponseMetrics(res, duration?.duration ?? -1);
    }
  } catch (err) {
    log('We faced some issue while updating api metrics');
  }
};
