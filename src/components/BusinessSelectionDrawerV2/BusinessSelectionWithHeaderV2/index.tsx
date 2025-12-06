// React core
import React, { useState, useCallback } from 'react';

// Utils
import { useHistory } from 'react-router-dom';
import qs from 'qs';
import {
  getPrimaryNodeId,
  saveBusinessDataToStorage,
  buildUpdatedUrlParams,
  SelectedBusinessData,
} from 'utils/businessSelectionUtils';

// Custom Hooks
import { useQuery } from 'shared/hooks/useQuery';
import { useBusinessSelectionHeaderV2 } from './useBusinessSelectionHeaderV2';

// Components
import { BusinessSelectionDrawerV2 } from '..';
import { If } from '@cleartax/mint';

// Styles
import * as BusinessSelectionWithHeaderV2Styles from './BusinessSelectionWithHeaderV2.module.scss';

export interface BusinessSelectionWithHeaderV2Props {
  product: string;
  pageId?: string;
  defaultSelectedValues?: {
    gstinNodeIds?: string[];
    panNodeIds?: string[];
    returnPeriod?: [string, string];
  };
  onContinue?: (selectedData: SelectedBusinessData) => void;
}

export const BusinessSelectionWithHeaderV2: React.FC<BusinessSelectionWithHeaderV2Props> = ({
  product,
  pageId,
  defaultSelectedValues,
  onContinue,
}) => {
  const [open, setOpen] = useState(false);
  const { pathname, query, localStorageKey } = useQuery();
  const history = useHistory();

  const toggleDrawer = useCallback(() => {
    setOpen((prevOpen) => !prevOpen);
  }, []);

  useBusinessSelectionHeaderV2(product, toggleDrawer, pageId);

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
    (selectedData: SelectedBusinessData) => {
      setOpen(false);
      const nodeId = getPrimaryNodeId(selectedData);

      if (nodeId) {
        const storageKey = saveBusinessDataToStorage(selectedData, nodeId, product);
        updateUrl(storageKey);
      }

      if (onContinue) {
        onContinue(selectedData);
      }
    },
    [updateUrl, setOpen, onContinue, product],
  );

  return (
    <div className={BusinessSelectionWithHeaderV2Styles.container}>
      <If condition={open}>
        <BusinessSelectionDrawerV2
          product={product}
          pageId={pageId}
          isOpen={open}
          onClose={toggleDrawer}
          defaultSelectedValues={defaultSelectedValues}
          onContinue={handleContinue}
        />
      </If>
    </div>
  );
};
