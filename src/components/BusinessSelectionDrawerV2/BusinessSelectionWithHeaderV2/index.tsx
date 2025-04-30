// React core
import React, { useState, useCallback } from 'react';

// Utils
import { useHistory } from 'react-router-dom';
import qs from 'qs';
import { generateKeyAndSaveDataToStorage } from 'utils/localStorageUtil';

// Custom Hooks
import { useQuery } from 'shared/hooks/useQuery';
import { useBusinessSelectionHeaderV2 } from './useBusinessSelectionHeaderV2';

// Components
import { BusinessSelectionDrawerV2 } from '..';
import { If } from '@cleartax/mint';

// Styles
import * as BusinessSelectionWithHeaderV2Styles from './BusinessSelectionWithHeaderV2.module.scss';

// Types
interface SelectedData {
  gstinNodeIds: string[];
  panNodeIds: string[];
  nodeType: string;
  returnPeriod: [string, string];
}

export interface BusinessSelectionWithHeaderV2Props {
  product: string;
  defaultSelectedValues?: {
    gstinNodeIds?: string[];
    panNodeIds?: string[];
    returnPeriod?: [string, string];
  };
  onContinue?: (selectedData: SelectedData) => void;
}

export const BusinessSelectionWithHeaderV2: React.FC<BusinessSelectionWithHeaderV2Props> = ({
  product,
  defaultSelectedValues,
  onContinue,
}) => {
  const [open, setOpen] = useState(false);
  const { pathname, query, localStorageKey } = useQuery();
  const history = useHistory();

  const toggleDrawer = useCallback(() => {
    setOpen((prevOpen) => !prevOpen);
  }, []);

  useBusinessSelectionHeaderV2(product, toggleDrawer);

  const getPrimaryNodeId = useCallback((selectedData: SelectedData): string => {
    return selectedData.nodeType === 'GSTIN' && selectedData.gstinNodeIds.length > 0
      ? selectedData.gstinNodeIds[0]
      : selectedData.nodeType === 'PAN' && selectedData.panNodeIds.length > 0
      ? selectedData.panNodeIds[0]
      : '';
  }, []);

  const saveDataToStorage = useCallback(
    (selectedData: SelectedData, nodeId: string): string => {
      return generateKeyAndSaveDataToStorage({
        nodeId: nodeId,
        pageContext: product,
        data: {
          nodeType: selectedData.nodeType,
          nodeId: nodeId,
          gstinNodeIds: selectedData.gstinNodeIds,
          panNodeIds: selectedData.panNodeIds,
          returnPeriod: selectedData.returnPeriod,
        },
      });
    },
    [product],
  );

  const updateUrl = useCallback(
    (storageKey: string) => {
      const params: Record<string, string> = {};

      Object.entries(query).forEach(([key, value]) => {
        if (key !== 'nodeType' && key !== 'selectedNodeId' && key !== 'key') {
          params[key] = value as string;
        }
      });

      params.key = storageKey;

      history.replace({
        pathname,
        search: `?${qs.stringify(params)}`,
      });
    },
    [history, pathname, query],
  );

  const handleContinue = useCallback(
    (selectedData: SelectedData) => {
      setOpen(false);
      const nodeId = getPrimaryNodeId(selectedData);

      if (nodeId) {
        const storageKey = saveDataToStorage(selectedData, nodeId);
        updateUrl(storageKey);
      }

      if (onContinue) {
        onContinue(selectedData);
      }
    },
    [getPrimaryNodeId, saveDataToStorage, updateUrl, setOpen, onContinue],
  );

  return (
    <div className={BusinessSelectionWithHeaderV2Styles.container}>
      <If condition={open}>
        <BusinessSelectionDrawerV2
          product={product}
          isOpen={open}
          onClose={toggleDrawer}
          defaultSelectedValues={defaultSelectedValues}
          onContinue={handleContinue}
        />
      </If>
    </div>
  );
};
