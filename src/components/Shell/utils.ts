import get from 'lodash/get';

import { BusinessHierarchy, Gstin, GstinMap, Pan, PanMap, TaxPayerType } from './types';
import { UserGstinDtoTaxPayerTypeEnum } from '@/clients/ct-orchestrator-api';
import { ConfigState, FilterMetaData, ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import { dropdownOptionType } from '@cleartax/mint';
import { ENVS } from '@cleartax/ui-repo';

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

export const getReconNodeIdFromFilter = (
  reconNodeKey: string,
  lhsConfig: ConfigState,
  rhsConfig: ConfigState,
  commonConfig?: ConfigState,
): string => {
  if (!reconNodeKey) return '';

  const lhsFilter = lhsConfig[reconNodeKey];
  const rhsFilter = rhsConfig[reconNodeKey];
  const commonFilter = commonConfig?.[reconNodeKey];

  if (lhsFilter) {
    return lhsFilter?.filterValues?.[0] || '';
  }

  if (rhsFilter) {
    return rhsFilter?.filterValues?.[0] || '';
  }

  if (commonFilter) {
    return commonFilter?.filterValues?.[0] || '';
  }

  return '';
};

export const getNodeFromFilterBasedOnReconType = ({
  reconType,
  business,
  lhsFilterConfigState,
  rhsFilterConfigState,
}: {
  reconType: ReconRequestDtoMatchTypeEnum;
  lhsFilterConfigState: ConfigState;
  rhsFilterConfigState: ConfigState;
  commonFilterConfigState: ConfigState;
  business: Record<string, dropdownOptionType>;
}): { nodeId: string; nodeType: string } => {
  const nodeId = getReconNodeIdFromFilter('gstinNodeId', lhsFilterConfigState || {}, rhsFilterConfigState || {});
  const panNodeId = Object.values(business || {})
    ?.flat()
    ?.map((pan) => Object.values(pan?.gstinMap || {}))
    ?.flat()
    ?.find((g) => g?.gstinNodeId === nodeId)?.panNodeId;

  return { nodeId: panNodeId || nodeId || '', nodeType: 'PAN' };
};

export const getCustomUpdateFilterValue = ({
  lhs,
  rhs,
  common,
  business,
}: {
  lhs: FilterMetaData[];
  rhs: FilterMetaData[];
  common: FilterMetaData[];
  business: Record<string, dropdownOptionType>;
}): {
  lhs: FilterMetaData[];
  rhs: FilterMetaData[];
  common: FilterMetaData[];
} => {
  const validLhs = lhs.filter(
    (filter) =>
      (filter.filterValues && filter.filterValues.length > 0 && filter.filterValues[0]) ||
      (filter.filterValueStart && filter.filterValueEnd),
  );
  const updatedRhsFilter = rhs.map((filter) => {
    if (filter.filterKey === 'gstinNodeId') {
      return {
        ...filter,
        filterValues: getGstinNodeIds(filter.filterValues?.[0] ?? '', business),
      };
    }
    return filter;
  });

  const updatedLhsFilters = validLhs.map((filter) => {
    if (
      (filter.filterKey === 'documenttypecode' ||
        filter.filterKey === 'businessplace' ||
        filter.filterKey === 'businessarea') &&
      filter.filterValues &&
      filter.filterValues.length > 0
    ) {
      return {
        ...filter,
        filterValues:
          filter.filterValues.length === 1
            ? filter.filterValues[0]
                .split(',')
                .map((value: string) => value.trim())
                .filter(Boolean)
            : filter.filterValues,
      };
    }
    return filter;
  });
  return { lhs: updatedLhsFilters, rhs: updatedRhsFilter, common };
};

export const getGstinNodeIds = (
  activePan: string,
  bhOptions: Record<string, dropdownOptionType> | undefined,
): string[] | undefined => {
  if (!bhOptions) return [];

  if (activePan !== '') {
    const panEntry = Object.values(bhOptions).find((entry) => entry.panNodeId === activePan);
    if (panEntry && panEntry.gstinMap) {
      const gstinNodeIds = Object.values(panEntry.gstinMap ?? {})
        .map((gstinEntry) => gstinEntry.gstinNodeId ?? '')
        .filter((gstinNodeId) => Boolean(gstinNodeId));
      return gstinNodeIds;
    }
  }

  return [activePan];
};

export const getUIEnv = (): ENVS => {
  switch (process.env.APP_ENV) {
    case 'development':
    case 'dev':
    case 'local':
      return ENVS.development;
    case 'qa':
      return ENVS.qa;
    case 'sandbox':
      return ENVS.sandbox;
    case 'production':
      return ENVS.production;
    default:
      return ENVS.development;
  }
};
