import {
  StatusResponseStatusEnum,
  UserGstinDto,
  UserGstinDtoTaxPayerTypeEnum,
  UserGstinListDto,
} from '@/clients/ct-orchestrator-api';
import { DropdownBusinessMap } from '@/components/BusinessSelector/utils';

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

export const createGstinSet = (
  existingData: DropdownBusinessMap,
  gstinDetails: UserGstinDto,
  preSelectedGstin?: string,
  isChecked?: boolean,
) => {
  const isActive = gstinDetails.status === StatusResponseStatusEnum.Active;
  const taxpayerType = gstinDetails?.taxPayerType || '';
  return [
    ...(existingData?.gstins ?? []),
    {
      gstin: gstinDetails.gstin || '',
      isActive,
      isChecked: isChecked || preSelectedGstin === gstinDetails.gstin,
      type: taxpayerType,
    },
  ];
};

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

  const businessDropDownData = customBusinessDataToDropdownTransformer(userGstinsData);
  let selectedBusinessName = '';
  let selectedPan = '';
  let selectedGstin = '';
  let selectedList: string[] = [];
  let isBusinessFound = false;

  // Find selected business details
  Object.values(businessDropDownData).forEach((panData: any) => {
    if (businessData.nodeType === 'PAN' && panData.panNodeId === businessData.nodeId) {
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

export const getSelectedBusinessData = (selectedData: Record<string, DropdownBusinessMap>) => {
  const updatedSelections = { ...selectedData } as Record<string, DropdownBusinessMap>;
  const selectedGstinNodeIds: string[] = [];
  const selectedPanNodeIds: string[] = [];
  const selectedPans: string[] = [];
  let activeCount = 0;
  const inactiveUserGstinDtos: UserGstinDto[] = [];
  const selectedGstins: string[] = [];

  // Track GSTIN selection status for each PAN
  const panSelectionMap: Record<
    string,
    {
      totalGstins: number;
      selectedGstins: number;
    }
  > = {};

  Object.keys(updatedSelections).forEach((selection) => {
    const panData = updatedSelections[selection];
    const gstins = panData.gstins || [];
    const pan = panData.pan || '';
    const gstinMap = panData.gstinMap || {};

    if (pan) {
      // Initialize tracking for this PAN
      if (!panSelectionMap[pan]) {
        panSelectionMap[pan] = {
          totalGstins: gstins.length,
          selectedGstins: 0,
        };
      }
    }

    gstins.forEach((currentGstin) => {
      if (currentGstin.isChecked) {
        const gstin = currentGstin.gstin || '';
        const panNodeId = gstinMap[gstin]?.panNodeId || '';

        // Increment selected GSTINs count for this PAN
        if (pan) {
          panSelectionMap[pan].selectedGstins += 1;
        }

        // Add to selected PAN node IDs if not already there
        if (panNodeId && selectedPanNodeIds.indexOf(panNodeId) === -1) {
          selectedPanNodeIds.push(panNodeId);
        }

        // Add to selected PANs if not already there
        if (pan && selectedPans.indexOf(pan) === -1) {
          selectedPans.push(pan);
        }

        // Add GSTIN and GSTIN node ID
        if (gstin && gstinMap[gstin]) {
          selectedGstins.push(gstinMap[gstin].gstin || '');
          selectedGstinNodeIds.push(gstinMap[gstin].gstinNodeId || '');
        }

        // Track active/inactive
        if (currentGstin.isActive) {
          activeCount++;
        } else if (gstinMap[gstin]) {
          inactiveUserGstinDtos.push(gstinMap[gstin]);
        }
      }
    });
  });

  // Determine the nodeType based on selection pattern
  // If all GSTINs of any PAN are selected, the nodeType is PAN
  // Otherwise, the nodeType is GSTIN
  let nodeType = 'GSTIN'; // Default to GSTIN

  // Check if all GSTINs for any PAN are selected
  const hasCompletelySelectedPan = Object.values(panSelectionMap).some(
    (pan) => pan.totalGstins > 0 && pan.selectedGstins === pan.totalGstins,
  );

  if (hasCompletelySelectedPan) {
    nodeType = 'PAN';
  } else {
    nodeType = 'GSTIN';
  }

  return {
    selectedPanNodeIds,
    selectedPans,
    selectedGstins,
    selectedGstinNodeIds,
    inactiveUserGstinDtos,
    nodeType,
  };
};

// Helper function to sort GSTIN details
const getSortedGstinDetails = (a: UserGstinDto, b: UserGstinDto): number => {
  return (a.gstin || '').localeCompare(b.gstin || '');
};

// Helper function to filter GSTINs by taxpayer types
const filterGstinsByTaxpayerTypes = (
  userGstinListDto: UserGstinListDto,
  taxpayerTypes: UserGstinDtoTaxPayerTypeEnum[],
): UserGstinDto[] => {
  return (
    userGstinListDto.userGstinDto?.filter((gstin) =>
      taxpayerTypes.includes(gstin.taxPayerType as UserGstinDtoTaxPayerTypeEnum),
    ) || []
  );
};

// Custom implementation of businessDataToDropdownTransformer
export const customBusinessDataToDropdownTransformer = (
  userGstinListDto: UserGstinListDto,
  taxpayerTypes?: UserGstinDtoTaxPayerTypeEnum[],
  preSelectedGstin?: string,
  preSelectedGstinList?: string[],
  isSelectAll?: boolean,
): Record<string, DropdownBusinessMap> => {
  const dropDownData: Record<string, DropdownBusinessMap> = {};

  const filteredDtos =
    taxpayerTypes && taxpayerTypes.length
      ? filterGstinsByTaxpayerTypes(userGstinListDto, taxpayerTypes)
      : userGstinListDto.userGstinDto?.sort(getSortedGstinDetails) || [];

  filteredDtos.forEach((gstinDetails: UserGstinDto) => {
    if (!gstinDetails.gstin) {
      return;
    }
    const pan = gstinDetails.gstin.substring(2, 12);
    const existingData = dropDownData[pan];

    const isDuplicateGstin = existingData?.gstins.some((gstinSetObj) => gstinSetObj.gstin === gstinDetails.gstin);

    const isChecked = preSelectedGstinList && preSelectedGstinList.includes(gstinDetails.gstinNodeId || '');

    // Create a safe version of existingData for createGstinSet
    const safeExistingData = existingData || { gstins: [], gstinMap: {} };

    // Use type assertion to match expected type
    const gstinSet = isDuplicateGstin
      ? existingData?.gstins || []
      : createGstinSet(safeExistingData as any, gstinDetails, preSelectedGstin, isChecked || isSelectAll);

    const gstinMap = {
      ...(existingData?.gstinMap ?? {}),
      [gstinDetails.gstin || '-']: gstinDetails,
    };

    const panNodeId = existingData?.panNodeId || gstinDetails.panNodeId || '';

    dropDownData[pan] = {
      pan,
      panNodeId,
      businessName: gstinDetails.businessName || '',
      gstins: gstinSet,
      gstinMap,
    };
  });

  return dropDownData;
};
