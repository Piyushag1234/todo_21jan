import React, { useState, useCallback, useMemo } from 'react';

import { useHistory } from 'react-router-dom';
import qs from 'qs';
import { buildUpdatedUrlParams } from 'utils/businessSelectionUtils';
import { generateKeyAndSaveDataToStorage, getDataFromLocalStorage } from 'utils/localStorageUtil';
import { getOrgIdFromStorage } from 'utils/common';

import { useQuery } from 'shared/hooks/useQuery';
import { useVoucherDateHeader } from './useVoucherDateHeader';

import { VoucherDateDrawer } from '..';
import { If } from '@cleartax/mint';

import * as styles from './VoucherDateWithHeader.module.scss';

export interface VoucherDateWithHeaderProps {
  product: string;
  defaultPostingDate?: [string, string];
  onContinue?: (postingDate: [string, string]) => void;
}

export const VoucherDateWithHeader: React.FC<VoucherDateWithHeaderProps> = ({
  product,
  defaultPostingDate,
  onContinue,
}) => {
  const [open, setOpen] = useState(false);
  const { pathname, query } = useQuery();
  const history = useHistory();

  const toggleDrawer = useCallback(() => {
    setOpen((prevOpen) => !prevOpen);
  }, []);

  useVoucherDateHeader(toggleDrawer);

  const updateUrl = useCallback(
    (storageKey: string) => {
      const params = buildUpdatedUrlParams(query, storageKey);

      history.replace({
        pathname,
        search: `?${qs.stringify(params)}`,
      });
    },
    [history, pathname, query],
  );

  const handleContinue = useCallback(
    (postingDate: [string, string]) => {
      setOpen(false);

      const nodeId = getOrgIdFromStorage();
      if (nodeId) {
        const storageKey = generateKeyAndSaveDataToStorage({
          nodeId,
          pageContext: product,
          data: {
            postingDate,
          },
        });
        updateUrl(storageKey);
      }

      if (onContinue) {
        onContinue(postingDate);
      }
    },
    [updateUrl, setOpen, onContinue, product],
  );

  return (
    <div className={styles.container}>
      <If condition={open}>
        <VoucherDateDrawer
          isOpen={open}
          onClose={toggleDrawer}
          defaultPostingDate={defaultPostingDate}
          onContinue={handleContinue}
        />
      </If>
    </div>
  );
};
