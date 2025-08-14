export type Gstin = {
  gstin: string;
  name: string;
  isAccessible: boolean;
  isPasswordAvailable: boolean;
  panId: string;
  password?: string;
  status: string;
  taxPayerType: string;
  tokenExpiryTimeStamp: string;
  userName: string;
  validity: string;
  id: string; // Assuming 'id' is included in gstin objects
  isVisible: boolean;
  type: string;
};

export type Pan = {
  pan: string;
  name?: string;
  gstins: Gstin[];
  isAccessible: boolean;
  id: string;
  taxPayerType: string;
};

export type BusinessHierarchy = {
  workspaceNodes: Array<{
    organisations: Array<{
      pans: Pan[];
    }>;
  }>;
};

export type GstinMap = {
  [key: string]: {
    businessName: string;
    displayName: string;
    gstin: string;
    gstinNodeId: string;
    isPanAccessible: boolean;
    isPasswordAvailable: boolean;
    panNodeId: string;
    password?: string;
    status: string;
    taxPayerType: string;
    tokenExpiryTimeStamp: string;
    userName: string;
    validity: string;
  };
};

export type PanMap = {
  [key: string]: {
    businessName: string;
    gstinMap: GstinMap;
    gstins: Array<{ gstin: string; isVisible: boolean; type: string }>;
    pan: string;
    isPanAccessible: boolean;
    panNodeId: string;
    taxPayerType: string;
  };
};
export enum TaxPayerType {
  CasualTaxablePerson = 'CASUAL_TAXABLE_PERSON',
  Composition = 'COMPOSITION',
  Consulate = 'CONSULATE',
  Isd = 'ISD',
  NonResidentOsp = 'NON_RESIDENT_OSP',
  NonResidentTp = 'NON_RESIDENT_TP',
  Onp = 'ONP',
  Onps = 'ONPS',
  Other = 'OTHER',
  Regular = 'REGULAR',
  SezDeveloper = 'SEZ_DEVELOPER',
  SezUnit = 'SEZ_UNIT',
  TaxCollector = 'TAX_COLLECTOR',
  TaxDeductor = 'TAX_DEDUCTOR',
  UnitedNationBody = 'UNITED_NATION_BODY',
  Cancelled = 'CANCELLED',
}
export interface ReconRoutesProps {
  isNewReconGlVsPrEnabled?: boolean;
  isNewReconGlVsSrEnabled?: boolean;
  isNewReconExpGlVsPrEnabled?: boolean;
  isNewReconRevGlVsSrEnabled?: boolean;
  isNewReconGlVsTdpEnabled?: boolean;
}
