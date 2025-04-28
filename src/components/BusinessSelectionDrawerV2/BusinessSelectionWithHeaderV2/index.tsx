import { If } from '@cleartax/mint';
import React, { useState, useCallback } from 'react';
import { BusinessSelectionDrawerV2 } from '..';
import * as BusinessSelectionWithHeaderV2Styles from './BusinessSelectionWithHeaderV2.module.scss';
import { useQuery } from 'shared/hooks/useQuery';
import { useHistory } from 'react-router-dom';
import { useBusinessSelectionHeaderV2 } from './useBusinessSelectionHeaderV2';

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
  const { pathname, newQuery, query } = useQuery();
  const history = useHistory();

  // Get default values from URL query params
  const nodeType = query.nodeType as string;
  const selectedNodeId = query.selectedNodeId as string;

  // Default returnPeriod - use current month and previous month
  const now = new Date();
  const currentMonth = now.toISOString().substring(0, 7);
  const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1).toISOString().substring(0, 7);
  const defaultReturnPeriod: [string, string] = [prevMonth, currentMonth];

  // Set default selected values based on the nodeType
  let defaultValues:
    | {
        gstinNodeIds?: string[];
        panNodeIds?: string[];
        returnPeriod?: [string, string];
      }
    | undefined;

  if (nodeType === 'GSTIN' && selectedNodeId) {
    defaultValues = {
      gstinNodeIds: [selectedNodeId],
      returnPeriod: defaultReturnPeriod,
    };
  } else if (nodeType === 'PAN' && selectedNodeId) {
    defaultValues = {
      panNodeIds: [selectedNodeId],
      returnPeriod: defaultReturnPeriod,
    };
  }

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

      // Build query parameters with selected business data
      const params: Record<string, string> = {};

      // Preserve existing query parameters
      Object.entries(query).forEach(([key, value]) => {
        if (key !== 'nodeType' && key !== 'selectedNodeId') {
          params[key] = value as string;
        }
      });

      // Add the node type and selected node ID
      if (selectedData.nodeType) {
        params.nodeType = selectedData.nodeType;

        if (selectedData.nodeType === 'GSTIN' && selectedData.gstinNodeIds.length > 0) {
          params.selectedNodeId = selectedData.gstinNodeIds[0];
        } else if (selectedData.nodeType === 'PAN' && selectedData.panNodeIds.length > 0) {
          params.selectedNodeId = selectedData.panNodeIds[0];
        }
      }

      // Update URL with selected business info
      const updatedQuery = newQuery(params);
      history.replace({
        pathname,
        search: updatedQuery,
      });

      // Call the onContinue prop if provided
      if (onContinue) {
        onContinue(selectedData);
      }
    },
    [history, newQuery, onContinue, pathname, query],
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
