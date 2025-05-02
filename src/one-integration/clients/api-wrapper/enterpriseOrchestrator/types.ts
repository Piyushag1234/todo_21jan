export type GetUserGstinsApiParams = {
  xCleartaxProduct: string;
  xOrganisationId: string;
  isTaxpayerTypeRequired: boolean;
  isTokenInfoRequired: boolean;
  xWorkspaceId?: string;
  xCleartaxAuthToken?: string;
  cookie?: string;
  requirePassword?: boolean;
  pageId?: string;
};
