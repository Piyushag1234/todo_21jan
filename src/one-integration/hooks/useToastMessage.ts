import { useToast } from 'enterprise-shell-remote/ToastService';
import { useCallback } from 'react';
import { getErrorToastConfig, getSuccessToastConfig } from 'one-integration/utils/toast/toastConfig';

const useToastMessage = () => {
  const { Toast } = useToast();

  const onSuccess = useCallback(
    (msg: string) => {
      Toast.add(getSuccessToastConfig(msg));
    },
    [Toast],
  );

  const onError = useCallback(
    (msg: string) => {
      Toast.add(getErrorToastConfig(msg));
    },
    [Toast],
  );

  return {
    onSuccess,
    onError,
  };
};
export default useToastMessage;
