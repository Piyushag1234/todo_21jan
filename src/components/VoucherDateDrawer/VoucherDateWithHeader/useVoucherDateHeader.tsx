import { Actions as HeaderActions, useHeaderContext } from 'enterprise-shell-remote/HeaderContext';
import React, { useEffect, useMemo } from 'react';
import Header from 'components/Header/Header';
import { useQuery } from 'shared/hooks/useQuery';
import { getDataFromLocalStorage } from 'utils/localStorageUtil';
import { getReturnPeriodInDisplayFormat } from 'components/BusinessSelectionDrawer/utils';
import { Button, If, Stack, Text } from '@cleartax/mtsg-ui';
import { CalendarBlankDuotoneIcon, ChevronDownIcon } from '@cleartax/icons';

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
          <Header
            customComponent={
              <Stack>
                <If condition={!!postingDate && postingDate.length > 0}>
                  <Button
                    variant={'text'}
                    color={'default'}
                    iconLeft={<CalendarBlankDuotoneIcon />}
                    iconRight={<ChevronDownIcon />}
                    onClick={toggleDrawer}
                  >
                    <Text size='small'>
                      {`${getReturnPeriodInDisplayFormat(postingDate?.[0])} -> ${getReturnPeriodInDisplayFormat(
                        postingDate?.[1],
                      )}`}
                    </Text>
                  </Button>
                </If>
              </Stack>
            }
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
