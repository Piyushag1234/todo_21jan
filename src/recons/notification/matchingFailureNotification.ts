import { useToast } from 'enterprise-shell-remote/ToastService';
import { useCallback } from 'react';
import { getApiFailureNotification, getErrorNotifcationFromResponse } from './notification';

export enum TRIGGER_ERROR {
  DUPLICATE_REQUEST = 'Duplicate Request',
}

export const useTriggerMatchingFailure = (failureCb?: () => void): ((errorResp: any) => void) => {
  const { Toast } = useToast();

  return useCallback(
    (response: any) => {
      if (response.status >= 400) {
        const errorResp: any = response?.response?.data;

        const notificationErrorMessage = getErrorNotifcationFromResponse(errorResp);
        if (errorResp === TRIGGER_ERROR.DUPLICATE_REQUEST || errorResp?.payload === TRIGGER_ERROR.DUPLICATE_REQUEST) {
          Toast.add(
            getApiFailureNotification(
              `Recon is in progress for "PAN/GSTIN". Please wait until it gets completed`,
              notificationErrorMessage.header,
            ),
          );
        } else {
          Toast.add(getApiFailureNotification(notificationErrorMessage.message, notificationErrorMessage.header));
        }
        if (failureCb) failureCb();
      }
    },
    [Toast, failureCb],
  );
};
