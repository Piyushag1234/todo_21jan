import { useCallback } from 'react';

import useTrackAnalyticsEvent from 'enterprise-shell-remote/useTrackAnalyticsEvent';
interface GLReconBaseProperties {
  reconType?: string;
  product?: string;
  subProduct?: string;
  reconId?: string;
}
export const useTrackGLReconEvent = (config: GLReconBaseProperties) => {
  const { trackEventV2 } = useTrackAnalyticsEvent();
  const { reconType, reconId } = config;

  return useCallback(
    (eventName: string, payload: any) => {
      const enrichedPayload = {
        ...payload,
        ...config,
        // Add any other default fields here
      };
      trackEventV2(eventName, enrichedPayload);
    },
    [trackEventV2, reconType, reconId],
  );
};
