import { CheckboxOptionType } from '@cleartax/mtsg-ui';
import { useGetUserGstins } from 'queries/publicBusinessHierarchyController';
import { useCallback, useEffect, useState } from 'react';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { businessDataToDropdownTransformer } from '@cleartax/clear-fe-util';
import { XClearNodeGstinType } from 'utils/commonConstant';
import { getSelectedBusinessData } from 'utils/businessUtils';
import { GL_STREAM_LP } from '@/constants/pageIds';

interface BusinessSelectionState {
  selectedGstinNodeIds: string[];
  selectedPanNodeIds: string[];
  nodeType: string;
  businessDropDownOptions: Record<string, CheckboxOptionType>;
  selectedReturnPeriod: [string, string];
}

interface UseBusinessSelectionV2Props {
  product: string;
  pageId?: string;
  defaultSelectedValues?: {
    returnPeriod?: [string, string];
    gstinNodeIds?: string[];
    panNodeIds?: string[];
  };
}

interface UseBusinessSelectionV2Return extends BusinessSelectionState {
  isLoading: boolean;
  handleBusinessChange: (data: Record<string, CheckboxOptionType>) => void;
  handleReturnPeriodChange: (startAndEndreturnPeriod: [string, string]) => void;
  isActionDisabled: boolean;
}

export const useBusinessSelectionV2 = ({
  product,
  pageId,
  defaultSelectedValues,
}: UseBusinessSelectionV2Props): UseBusinessSelectionV2Return => {
  const [state, setState] = useState<BusinessSelectionState>({
    selectedGstinNodeIds: defaultSelectedValues?.gstinNodeIds || [],
    selectedPanNodeIds: defaultSelectedValues?.panNodeIds || [],
    nodeType: XClearNodeGstinType,
    businessDropDownOptions: {},
    selectedReturnPeriod: defaultSelectedValues?.returnPeriod ?? ['', ''],
  });

  // Fetch user GSTINs - only pass pageId if it's provided
  const { data: userGstinsData, isLoading } = useGetUserGstins(
    product,
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    pageId || undefined,
  );

  // Handle business selection change
  const handleBusinessChange = useCallback((data: Record<string, CheckboxOptionType>) => {
    const { selectedGstinNodeIds, selectedPanNodeIds, nodeType } = getSelectedBusinessData(data as Record<string, any>);

    setState((prevState) => ({
      ...prevState,
      selectedGstinNodeIds,
      selectedPanNodeIds,
      nodeType,
      businessDropDownOptions: { ...data },
    }));
  }, []);

  const handleReturnPeriodChange = useCallback((startAndEndreturnPeriod: [string, string]) => {
    setState((prevState) => ({
      ...prevState,
      selectedReturnPeriod: startAndEndreturnPeriod,
    }));
  }, []);

  useEffect(() => {
    if (userGstinsData) {
      const transformedData = businessDataToDropdownTransformer(userGstinsData);

      if (defaultSelectedValues?.gstinNodeIds) {
        Object.values(transformedData).forEach((panData) => {
          Object.values(panData.gstins).forEach((gstinCheckBoxData) => {
            const gstin = gstinCheckBoxData.gstin;
            const gstinId = (panData as any)?.gstinMap?.[gstin]?.gstinNodeId;
            if ((defaultSelectedValues?.gstinNodeIds ?? []).includes(gstinId)) {
              gstinCheckBoxData.isChecked = true;
            }
          });
        });
      }

      let determinedNodeType = XClearNodeGstinType;

      const panSelectionMap: Record<
        string,
        {
          totalGstins: number;
          selectedGstins: number;
        }
      > = {};

      Object.values(transformedData).forEach((panData: any) => {
        const pan = panData.pan || '';
        const gstins = panData.gstins || [];

        if (pan) {
          panSelectionMap[pan] = {
            totalGstins: gstins.length,
            selectedGstins: 0,
          };

          gstins.forEach((gstinData: any) => {
            if (gstinData.isChecked) {
              panSelectionMap[pan].selectedGstins += 1;
            }
          });
        }
      });

      const hasCompletelySelectedPan = Object.values(panSelectionMap).some(
        (pan) => pan.totalGstins > 0 && pan.selectedGstins === pan.totalGstins,
      );

      if (hasCompletelySelectedPan) {
        determinedNodeType = 'PAN';
      }

      setState((prevState) => ({
        ...prevState,
        businessDropDownOptions: transformedData,
        selectedGstinNodeIds: defaultSelectedValues?.gstinNodeIds || [],
        selectedPanNodeIds: defaultSelectedValues?.panNodeIds || [],
        nodeType: determinedNodeType,
      }));
    }
  }, [userGstinsData, defaultSelectedValues?.gstinNodeIds, defaultSelectedValues?.panNodeIds]);

  // Whether Action button is enabled or disabled
  const isActionDisabled =
    state.selectedGstinNodeIds.length === 0 ||
    state.selectedReturnPeriod.includes('') ||
    state.selectedReturnPeriod[0].length === 0 ||
    state.selectedReturnPeriod[1].length === 0;

  return {
    ...state,
    isLoading,
    handleBusinessChange,
    handleReturnPeriodChange,
    isActionDisabled,
  };
};
