import { If } from '@cleartax/mint';
import React, { useState, useCallback, useMemo } from 'react';
import { BusinessSelectionDrawerV2 } from '..';
import * as BusinessSelectionWithHeaderV2Styles from './BusinessSelectionWithHeaderV2.module.scss';
import { useQuery } from 'shared/hooks/useQuery';
import { useHistory } from 'react-router-dom';
import { useBusinessSelectionHeaderV2 } from './useBusinessSelectionHeaderV2';
import { generateKeyAndSaveDataToStorage, getDataFromLocalStorage } from 'utils/localStorageUtil';
import qs from 'qs';

export interface BusinessSelectionWithHeaderV2Props {
  product: string;
  onContinue?: (selectedData: {
    gstinNodeIds: string[];
    panNodeIds: string[];
    nodeType: string;
    returnPeriod: [string, string];
  }) => void;
}

export const BusinessSelectionWithHeaderV2: React.FC<BusinessSelectionWithHeaderV2Props> = ({
  product,
  onContinue,
}) => {
  const [open, setOpen] = useState(false);
  const { pathname, query, localStorageKey } = useQuery();
  const history = useHistory();

  // Default returnPeriod - use current month and previous month
  const now = new Date();
  const currentMonth = now.toISOString().substring(0, 7);
  const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1).toISOString().substring(0, 7);
  const defaultReturnPeriod: [string, string] = [prevMonth, currentMonth];

  // Set default selected values based on localStorage inside useMemo to prevent infinite re-rendering
  const defaultValues = useMemo(() => {
    let values:
      | {
          gstinNodeIds?: string[];
          panNodeIds?: string[];
          returnPeriod?: [string, string];
        }
      | undefined;

    // Get default values from localStorage
    if (localStorageKey) {
      const storedData = getDataFromLocalStorage(localStorageKey);

      if (storedData) {
        const { nodeType, nodeId, returnPeriod: storedReturnPeriod } = storedData;

        if (nodeType === 'GSTIN' && nodeId) {
          values = {
            gstinNodeIds: [nodeId],
            returnPeriod: storedReturnPeriod || defaultReturnPeriod,
          };
        } else if (nodeType === 'PAN' && nodeId) {
          values = {
            panNodeIds: [nodeId],
            returnPeriod: storedReturnPeriod || defaultReturnPeriod,
          };
        }
      }
    }

    return values;
  }, [localStorageKey, defaultReturnPeriod]);

  const toggleDrawer = useCallback(() => {
    setOpen((prevOpen) => !prevOpen);
  }, []);

  // Use the hook to update the header
  useBusinessSelectionHeaderV2(product, toggleDrawer);

  const handleContinue = useCallback(
    (selectedData: {
      gstinNodeIds: string[];
      panNodeIds: string[];
      nodeType: string;
      returnPeriod: [string, string];
    }) => {
      // Close the drawer
      setOpen(false);

      // Store the selected business data in localStorage
      const nodeId =
        selectedData.nodeType === 'GSTIN' && selectedData.gstinNodeIds.length > 0
          ? selectedData.gstinNodeIds[0]
          : selectedData.nodeType === 'PAN' && selectedData.panNodeIds.length > 0
          ? selectedData.panNodeIds[0]
          : '';

      // Only proceed if we have a valid nodeId
      if (nodeId) {
        // Store data in localStorage and get key
        const storageKey = generateKeyAndSaveDataToStorage({
          nodeId: nodeId,
          pageContext: product,
          data: {
            nodeType: selectedData.nodeType,
            nodeId: nodeId,
            returnPeriod: selectedData.returnPeriod,
          },
        });

        // Build query parameters with just the localStorage key
        const params: Record<string, string> = {};

        // Preserve existing query parameters except business selection related ones
        Object.entries(query).forEach(([key, value]) => {
          if (key !== 'nodeType' && key !== 'selectedNodeId' && key !== 'key') {
            params[key] = value as string;
          }
        });

        // Add the localStorage key to query params
        params.key = storageKey;

        // Update URL with the proper query string
        history.replace({
          pathname,
          search: `?${qs.stringify(params)}`,
        });
      }

      // Call the onContinue prop if provided
      if (onContinue) {
        onContinue(selectedData);
      }
    },
    [history, onContinue, pathname, query, product],
  );

  return (
    <div className={BusinessSelectionWithHeaderV2Styles.container}>
      <If condition={open}>
        <BusinessSelectionDrawerV2
          product={product}
          isOpen={open}
          onClose={toggleDrawer}
          defaultSelectedValues={defaultValues}
          onContinue={handleContinue}
        />
      </If>
    </div>
  );
};
