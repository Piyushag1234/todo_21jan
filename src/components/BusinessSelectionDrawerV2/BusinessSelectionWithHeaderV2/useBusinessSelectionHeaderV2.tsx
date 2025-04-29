import { businessDataToDropdownTransformer } from '@cleartax/clear-fe-util';
import { Actions as HeaderActions, useHeaderContext } from 'enterprise-shell-remote/HeaderContext';
import React, { useEffect, useMemo } from 'react';
import Header from 'components/Header/Header';
import { useGetUserGstins } from 'queries/publicBusinessHierarchyController';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { useQuery } from 'shared/hooks/useQuery';
import BusinessSelectionHeader from 'components/BusinessSelectionDrawer/BusinessSelectionHeader/BusinessSelectionHeader';
import { getDataFromLocalStorage } from 'utils/localStorageUtil';

interface BusinessData {
  nodeType: string;
  nodeId: string;
  gstinNodeIds: string[];
  panNodeIds: string[];
  returnPeriod: [string, string];
}

export const useBusinessSelectionHeaderV2 = (product: string, toggleDrawer: () => void) => {
  const { dispatch } = useHeaderContext();
  const { localStorageKey } = useQuery();

  // Get user GSTINs data
  const { data: userGstinsData } = useGetUserGstins(product, getOrgIdFromStorage(), getWorkspaceIdFromStorage());

  // Get business data from localStorage using useMemo to avoid recalculation
  const businessData = useMemo(() => {
    if (!localStorageKey) return null;

    const storedData = getDataFromLocalStorage(localStorageKey);
    if (!storedData || !storedData.nodeType || !storedData.nodeId) {
      return null;
    }

    return {
      nodeType: storedData.nodeType,
      nodeId: storedData.nodeId,
      gstinNodeIds: storedData.gstinNodeIds || [],
      panNodeIds: storedData.panNodeIds || [],
      returnPeriod: storedData.returnPeriod || ['', ''],
    };
  }, [localStorageKey]);

  // Get business information using useMemo to avoid recalculation
  const businessInfo = useMemo(() => {
    if (!userGstinsData || !businessData) return null;

    const businessDropDownData = businessDataToDropdownTransformer(userGstinsData);
    let selectedBusinessName = '';
    let selectedPan = '';
    let selectedGstin = '';
    let selectedList: string[] = [];
    let found = false;

    // Find selected business details
    Object.values(businessDropDownData).forEach((panData) => {
      // If PAN type, check PAN value
      if (businessData.nodeType === 'PAN' && panData.pan === businessData.nodeId) {
        selectedBusinessName = panData.businessName;
        selectedPan = panData.pan;
        selectedList = [panData.pan];
        found = true;
      }

      // For GSTIN type, check through GSTINs
      if (businessData.nodeType === 'GSTIN') {
        Object.values(panData.gstins).forEach((gstinData) => {
          const gstin = gstinData.gstin;
          const gstinId = (panData as any)?.gstinMap?.[gstin]?.gstinNodeId;

          if (gstinId === businessData.nodeId) {
            selectedBusinessName = panData.businessName;
            selectedPan = panData.pan;
            selectedGstin = gstin;
            selectedList = [gstin];
            found = true;
          }
        });
      }
    });

    return found
      ? {
          selectedBusinessName,
          selectedPan,
          selectedGstin,
          selectedList,
          // Include all business data
          nodeType: businessData.nodeType,
          nodeId: businessData.nodeId,
          gstinNodeIds: businessData.gstinNodeIds,
          panNodeIds: businessData.panNodeIds,
          returnPeriod: businessData.returnPeriod,
        }
      : null;
  }, [userGstinsData, businessData]);

  // Update header whenever business info changes
  useEffect(() => {
    if (businessInfo) {
      dispatch({
        type: HeaderActions.UPDATE_HEADER,
        configuredHeader: true,
        headerComponents: (
          <BusinessSelectionHeader
            businessName={businessInfo.selectedBusinessName}
            panOrGstin={businessInfo.selectedList}
            openBusinessDrawer={toggleDrawer}
          />
        ),
      });
    }

    // Reset header on unmount
    return () => {
      dispatch({
        type: HeaderActions.UPDATE_HEADER,
        configuredHeader: true,
        headerComponents: <Header />,
      });
    };
  }, [businessInfo, dispatch, toggleDrawer]);
};
