import { businessDataToDropdownTransformer } from '@cleartax/clear-fe-util';
import { Actions as HeaderActions, useHeaderContext } from 'enterprise-shell-remote/HeaderContext';
import React, { useEffect, useState } from 'react';
import Header from 'components/Header/Header';
import { useGetUserGstins } from 'queries/publicBusinessHierarchyController';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { useQuery } from 'shared/hooks/useQuery';
import BusinessSelectionHeader from 'components/BusinessSelectionDrawer/BusinessSelectionHeader/BusinessSelectionHeader';
import { getDataFromLocalStorage } from 'utils/localStorageUtil';

export const useBusinessSelectionHeaderV2 = (product: string, toggleDrawer: () => void) => {
  const { dispatch } = useHeaderContext();
  const { localStorageKey } = useQuery();
  const [businessData, setBusinessData] = useState<{ nodeType?: string; nodeId?: string } | null>(null);

  // Default return period - current month and previous month
  const now = new Date();
  const currentMonth = now.toISOString().substring(0, 7);
  const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1).toISOString().substring(0, 7);
  const returnPeriod: [string, string] = [prevMonth, currentMonth];

  // Get business data from localStorage when key changes
  useEffect(() => {
    if (localStorageKey) {
      const storedData = getDataFromLocalStorage(localStorageKey);
      if (storedData) {
        setBusinessData({
          nodeType: storedData.nodeType,
          nodeId: storedData.nodeId,
        });
      }
    }
  }, [localStorageKey]);

  const { data: userGstinsData } = useGetUserGstins(product, getOrgIdFromStorage(), getWorkspaceIdFromStorage());

  useEffect(() => {
    if (userGstinsData && businessData?.nodeType && businessData?.nodeId) {
      const businessDropDownData = businessDataToDropdownTransformer(userGstinsData);
      let selectedBusinessName = '';
      let selectedPan = '';
      let selectedGstin = '';
      let selectedList: string[] = [];

      // Find selected business details
      Object.values(businessDropDownData).forEach((panData) => {
        // If PAN type, check PAN value
        if (businessData.nodeType === 'PAN' && panData.pan === businessData.nodeId) {
          selectedBusinessName = panData.businessName;
          selectedPan = panData.pan;
          selectedList = [panData.pan];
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
            }
          });
        }
      });

      console.log('Selected business details:', {
        selectedBusinessName,
        selectedPan,
        selectedGstin,
        nodeType: businessData.nodeType,
        nodeId: businessData.nodeId,
      });

      // Update header with selected business info
      if ((businessData.nodeType === 'GSTIN' && selectedGstin) || (businessData.nodeType === 'PAN' && selectedPan)) {
        dispatch({
          type: HeaderActions.UPDATE_HEADER,
          configuredHeader: true,
          headerComponents: (
            <BusinessSelectionHeader
              businessName={selectedBusinessName}
              panOrGstin={selectedList}
              openBusinessDrawer={toggleDrawer}
            />
          ),
        });
      } else {
        // Default header if no business found
        // dispatch({
        //   type: HeaderActions.UPDATE_HEADER,
        //   configuredHeader: true,
        //   headerComponents: <BusinessSelectionHeaderV2 selectedBusiness={} openBusinessDrawer={toggleDrawer} />,
        // });
      }
    }

    // Reset header on unmount
    return () => {
      dispatch({
        type: HeaderActions.UPDATE_HEADER,
        configuredHeader: true,
        headerComponents: <Header />,
      });
    };
  }, [userGstinsData, businessData, toggleDrawer, dispatch, product, returnPeriod]);
};
