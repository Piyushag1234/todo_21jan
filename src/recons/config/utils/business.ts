import { dropdownOptionType } from '@cleartax/mint';

export type MaxOptionType = dropdownOptionType & { taxType?: string };

export const getPanDetailsForGstinNodeIds = (
  gstinNodeIds: string[],
  indBusinessList?: Record<string, dropdownOptionType>,
): dropdownOptionType | undefined => {
  if (gstinNodeIds.length === 0) {
    return Object.values(indBusinessList || {})[0];
  }
  const selectedPan =
    Object.values(indBusinessList || {}).find((businessOption) => {
      const gstinNodeIdsOfBusiness = Object.values(businessOption.gstinMap ?? {}).map(
        (gstin) => gstin.gstinNodeId ?? '',
      );
      return gstinNodeIdsOfBusiness.some((gstinNodeIdOfBusiness) => gstinNodeIds.includes(gstinNodeIdOfBusiness));
    }) || Object.values(indBusinessList || {})[0];

  if (!selectedPan) {
    console.warn(
      'None of the selected Gstins are Present in the Business List. Possibly PAN/GSTIN were modified for this user',
    );
  }
  return selectedPan;
};
