import { StatusResponseStatusEnum } from 'clients/ct-orchestrator-api/models/status-response';
import { UserGstinDto, UserGstinDtoTaxPayerTypeEnum } from 'clients/ct-orchestrator-api/models/user-gstin-dto';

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
  label?: string;
  value?: string;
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

export const customBusinessDataTransformer = (userGstinsData: any): Record<string, any> => {
  let panNodes = [];

  if (userGstinsData && Array.isArray(userGstinsData.panNodes)) {
    panNodes = userGstinsData.panNodes;
  } else if (userGstinsData && Array.isArray(userGstinsData.userGstinDto)) {
    const panMap = new Map();

    userGstinsData.userGstinDto.forEach((gstin: any) => {
      if (!gstin.gstin) return;

      const pan = gstin.gstin.substring(2, 12);

      if (!panMap.has(pan)) {
        panMap.set(pan, {
          pan,
          nodeId: `${pan}_ID`,
          businessName: gstin.businessName || '',
          gstinNodes: [],
        });
      }

      panMap.get(pan).gstinNodes.push({
        gstin: gstin.gstin,
        nodeId: gstin.gstinNodeId || gstin.nodeId || `${gstin.gstin}_ID`,
        active: gstin.status === 'Active',
        taxpayerType: gstin.taxPayerType || 'Regular',
      });
    });

    panNodes = Array.from(panMap.values());
  } else {
    return {};
  }

  if (panNodes.length === 0) {
    return {};
  }

  const dropDownData: Record<string, DropdownBusinessMap> = {};

  panNodes.forEach((panNode: any) => {
    const pan = panNode.pan;
    if (!pan) {
      return;
    }

    dropDownData[pan] = {
      pan,
      panNodeId: panNode.nodeId,
      businessName: panNode.businessName || '',
      label: panNode.businessName || pan,
      value: pan,
      gstins: [],
      gstinMap: {},
      isChecked: false,
    };

    if (Array.isArray(panNode.gstinNodes)) {
      panNode.gstinNodes.forEach((gstinNode: any) => {
        if (!gstinNode.gstin) {
          return;
        }

        dropDownData[pan].gstins.push({
          gstin: gstinNode.gstin,
          gstinNodeId: gstinNode.nodeId,
          isActive: gstinNode.active !== false,
          isChecked: false,
          label: gstinNode.gstin,
          value: gstinNode.gstin,
          type: gstinNode.taxpayerType || 'Regular',
        });

        dropDownData[pan].gstinMap = {
          ...(dropDownData[pan].gstinMap || {}),
          [gstinNode.gstin]: {
            ...gstinNode,
            gstinNodeId: gstinNode.nodeId,
          },
        };
      });
    }
  });

  return dropDownData;
};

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
