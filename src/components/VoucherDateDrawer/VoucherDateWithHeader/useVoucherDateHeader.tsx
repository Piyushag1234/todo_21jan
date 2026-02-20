import { Actions as HeaderActions, useHeaderContext } from 'enterprise-shell-remote/HeaderContext';
import React, { useEffect, useMemo } from 'react';
import Header from 'components/Header/Header';
import { useQuery } from 'shared/hooks/useQuery';
import { getDataFromLocalStorage } from 'utils/localStorageUtil';
import BusinessSelectionHeader from 'components/BusinessSelectionDrawer/BusinessSelectionHeader/BusinessSelectionHeader';

export const useVoucherDateHeader = (toggleDrawer: () => void) => {
  const { dispatch } = useHeaderContext();
  const { localStorageKey } = useQuery();

  const postingDate = useMemo(() => {
    if (!localStorageKey) return null;

    const storedData = getDataFromLocalStorage(localStorageKey);
    if (!storedData || !storedData.postingDate) {
      return null;
    }

    return storedData.postingDate as [string, string];
  }, [localStorageKey]);

  useEffect(() => {
    if (postingDate) {
      dispatch({
        type: HeaderActions.UPDATE_HEADER,
        configuredHeader: true,
        headerComponents: (
          <BusinessSelectionHeader
            panOrGstin={[]}
            openBusinessDrawer={toggleDrawer}
            monthRange={postingDate}
          />
        ),
      });
    }

    return () => {
      dispatch({
        type: HeaderActions.UPDATE_HEADER,
        configuredHeader: true,
        headerComponents: <Header />,
      });
    };
  }, [postingDate, dispatch, toggleDrawer]);
};
