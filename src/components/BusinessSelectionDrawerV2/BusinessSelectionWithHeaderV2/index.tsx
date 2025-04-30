// React core
import React, { useState, useCallback } from 'react';

//utils
import { useHistory } from 'react-router-dom';
import qs from 'qs';

//utils
import { generateKeyAndSaveDataToStorage } from 'utils/localStorageUtil';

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
  defaultSelectedValues?: {
    gstinNodeIds?: string[];
    panNodeIds?: string[];
    returnPeriod?: [string, string];
  };
  onContinue?: (selectedData: {
    gstinNodeIds: string[];
    panNodeIds: string[];
    nodeType: string;
    returnPeriod: [string, string];
  }) => void;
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

      // Get the primary nodeId for the URL
      const nodeId =
        selectedData.nodeType === 'GSTIN' && selectedData.gstinNodeIds.length > 0
          ? selectedData.gstinNodeIds[0]
          : selectedData.nodeType === 'PAN' && selectedData.panNodeIds.length > 0
          ? selectedData.panNodeIds[0]
          : '';

      // Only proceed if we have a valid nodeId
      if (nodeId) {
        // Store data in localStorage and get key - always include all fields
        const storageKey = generateKeyAndSaveDataToStorage({
          nodeId: nodeId,
          pageContext: product,
          data: {
            nodeType: selectedData.nodeType,
            nodeId: nodeId,
            // Always include all fields
            gstinNodeIds: selectedData.gstinNodeIds,
            panNodeIds: selectedData.panNodeIds,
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
          defaultSelectedValues={defaultSelectedValues}
          onContinue={handleContinue}
        />
      </If>
    </div>
  );
};
