import { Actions as HeaderActions, useHeaderContext } from 'enterprise-shell-remote/HeaderContext';
import React, { useEffect, useMemo } from 'react';
import Header from 'components/Header/Header';
import { useGetUserGstins } from 'queries/publicBusinessHierarchyController';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { useQuery } from 'shared/hooks/useQuery';
import BusinessSelectionHeader from 'components/BusinessSelectionDrawer/BusinessSelectionHeader/BusinessSelectionHeader';
import { getDataFromLocalStorage } from 'utils/localStorageUtil';
import { getBusinessInfoFromData, BusinessData } from 'utils/businessUtils';
import { GL_STREAM_LP } from '@/constants/pageIds';

export const useBusinessSelectionHeaderV2 = (product: string, toggleDrawer: () => void) => {
  const { dispatch } = useHeaderContext();
  const { localStorageKey } = useQuery();

  // Get user GSTINs data
  const { data: userGstinsData } = useGetUserGstins(
    product,
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    GL_STREAM_LP,
  );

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

  // Get business information using getBusinessInfoFromData utility function
  const businessInfo = useMemo(() => {
    return getBusinessInfoFromData(userGstinsData, businessData);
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
            monthRange={businessData?.returnPeriod}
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
