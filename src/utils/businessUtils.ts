import { businessDataToDropdownTransformer } from '@cleartax/clear-fe-util';

export interface BusinessData {
  nodeType: string;
  nodeId: string;
  gstinNodeIds?: string[];
  panNodeIds?: string[];
  returnPeriod?: [string, string];
}

export interface BusinessInfo {
  selectedBusinessName: string;
  selectedPan: string;
  selectedGstin: string;
  selectedList: string[];
  nodeType: string;
  nodeId: string;
  gstinNodeIds: string[];
  panNodeIds: string[];
  returnPeriod: [string, string];
}

/**
 * Extracts business information from the user GSTINs data and business data
 *
 * @param userGstinsData - The user GSTINs data from API
 * @param businessData - The business data from localStorage
 * @returns The extracted business information or null if not found
 */
export const getBusinessInfoFromData = (
  userGstinsData: any,
  businessData: BusinessData | null,
): BusinessInfo | null => {
  if (!userGstinsData || !businessData) return null;

  const businessDropDownData = businessDataToDropdownTransformer(userGstinsData);
  let selectedBusinessName = '';
  let selectedPan = '';
  let selectedGstin = '';
  let selectedList: string[] = [];
  let isBusinessFound = false;

  // Find selected business details
  Object.values(businessDropDownData).forEach((panData: any) => {
    // If PAN type, check PAN value
    if (businessData.nodeType === 'PAN' && panData.pan === businessData.nodeId) {
      selectedBusinessName = panData.businessName;
      selectedPan = panData.pan;
      selectedList = [panData.pan];
      isBusinessFound = true;
    }

    // For GSTIN type, check through GSTINs
    if (businessData.nodeType === 'GSTIN') {
      Object.values(panData.gstins).forEach((gstinData: any) => {
        const gstin = gstinData.gstin;
        const gstinId = panData?.gstinMap?.[gstin]?.gstinNodeId;

        if (gstinId === businessData.nodeId) {
          selectedBusinessName = panData.businessName;
          selectedPan = panData.pan;
          selectedGstin = gstin;
          selectedList = [gstin];
          isBusinessFound = true;
        }
      });
    }
  });

  return isBusinessFound
    ? {
        selectedBusinessName,
        selectedPan,
        selectedGstin,
        selectedList,
        nodeType: businessData.nodeType,
        nodeId: businessData.nodeId,
        gstinNodeIds: businessData.gstinNodeIds || [],
        panNodeIds: businessData.panNodeIds || [],
        returnPeriod: businessData.returnPeriod || ['', ''],
      }
    : null;
};
