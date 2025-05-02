import { useCallback, useEffect, useRef, useState } from 'react';

export interface PollingResponse {
  startPolling: (cb: () => void) => void;
  stopPolling: () => void;
}

export const usePolling = (delay = 1000): PollingResponse => {
  const [isEnabled, setIsEnabled] = useState<boolean>(false);
  const cbRef = useRef<() => void>();

  useEffect(() => {
    let intervalId: NodeJS.Timer;
    if (isEnabled && cbRef.current) {
      intervalId = setInterval(() => {
        cbRef.current && cbRef.current();
      }, delay);
    }

    return () => {
      if (intervalId) clearInterval(intervalId as NodeJS.Timeout);
    };
  }, [isEnabled, delay]);

  const startPolling = useCallback((cb: () => void) => {
    cbRef.current = cb;
    setIsEnabled(true);
  }, []);

  const stopPolling = useCallback(() => {
    setIsEnabled(false);
  }, []);

  return {
    startPolling,
    stopPolling,
  };
};
