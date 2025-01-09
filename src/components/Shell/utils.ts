import { getTaxPayerType } from 'max-itc-remote/MaxITC/utils';
import get from 'lodash/get';

import { BusinessHierarchy, Gstin, GstinMap, Pan, PanMap } from './types';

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
      taxPayerType: getTaxPayerType(taxPayerType),
    };

    return acc;
  }, {});
};
