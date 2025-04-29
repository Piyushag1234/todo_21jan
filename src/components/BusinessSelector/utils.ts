import { StatusResponseStatusEnum } from 'clients/ct-orchestrator-api/models/status-response';
import { UserGstinDto, UserGstinDtoTaxPayerTypeEnum } from 'clients/ct-orchestrator-api/models/user-gstin-dto';
import { UserGstinListDto } from 'clients/ct-orchestrator-api/models/user-gstin-list-dto';

// Define types for the dropdown component
export interface CheckboxOptionType {
  label: string;
  value: string;
  disabled?: boolean;
  isChecked?: boolean;
}

export interface DropdownBusinessMap {
  pan?: string;
  panNodeId?: string;
  businessName?: string;
  label?: string; // For dropdown display
  value?: string; // For dropdown selection
  gstins: any[];
  gstinMap?: Record<string, any>;
  isChecked?: boolean;
}

export const getSortedGstinDetails = (a: UserGstinDto, b: UserGstinDto): number => {
  const nameA = a.gstin?.toUpperCase();
  const nameB = b.gstin?.toUpperCase();
  if (nameA && nameB && nameA < nameB) {
    return -1;
  }
  if (nameA && nameB && nameA > nameB) {
    return 1;
  }
  return 0;
};

const filterGstinsByTaxpayerTypes = (
  userGstinListDto: UserGstinListDto,
  taxpayerTypes: UserGstinDtoTaxPayerTypeEnum[],
) => {
  return userGstinListDto.userGstinDto
    ?.filter((gstin) => taxpayerTypes.includes(gstin.taxPayerType ?? UserGstinDtoTaxPayerTypeEnum.Regular))
    ?.sort(getSortedGstinDetails);
};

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

// Transform user GSTINs data into dropdown options format
export const customBusinessDataTransformer = (userGstinsData: any): Record<string, any> => {
  console.log('[Transform] Starting data transformation with input:', userGstinsData);

  // Detect API response format - handle both formats
  let panNodes = [];

  // Check if we have panNodes directly
  if (userGstinsData && Array.isArray(userGstinsData.panNodes)) {
    console.log('[Transform] Found panNodes array in API response');
    panNodes = userGstinsData.panNodes;
  }
  // Check if we have userGstinDto (the other format)
  else if (userGstinsData && Array.isArray(userGstinsData.userGstinDto)) {
    console.log('[Transform] Found userGstinDto array in API response');
    // Group GSTINs by PAN to create panNodes structure
    const panMap = new Map();

    userGstinsData.userGstinDto.forEach((gstin: any) => {
      if (!gstin.gstin) return;

      // Extract PAN from GSTIN
      const pan = gstin.gstin.substring(2, 12);

      if (!panMap.has(pan)) {
        panMap.set(pan, {
          pan,
          nodeId: `${pan}_ID`, // Create a synthetic node ID
          businessName: gstin.businessName || '',
          gstinNodes: [],
        });
      }

      // Add the GSTIN to the PAN's gstinNodes
      panMap.get(pan).gstinNodes.push({
        gstin: gstin.gstin,
        nodeId: gstin.gstinNodeId || gstin.nodeId || `${gstin.gstin}_ID`,
        active: gstin.status === 'Active',
        taxpayerType: gstin.taxPayerType || 'Regular',
      });
    });

    panNodes = Array.from(panMap.values());
    console.log('[Transform] Created synthetic panNodes:', panNodes);
  } else {
    console.log('[Transform] Could not detect valid data structure in API response');
    return {};
  }

  if (panNodes.length === 0) {
    console.log('[Transform] No PAN nodes to process');
    return {};
  }

  const dropDownData: Record<string, DropdownBusinessMap> = {};

  panNodes.forEach((panNode: any) => {
    const pan = panNode.pan;
    if (!pan) {
      console.log('[Transform] Skipping PAN node without pan field:', panNode);
      return;
    }

    console.log(`[Transform] Processing PAN node: ${pan}`, panNode);

    // Initialize with basic PAN info
    dropDownData[pan] = {
      pan,
      panNodeId: panNode.nodeId, // Include panNodeId which is critical
      businessName: panNode.businessName || '',
      label: panNode.businessName || pan, // For dropdown display
      value: pan, // For dropdown selection
      gstins: [],
      gstinMap: {},
      isChecked: false,
    };

    // Process each GSTIN under this PAN
    if (Array.isArray(panNode.gstinNodes)) {
      console.log(`[Transform] Processing ${panNode.gstinNodes.length} GSTINs for PAN ${pan}`);

      panNode.gstinNodes.forEach((gstinNode: any) => {
        if (!gstinNode.gstin) {
          console.log('[Transform] Skipping GSTIN node without gstin field:', gstinNode);
          return;
        }

        console.log(`[Transform] Processing GSTIN: ${gstinNode.gstin}`, gstinNode);

        // Add to gstins array
        dropDownData[pan].gstins.push({
          gstin: gstinNode.gstin,
          gstinNodeId: gstinNode.nodeId,
          isActive: gstinNode.active !== false,
          isChecked: false,
          label: gstinNode.gstin, // For dropdown display
          value: gstinNode.gstin, // For dropdown selection
          type: gstinNode.taxpayerType || 'Regular',
        });

        // Add to gstinMap
        dropDownData[pan].gstinMap = {
          ...(dropDownData[pan].gstinMap || {}),
          [gstinNode.gstin]: {
            ...gstinNode,
            gstinNodeId: gstinNode.nodeId,
          },
        };
      });
    } else {
      console.log(`[Transform] No GSTINs found for PAN ${pan}`);
    }
  });

  console.log('[Transform] Final transformed data:', dropDownData);
  console.log('[Transform] Number of PANs in output:', Object.keys(dropDownData).length);

  return dropDownData;
};

// Store business selection data in localStorage
export const storeBusinessSelectionData = (panNodeId: string, pageContext: string): string => {
  const timestamp = new Date().getTime();
  const key = `BUSINESS_SELECTION_${pageContext}_${timestamp}`;

  const data = {
    panNodeId,
    timestamp,
  };

  localStorage.setItem(key, JSON.stringify(data));
  return key;
};

// Retrieve business selection data from localStorage
export const getBusinessSelectionData = (key: string): { panNodeId: string; timestamp: number } | null => {
  try {
    const data = localStorage.getItem(key);
    if (!data) return null;

    return JSON.parse(data);
  } catch (error) {
    console.error('Error retrieving business selection data:', error);
    return null;
  }
};
