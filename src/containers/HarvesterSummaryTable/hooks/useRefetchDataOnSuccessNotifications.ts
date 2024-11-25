import { useCallback, useEffect } from 'react';

import { MessageListenerCallback, MessageParams, NotificationType } from '@cleartax/mint';
import { useNotification } from 'enterprise-shell-remote/NotificationService';
import { NotificationPayload } from '../types';

export const useRefetchDataOnSuccessNotifications = (
  onSuccess: () => void,
  refecthDataOnActivityTypes?: string[],
): void => {
  const { historylistenerCbs, removeListener, isMounted } = useNotification();

  const listener = useCallback(
    (message: MessageParams<NotificationPayload>) => {
      const activityType = message?.payload?.activityType || '';
      const activityStatus = message?.payload?.activityStatus || '';
      if (refecthDataOnActivityTypes?.includes(activityType) && activityStatus === NotificationType.SUCCESS) {
        onSuccess();
      }
    },
    [onSuccess, refecthDataOnActivityTypes],
  );

  useEffect(() => {
    if (isMounted && historylistenerCbs?.current) {
      historylistenerCbs?.current.push({
        id: 'harvester-summary-table',
        cb: listener as MessageListenerCallback,
      });
    }
    return () => {
      if (removeListener) {
        removeListener('harvester-summary-table');
      }
    };
  }, [isMounted, historylistenerCbs, removeListener, listener]);
};
