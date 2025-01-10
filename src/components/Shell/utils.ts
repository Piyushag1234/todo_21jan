import get from 'lodash/get';

import { BusinessHierarchy, Gstin, GstinMap, Pan, PanMap, TaxPayerType } from './types';
import { UserGstinDtoTaxPayerTypeEnum } from '@/clients/ct-orchestrator-api';

// Helper function to transform a single GSTIN object
const transformGstin = (gstinObj: Gstin): GstinMap[string] => {
  const {
    gstin,
    name,
    isAccessible,
    isPasswordAvailable,
    panId,
    password,
    status,
    taxPayerType,
    tokenExpiryTimeStamp,
    userName,
    validity,
    id,
  } = gstinObj;

  return {
    businessName: name,
    displayName: name,
    gstin,
    gstinNodeId: id,
    isPanAccessible: isAccessible,
    isPasswordAvailable,
    panNodeId: panId,
    password,
    status,
    taxPayerType,
    tokenExpiryTimeStamp,
    userName,
    validity,
  };
};

// Helper function to create GSTIN map for a PAN
const createGstinMap = (gstins: Gstin[]): GstinMap => {
  return gstins.reduce((gstObj: GstinMap, currGst: Gstin) => {
    gstObj[currGst.gstin] = transformGstin(currGst);
    return gstObj;
  }, {});
};

// Helper function to transform the GSTIN list
const transformGstinList = (gstins: Gstin[]): Array<{ gstin: string; isVisible: boolean; type: string }> => {
  return gstins.map(({ gstin, isVisible, type }) => ({
    gstin,
    isVisible,
    type,
  }));
};

// Main transformer function
export const businessHierarchyTransformer = (businessHierarchy: BusinessHierarchy): PanMap => {
  const pans = get(businessHierarchy, 'workspaceNodes[0].organisations[0].pans') || [];

  return (pans || [])?.reduce((acc: PanMap, current: Pan) => {
    const { pan, name, gstins, isAccessible, id, taxPayerType } = current;

    acc[pan] = {
      businessName: name || '',
      gstinMap: createGstinMap(gstins),
      gstins: transformGstinList(gstins),
      pan,
      isPanAccessible: isAccessible,
      panNodeId: id || '',
      taxPayerType: getTaxPayerType(taxPayerType as any),
    };

    return acc;
  }, {});
};

export const getTaxPayerType = (taxPayerEnum?: UserGstinDtoTaxPayerTypeEnum): TaxPayerType => {
  switch (taxPayerEnum) {
    case UserGstinDtoTaxPayerTypeEnum.CasualTaxablePerson: {
      return TaxPayerType.CasualTaxablePerson;
    }
    case UserGstinDtoTaxPayerTypeEnum.Composition: {
      return TaxPayerType.Composition;
    }
    case UserGstinDtoTaxPayerTypeEnum.Consulate: {
      return TaxPayerType.Consulate;
    }
    case UserGstinDtoTaxPayerTypeEnum.Isd: {
      return TaxPayerType.Isd;
    }
    case UserGstinDtoTaxPayerTypeEnum.NonResidentOsp: {
      return TaxPayerType.NonResidentOsp;
    }
    case UserGstinDtoTaxPayerTypeEnum.NonResidentTp: {
      return TaxPayerType.NonResidentTp;
    }
    case UserGstinDtoTaxPayerTypeEnum.Onp: {
      return TaxPayerType.Onp;
    }
    case UserGstinDtoTaxPayerTypeEnum.Onps: {
      return TaxPayerType.Onps;
    }
    case UserGstinDtoTaxPayerTypeEnum.Other: {
      return TaxPayerType.Other;
    }
    case UserGstinDtoTaxPayerTypeEnum.Regular: {
      return TaxPayerType.Regular;
    }
    case UserGstinDtoTaxPayerTypeEnum.SezDeveloper: {
      return TaxPayerType.SezDeveloper;
    }
    case UserGstinDtoTaxPayerTypeEnum.SezUnit: {
      return TaxPayerType.SezUnit;
    }
    case UserGstinDtoTaxPayerTypeEnum.TaxCollector: {
      return TaxPayerType.TaxCollector;
    }
    case UserGstinDtoTaxPayerTypeEnum.TaxDeductor: {
      return TaxPayerType.TaxDeductor;
    }
    case UserGstinDtoTaxPayerTypeEnum.UnitedNationBody: {
      return TaxPayerType.UnitedNationBody;
    }
    default: {
      return TaxPayerType.Regular;
    }
  }
};
