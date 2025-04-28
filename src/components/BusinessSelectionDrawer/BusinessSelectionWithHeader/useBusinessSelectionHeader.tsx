import { businessDataToDropdownTransformer } from '@cleartax/clear-fe-util';
import { Actions as HeaderActions, useHeaderContext } from 'enterprise-shell-remote/HeaderContext';
import React, { useEffect } from 'react';
import BusinessSelectionHeader from '../BusinessSelectionHeader/BusinessSelectionHeader';
import Header from 'components/Header/Header';
import { getLastItemFromArray } from '../utils';
export const useBusinessSelectionHeader = (userGstinsData: any, pullRequestInfo: any, toggleDrawer: any) => {
  const { dispatch } = useHeaderContext();

  useEffect(() => {
    if (userGstinsData && pullRequestInfo) {
      const selectedGstins = pullRequestInfo?.gstinNodeIds ?? [];
      const dateRange = pullRequestInfo?.returnPeriod ?? [];
      const businessDropDownData = businessDataToDropdownTransformer(userGstinsData);
      const selectedPans = new Map();
      Object.values(businessDropDownData).forEach((panData) => {
        Object.values(panData.gstins).forEach((gstinCheckBoxData) => {
          const gstin = gstinCheckBoxData.gstin;
          const gstinId = (panData as any)?.gstinMap?.[gstin]?.gstinNodeId;
          if (selectedGstins.includes(gstinId)) {
            selectedPans.set(panData?.pan, panData?.businessName);
          }
        });
      });
      const selectedPan = Array.from(selectedPans.keys());
      const selectedBusinessName = selectedPans.get(selectedPan[0]);
      if (selectedPan.length) {
        dispatch({
          type: HeaderActions.UPDATE_HEADER,
          configuredHeader: true,
          headerComponents: (
            <BusinessSelectionHeader
              businessName={selectedBusinessName}
              panOrGstin={selectedPan}
              monthRange={[dateRange[0], getLastItemFromArray(dateRange)]}
              openBusinessDrawer={toggleDrawer}
            />
          ),
        });
      }
    }
    return () => {
      dispatch({
        type: HeaderActions.UPDATE_HEADER,
        configuredHeader: true,
        headerComponents: <Header />,
      });
    };
  }, [userGstinsData, pullRequestInfo, toggleDrawer, dispatch]);
};
