import { businessDataToDropdownTransformer } from '@cleartax/clear-fe-util';
import { Actions as HeaderActions, useHeaderContext } from 'enterprise-shell-remote/HeaderContext';
import React, { useEffect } from 'react';
import Header from 'components/Header/Header';
import { useGetUserGstins } from 'queries/publicBusinessHierarchyController';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { useQuery } from 'shared/hooks/useQuery';
import BusinessSelectionHeader from 'components/BusinessSelectionDrawer/BusinessSelectionHeader/BusinessSelectionHeader';

export const useBusinessSelectionHeaderV2 = (product: string, toggleDrawer: () => void) => {
  const { dispatch } = useHeaderContext();
  const { query } = useQuery();

  // Read nodeType and selectedNodeId from query
  const nodeType = query.nodeType as string;
  const selectedNodeId = query.selectedNodeId as string;

  // Default return period - current month and previous month
  const now = new Date();
  const currentMonth = now.toISOString().substring(0, 7);
  const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1).toISOString().substring(0, 7);
  const returnPeriod: [string, string] = [prevMonth, currentMonth];

  const { data: userGstinsData } = useGetUserGstins(product, getOrgIdFromStorage(), getWorkspaceIdFromStorage());

  useEffect(() => {
    if (userGstinsData) {
      const businessDropDownData = businessDataToDropdownTransformer(userGstinsData);
      let selectedBusinessName = '';
      let selectedPan = '';
      let selectedGstin = '';
      let selectedList: string[] = [];

      // Find selected business details
      Object.values(businessDropDownData).forEach((panData) => {
        // If PAN type, check PAN value
        if (nodeType === 'PAN' && panData.pan === selectedNodeId) {
          selectedBusinessName = panData.businessName;
          selectedPan = panData.pan;
          selectedList = [panData.pan];
        }

        // For GSTIN type, check through GSTINs
        if (nodeType === 'GSTIN') {
          Object.values(panData.gstins).forEach((gstinData) => {
            const gstin = gstinData.gstin;
            const gstinId = (panData as any)?.gstinMap?.[gstin]?.gstinNodeId;

            if (gstinId === selectedNodeId) {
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
        nodeType,
        selectedNodeId,
      });

      // Update header with selected business info
      if ((nodeType === 'GSTIN' && selectedGstin) || (nodeType === 'PAN' && selectedPan)) {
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
  }, [userGstinsData, selectedNodeId, nodeType, toggleDrawer, dispatch, product, returnPeriod]);
};
