import { If } from '@cleartax/mint';
import React, { useState, useCallback } from 'react';
import { BusinessSelectionDrawerV2 } from '..';
import * as BusinessSelectionWithHeaderV2Styles from './BusinessSelectionWithHeaderV2.module.scss';
import { useGetUserGstins } from 'queries/publicBusinessHierarchyController';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';

export interface BusinessSelectionWithHeaderV2Props {
  product: string;
  defaultSelectedValues?: {
    returnPeriod?: [string, string];
    gstinNodeIds?: string[];
  };
  onContinue: (selectedData: {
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
  const { data: userGstinsData } = useGetUserGstins(product, getOrgIdFromStorage(), getWorkspaceIdFromStorage());

  const toggleDrawer = useCallback(() => {
    setOpen((prevOpen) => !prevOpen);
  }, []);

  const handleContinue = useCallback(
    (selectedData: {
      gstinNodeIds: string[];
      panNodeIds: string[];
      nodeType: string;
      returnPeriod: [string, string];
    }) => {
      toggleDrawer();
      onContinue(selectedData);
    },
    [onContinue, toggleDrawer],
  );

  // You would implement the header component here or import it
  // For demonstration purposes, we're just showing a button to open the drawer

  return (
    <div className={BusinessSelectionWithHeaderV2Styles.container}>
      <button onClick={toggleDrawer} className={BusinessSelectionWithHeaderV2Styles.toggleButton}>
        Select Business
      </button>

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
